const queues=new Map(),file="sidebar-v1.json"
function sidebar(p,userId,frontendSessionId){
 const task=(queues.get(userId)||Promise.resolve()).then(async()=>{
  const store=spindle.userStorage
  const data=await store.exists(file,userId)?await store.getJson(file,{userId}):{rev:0,folders:{},moves:{},pins:{}}
  data.tiers??={}
  data.ranks??={}
  data.folderRanks??={}
  let dirty=false
  for(const group of ["folders","moves","pins","tiers","ranks","folderRanks"]){
   for(const [id,v] of Object.entries(p.patch?.[group]||{})){
    if(id in Object.prototype||!(group==="tiers"?/^model:.{1,512}$/:/^[\w-]{1,128}$/).test(id))continue
    const map=data[group]
    if(p.importing&&Object.hasOwn(map,id))continue
    if(group==="folders"){
     if(v!==null&&(!str(v?.name)||v.id!==id))continue
     if(v&&map[id]===null)continue
     map[id]=v?{id,name:str(v.name).slice(0,100),pin:!!v.pin,time:Number(v.time)||0}:null
     if(!v)for(const key of Object.keys(data.moves))if(data.moves[key]===id)data.moves[key]=null
    }else if(group==="moves"){
     if(v!==null&&!(typeof v==="string"&&Object.hasOwn(data.folders,v)&&data.folders[v]))continue
     map[id]=v
    }else if(group==="ranks"||group==="folderRanks"){
     if(v===null)delete map[id]
     else if(Number.isSafeInteger(v)&&v>=0)map[id]=v
     else continue
    }else map[id]=v===true
    dirty=true
   }
  }
  if(dirty){data.rev++;await store.setJson(file,data,{userId})}
  const result={type:"wave-sidebar",owner:userId,data,ack:p.ack}
  if(dirty)spindle.sendToFrontend(result,userId)
  else spindle.sendToFrontend(result,userId,{frontendSessionId})
 }).catch(()=>spindle.sendToFrontend({type:"wave-sidebar-error",ack:p.ack},userId,{frontendSessionId}))
 queues.set(userId,task)
 return task.finally(()=>{if(queues.get(userId)===task)queues.delete(userId)})
}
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
 if(p.type==="wave-sidebar")return sidebar(p,userId,frontendSessionId)
 if(["wave-rename","wave-delete"].includes(p.type)&&typeof p.id==="string"){
  let ok=false
  try{
   if(p.type==="wave-delete")ok=await spindle.chats.delete(p.id,userId)
   else if(str(p.name))ok=!!await spindle.chats.update(p.id,{name:str(p.name).slice(0,100)},userId)
  }catch{}
  if(ok)spindle.sendToFrontend({type:"wave-chat-update",owner:userId,id:p.id,name:p.type==="wave-rename"?str(p.name).slice(0,100):null},userId)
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
    tags:(c.tags||[]).map(str).filter(Boolean),image:!!c.image_id,portraitId:str(c.image_id),
    added:+c.created_at||Date.parse(c.created_at)||0,played:activity.get(c.id)||0})
  })
  reply({owner:userId,cards,chats:chats.sort((a,b)=>b.time-a.time)})
 }catch{reply({error:true})}
})
