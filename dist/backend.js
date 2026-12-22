async function pages(api,userId,collect){
 let offset=0
 for(;;){
  const {data,total}=await api.list({limit:50,offset,userId})
  if(!data.length) break
  data.forEach(collect)
  offset+=data.length
  if(offset>=total) break
 }
}
const str=v=>typeof v==="string"?v.trim():""
spindle.onFrontendMessage(async (p,userId,frontendSessionId)=>{
 if(!userId||!p)return
 if(["wave-rename","wave-delete"].includes(p.type)&&typeof p.id==="string"){
  let ok=false
  try{
   if(p.type==="wave-delete")ok=await spindle.chats.delete(p.id,userId)
   else if(str(p.name))ok=!!await spindle.chats.update(p.id,{name:str(p.name).slice(0,100)},userId)
  }catch{}
  return spindle.sendToFrontend({type:"wave-changed",request:p.request,ok},userId,{frontendSessionId})
 }
 if(p.type!=="wave-list")return
 const reply=data=>spindle.sendToFrontend({type:"wave-result",request:p.request,...data},userId,{frontendSessionId})
 try{
  const activity=new Map(), cards=[],chats=[]
  await pages(spindle.chats,userId,c=>{
   if(c.metadata?.hidden_from_recent)return
   chats.push({id:c.id,name:str(c.name),card:c.character_id,preview:str(c.last_message_preview).slice(0,80),branch:!!c.metadata?.branched_from,time:(+c.updated_at||0)*1000||Date.parse(c.updated_at)||0})
   if(c.character_id)activity.set(c.character_id,Math.max(activity.get(c.character_id)||0,+c.updated_at||Date.parse(c.updated_at)||0))
  })
  await pages(spindle.characters,userId,c=>{
   const e=c.extensions||{}
   cards.push({id:c.id,name:str(c.name)||"제목 없음",creator:str(c.creator),
    about:(str(e.wave?.workDescription)||str(e.work_description)||str(c.creator_notes)).slice(0,5000),
    tags:(c.tags||[]).map(str).filter(Boolean),image:!!c.image_id,
    added:+c.created_at||Date.parse(c.created_at)||0,played:activity.get(c.id)||0})
  })
  reply({owner:userId,cards,chats:chats.sort((a,b)=>b.time-a.time)})
 }catch{reply({error:true})}
})
