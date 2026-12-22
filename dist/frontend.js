const STYLE="/* WAVE chat 01 | Lumiverse 9786042 */\n[data-lumiverse-surface=\"chat-column-inner\"]{--lumiverse-chat-content-width:820px}\n[data-component=\"ChatView\"] [data-component=\"MessageContent\"]{font-family:\"Nanum Myeongjo\",\"Noto Serif KR\",Batang,serif;line-height:1.85}\n[data-component=\"ChatView\"] [data-component=\"MessageContent\"] em{opacity:.76}\n[data-component=\"ChatView\"] [data-component=\"InputArea\"]{border-radius:15px;border:1px solid #cbd0df;box-shadow:0 3px 14px #151a3010}\n[data-component=\"InputArea\"] textarea{font-family:system-ui,sans-serif}\n@media(prefers-color-scheme:light){\n[data-component=\"ChatView\"] [data-component=\"InputArea\"]{background:#fff;color:#171922}\n[data-component=\"ChatView\"] [data-component=\"InputArea\"] :is(textarea,button:not(:disabled)){color:#23283c}\n}\n@media(max-width:720px){\n[data-lumiverse-surface=\"chat-column-inner\"]{--lumiverse-chat-content-width:100%}\n[data-component=\"ChatView\"] [data-component=\"MessageList\"]{padding-inline:4px}\n[data-component=\"MessageList\"] [data-message-id] [class*=\"_card_\"]:has([data-component=\"MessageContent\"]){padding-inline:6px;gap:6px}\n[data-component=\"ChatView\"] [data-component=\"InputArea\"]{left:6px;right:6px;padding:5px 8px 7px;gap:4px}\n[data-component=\"ChatView\"] [data-component=\"InputArea\"] textarea{font-size:16px;line-height:1.45}\n}[data-component=\"ChatView\"] {\n  color-scheme:light;\n  --lumiverse-bg:#fff;\n  --lumiverse-bg-elevated:#fff;\n  --lumiverse-text:#1c2030;\n  --lumiverse-text-secondary:#53586a;\n  --lumiverse-text-muted:#676d80;\n  --lumiverse-text-dim:#686f81;\n  --lumiverse-prose-italic:#757b89;\n  --lumiverse-prose-bold:#181b27;\n  --lumiverse-prose-quote:#252938;\n  --lumiverse-primary:#2936ef;\n  --lumiverse-border:#dfe2ec;\n  --lumiverse-fill:#edf0f7;\n  --lumiverse-fill-heavy:#e2e6f0;\n  --lumiverse-fill-subtle:#f7f8fc;\n  color:var(--lumiverse-text);\n  background:#fff!important;\n}\n[data-component=\"ChatView\"] [data-component=\"InputArea\"]{\n  background:#fff!important;\n  border:1px solid #d3d8e5!important;\n  border-radius:16px!important;\n  color:#1c2030;\n}\n[data-component=\"ChatView\"] [data-component=\"InputArea\"] textarea{color:#191c29!important}\n[data-component=\"ChatView\"] [data-component=\"InputArea\"] textarea::placeholder{color:#797f90!important}\r\n[data-component=\"ChatView\"] [class*=\"_chatToolbar_\"]{background:#fff!important;border-bottom:1px solid #e6e8ee}\n[data-component=\"ChatView\"] [data-component=\"InputArea\"] button[class*=\"_sendBtn_\"]{color:white!important;background:#2936ef!important}\r\n\n.wave-open{background:white!important}\n.wave-open>[data-component=\"LandingPageCharacters\"]{display:none!important}\n.wave-library,.wave-dialog{font:14px/1.5 system-ui,sans-serif;color:#101321;background:white;color-scheme:light;text-align:left}\n.wave-library *,.wave-dialog *{box-sizing:border-box}\n.wave-library button,.wave-dialog button{font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0;text-align:left}\n.wa-top{display:flex;align-items:center;justify-content:space-between;padding:14px 5%;border-bottom:1px solid #171928}\n.wa-top .wa-logo{font:1000 23px Arial;letter-spacing:-1px}\n.wa-logo:before{content:\"\";display:inline-block;width:30px;height:18px;margin-right:10px;transform:skew(-17deg);background:repeating-linear-gradient(90deg,#2434ff 0 8px,transparent 8px 10px)}\n.wa-top button:last-child,.wa-heading .wa-sort{font-size:13px;color:#454e63}\n.wa-body{max-width:1040px;width:94%;margin:22px auto 70px}\n.wa-hero,.wa-art,.wa-tile{position:relative;overflow:hidden}\n.wa-hero{background:#191b28;border-radius:10px;isolation:isolate}\n.wa-track{display:flex;transition:transform .5s ease}\n.wa-track .wa-slide{flex:0 0 100%;position:relative;display:flex;justify-content:space-between;align-items:stretch;gap:4%;padding:22px 8% 22px 6%;color:white;overflow:hidden}\n.wa-art{background:linear-gradient(145deg,#4855fe,#0c1233);color:white;display:grid;place-items:center;font:bold 30px system-ui}\n.wa-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%}\n.wa-art.back{position:absolute;inset:-10%;filter:blur(11px) brightness(.65);font-size:0}\n.back img{object-position:center 35%}\n.back:after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,#060711cc,transparent)}\n.wa-left{position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;min-width:0;padding-bottom:8px;overflow-wrap:anywhere}\n.wa-left small{background:#f6fc19;color:#111323;font:bold 11px system-ui;padding:3px 6px}\n.wa-left strong{font-size:clamp(19px,3vw,32px);line-height:1.2;margin:9px 0}\n.wa-left span,.wa-left strong,.wa-tags{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}\n.wa-left span{font-size:13px;color:#eee}\n.wa-left em{margin-top:19px;font:600 13px system-ui;padding:8px 14px;border-radius:5px;background:#fff;color:#141526}\n.wa-slide .poster{flex:none;width:clamp(104px,19%,176px);aspect-ratio:2/3;border-radius:7px;align-self:center}\n.wa-hero>.wa-prev,.wa-hero>.wa-next{position:absolute;top:45%;width:32px;height:40px;color:white;text-align:center;font-size:28px}\n.wa-next{right:0}.wa-prev{left:0}.wa-meter{position:absolute;bottom:9px;right:12px;font:12px monospace;color:white;background:#101121b3;padding:3px 6px;pointer-events:none}\n.wa-heading{display:flex;align-items:center;gap:8px;font:800 18px system-ui;margin:28px 0 14px;color:#111426}\n.wa-heading i{flex:1;border-top:1px solid #cdd2e1}\n.wa-heading button:not(.wa-sort){border:1px solid #cdd2e1;font-size:20px;width:30px;text-align:center}\n.wa-recent,.wa-stars{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none}\n.wa-recent .wa-tile{flex:none;width:calc((100% - 70px)/8)}\n.wa-tile .wa-card{position:relative;width:100%;display:block}\n.wa-card .wa-art{aspect-ratio:2/3}\n.wa-card span{position:absolute;bottom:0;width:100%;left:0;background:linear-gradient(transparent,#070b1bf0);color:white;font-weight:700;padding:35px 9px 10px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.wa-tile .wa-star{position:absolute;right:5px;top:5px;background:#0a0d1ba6;color:#f8ff24;font-size:20px;text-align:center;width:30px;height:30px}\n.wa-stars .wa-tile{flex:none;width:82px}\n.wa-stars .wa-art{aspect-ratio:1;border:3px solid white;outline:1px solid #131622;outline-offset:-1px;border-radius:50%}\n.wa-stars span{position:static;display:block;background:none;color:#141626;text-align:center;font-size:12px;padding:6px 0}\n.wa-search{background:#fff;color:#121426;padding:10px 12px;border:1px solid #cdd2e1;border-radius:6px;width:100%;margin-bottom:18px;font:15px system-ui}\n.wa-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}\n.wa-grid small{grid-column:1/-1}\ndialog.wave-dialog{position:fixed;inset:0;margin:auto;border:0;border-radius:14px;width:min(580px,94vw);max-height:90dvh;overflow:auto;padding:34px 20px 18px}\n.wave-dialog::backdrop{background:#06071499}\n.wave-dialog .wa-x{position:absolute;top:0;right:5px;width:32px;text-align:center;font-size:23px}\n.wa-row{display:grid;grid-template-columns:36% 1fr;gap:16px}\n.wa-row .poster{aspect-ratio:2/3;border-radius:6px}\n.wa-info{position:relative;min-width:0;height:0;min-height:100%;overflow:auto;display:flex;flex-direction:column;gap:6px;overflow-wrap:anywhere}\n.wa-info h2{font:800 21px/1.2 system-ui;margin:0;color:inherit}\n.wa-info>*{flex:none}\n.wa-tags{color:#556080;font-size:13px}\n.wa-info .wa-about{background:#f2f4fa;padding:12px;flex:1;min-height:44px;overflow:auto;white-space:pre-wrap;border-radius:6px}\n.wa-actions{display:flex;gap:10px;margin-top:18px}\n.wa-actions button{flex:1;text-align:center;background:#eef0f6;border-radius:6px;padding:12px;font-weight:700}\n.wa-actions .wa-blue{background:#2333fa;color:white}\n.wa-error{color:#ad2434}\n@media(max-width:720px){\n.wa-body{margin-top:12px}.wa-recent .wa-tile{width:29%}.wa-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}\n.wa-stars .wa-tile{width:68px}.wa-card span{font-size:12px}\n.wa-track .wa-slide{padding:14px 8%;gap:8px}.wa-left span{font-size:11px}.wa-left em{margin-top:10px;font-size:11px;padding:6px 9px}\n.wa-hero>.wa-next,.wa-hero>.wa-prev{width:24px}.wa-heading{font-size:16px;margin:22px 0 10px}\ndialog.wave-dialog{padding:32px 12px 12px}.wa-row{gap:10px}.wa-info h2{font-size:16px}.wa-info .wa-about{padding:7px;font-size:13px}.wa-info{gap:4px}\n}\r\n\n.wave-library .wa-top{padding:0;max-width:1040px;width:94%;margin:auto;height:48px}\n.wa-top .wa-menu,.wa-top .wa-log{font-size:21px;min-height:40px;min-width:38px;display:flex;align-items:center}\n.wa-top .wa-log{margin-right:36px;justify-content:center}\n.wa-top .wa-menu:not(:first-child),.wa-top .wa-menu:not(:only-child){font-weight:500}\n.wa-hero .wa-prev,.wa-hero .wa-next{border-radius:50%;background:#08081566;width:26px;height:26px;line-height:22px;top:calc(50% - 13px)}\n.wa-prev{left:4px}.wa-next{right:4px}\n.wa-stars{overflow-x:auto;overscroll-behavior-inline:contain}\n.wa-heading .wa-sort:before{content:\"\";display:inline-block;width:12px;height:10px;margin-right:6px;background:linear-gradient(currentColor,currentColor) 0 0/100% 1px,linear-gradient(currentColor,currentColor) 0 4px/70% 1px,linear-gradient(currentColor,currentColor) 0 8px/40% 1px;background-repeat:no-repeat}\n.wa-search-row,.wa-bar{display:flex;position:relative;align-items:center;gap:10px;margin-bottom:18px}\n.wa-search-row input,.wa-bar input{margin:0;border:1px solid #9fa7b7;min-width:0;padding-right:40px}\n.wa-search-row .wa-eye{border:1px solid #9fa7b7;border-radius:7px;flex:none;width:42px;height:42px;display:grid;place-items:center}\n.wa-search-row .wa-lens,.wa-bar button:last-child{position:absolute;right:60px;height:38px;display:grid;place-items:center;width:32px}\ndialog.wa-find,dialog.wa-drawer{padding:16px;height: min(680px,92dvh);max-height:100dvh}\ndialog.wa-drawer{margin:0 auto 0 0;height:100dvh;width:min(320px,86vw);border-radius:0}\n.wa-bar button:first-child{font-size:28px;padding:0 6px}.wa-bar button:last-child{right:6px}\n.wa-results .wa-heading button{width:auto;border:none;font-size:13px;color:#616676}\n.wa-chip{display:inline-flex;gap:9px;padding:7px 10px;border:1px solid #dce0e7;margin:0 6px 8px 0;border-radius:20px}\n.wave-dialog .wa-item{display:flex;align-items:center;width:100%;gap:10px;padding:12px 2px;border-bottom:1px solid #eee;overflow-wrap:anywhere}\n.wa-item .wa-art{width:40px;height:40px;flex:none;font-size:14px;border-radius:50%}\n@media(max-width:720px){\n dialog.wa-find{width:100%;max-width:100%;height:100dvh;border-radius:0}\n .wa-hero .wa-slide{padding:16px 11%}.wa-slide .poster{width:clamp(92px,30vw,138px)}\n .wa-left{padding-bottom:4px}.wa-left em{margin-top:16px}\n .wa-body{margin-top:14px}\n}\n.wa-chat [data-spindle-mount=chat_top_dock]{display:flex;align-items:center;min-height:43px;padding-inline:10px 42px;transition:transform .22s,opacity .22s}\n.wa-added{display:flex;align-items:center;gap:9px;margin-right:auto;min-width:0;color:#141722}\n.wa-title{font:600 15px system-ui;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.wa-added button,.wa-tools button,.wa-meta button,.wa-chat .wa-expand{border:none;background:none;color:inherit;display:grid;place-items:center;width:32px;height:32px;cursor:pointer;font:18px system-ui;padding:0}\n.wa-chat :is([data-component=BubbleMessage],[data-component=MinimalMessage]){display:block!important;box-shadow:none!important;border:0!important;border-bottom:1px solid #e6e8ef!important;border-radius:0!important;padding:16px 8px!important;background:transparent!important;position:relative}\n.wa-chat :is([data-component=BubbleMessage],[data-component=MinimalMessage])::before,.wa-chat :is([data-component=BubbleMessage],[data-component=MinimalMessage])>[class*=\"_avatar\"],.wa-chat [class*=\"_bubble_\"]>[class*=\"_header_\"],.wa-chat [class*=\"_bubble_\"]>div:has(>button [class*=\"_brain_\"]){display:none!important}\n.wa-chat :is([data-component=BubbleMessage],[data-component=MinimalMessage])>[class*=\"_bubble_\"]{width:100%;max-width:none;background:none!important;box-shadow:none;border:none;padding:0;position:relative}\n.wa-chat [data-component=MessageContent]{color:#202535!important;font-size:16px;line-height:1.85;overflow-wrap:anywhere}\n.wa-chat [data-component=MessageContent] em{font-style:normal;color:#626e84;opacity:.8}\n.wa-chat .wa-meta{display:flex;align-items:center;gap:8px;width:100%;font:12px system-ui;color:#697180;margin-top:12px}\n.wa-count{margin-right:auto}.wa-paging .wa-time{margin-right:104px}\n.wa-chat .wa-paging [data-component=SwipeControls]{position:absolute!important;bottom:0;right:35px;display:flex;width:102px;align-items:center;justify-content:center;height:32px;gap:2px;margin:0;font:12px system-ui}\n.wa-chat [data-component=SwipeControls] button{background:transparent;border:none;width:26px;height:30px;padding:0}\n.wa-chat :is([data-component=BubbleActions],[class*=\"_actionsWrap_\"]){display:none!important}\n.wa-chat .wa-show :is([data-component=BubbleActions],[class*=\"_actionsWrap_\"]){display:flex!important;position:absolute!important;inset:auto 6px 52px auto!important;max-width:96%;overflow:auto;z-index:8;background:white!important;color:#222;opacity:1!important;transform:none!important;pointer-events:auto!important;visibility:visible!important;box-shadow:0 2px 15px #20244324;border:1px solid #ddd;border-radius:12px;padding:5px}\n.wa-chat [data-component=InputArea]{transition:max-height .24s,padding .24s;max-height:80dvh}\n.wa-chat [class*=\"_inputRow_\"]{display:flex;flex-wrap:wrap;align-items:center;gap:4px}\n.wa-chat [class*=\"_inputWrapper_\"]{order:-1;flex:0 0 calc(100% - 32px);background:transparent;box-shadow:none}\n.wa-chat [data-component=InputArea]:not(.wa-extra) :is([class*=\"_attachBtn_\"],[class*=\"_actionBar_\"]){display:none!important}\n.wa-tools{display:flex;gap:4px;margin-right:auto}\n.wa-tools button{font-size:16px;border:1px solid #dfe2e8;border-radius:50%}\n.wa-tools svg{width:16px}\n.wa-chat .wa-expand{position:absolute;top:6px;right:6px;color:#596174}\n.wa-chat .wa-extra .wa-expand{top:auto;bottom:50px}\n.wa-chat .wa-large .wa-expand{transform:rotate(180deg)}\n.wa-chat .wa-large :is([class*=\"_inputWrapper_\"],textarea){max-height:50dvh!important;height:50dvh!important}\n.wa-chat [data-component=InputArea] button[class*=\"_sendBtn_\"]{border-radius:50%}\n.wa-read [data-spindle-mount=chat_top_dock]{transform:translateY(-110%);opacity:0;pointer-events:none}\n.wa-read [data-component=InputArea]{max-height:18px!important;height:18px!important;min-height:0!important;padding:0!important;overflow:hidden;cursor:pointer;background:white!important}\n.wa-read [data-component=InputArea]>*{visibility:hidden;pointer-events:none}\n.wa-chat [data-chat-scroll]{scrollbar-width:none}\n@media(max-width:720px){.wa-chat [data-component=MessageContent]{font-size:17px}.wa-chat [data-lumiverse-surface=chat-column-inner]{width:100%;max-width:100%}}\n\r\n.wa-added{flex:1}.wa-added button:last-child{margin-left:auto}\n.wa-chat [data-component=\"InputArea\"] .wa-model{flex:0 1 auto;min-width:0;max-width:min(32%,180px);background:#eff2ff;color:#2936c8;border:0;padding:6px 8px;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border-radius:7px;cursor:pointer}\n.wa-chat [class*=\"_inputRow_\"]{column-gap:6px}\n.wa-chat [class*=\"_inputWrapper_\"]{flex-basis:100%;padding-right:32px}\n.wa-chat .wa-tools{gap:2px}\n.wa-chat .wa-tools button{width:30px;height:30px}\n.wa-chat [data-spindle-mount=\"chat_top_dock\"]:has(.wa-added){width:100%!important;position:relative!important;inset:auto!important;pointer-events:auto}\n.wa-read [data-spindle-mount=\"chat_top_dock\"]:has(.wa-added){pointer-events:none;max-height:0;min-height:0;padding-block:0}\n.wa-chat [data-component=\"MessageContent\"] :is(p,span){overflow-wrap:anywhere}\n.wa-find .wa-search{margin-top:8px}\n@media(max-width:370px){.wa-tools button{max-width:26px}.wa-chat [data-component=\"InputArea\"] .wa-model{max-width:27%}}\r\n.wa-brand-row,.wave-dialog .wa-brand{display:flex;align-items:center}\n.wa-brand-row{justify-content:space-between;border-bottom:1px solid #e6e8ef;padding-bottom:10px}\n.wave-dialog .wa-brand{gap:8px;min-height:40px;font:700 16px/1.2 system-ui,sans-serif;letter-spacing:-.4px}\n.wa-brand :is(svg,img){width:24px;height:24px;border-radius:6px}\n.wa-brand-row button:last-child{color:#626b7a;text-align:center;width:36px;height:36px;font-size:20px}\n.wa-drawer .wa-heading{font-size:13px;margin:16px 0 4px;color:#636b79}\n.wa-drawer .wa-item{font-size:13px}\r\n"
export function setup(ctx){
 const remove=ctx.dom.addStyle(STYLE)
 let chats=[],host,root,body,timer,timeout,modal,request=0,cards=[],index=0,sort=0,query="",paused=false
 const el=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text!=null)e.textContent=text;return e}
 function btn(label,fn,cls=""){const b=el("button",cls,label);b.type="button";b.onclick=fn;return b}
 const favorite=c=>{try{const v=localStorage.getItem("wave:star:"+c.id);return v===null?!!ctx.state?.get("characters.favorites")?.includes?.(c.id):v==="1"}catch{return false}}
 function art(c,cls=""){
  const box=el("div","wa-art "+cls,c.name.slice(0,1))
  if(c.image){
   const img=el("img","");img.alt="";img.loading=cls?"eager":"lazy";img.onerror=()=>img.remove()
   img.src="/api/v1/characters/"+encodeURIComponent(c.id)+"/avatar?size="+(cls?"lg":"sm")
   box.append(img)
  }
  return box
 }
 function close(){modal?.remove();modal=null}
 function preview(c){
  close()
  modal=el("dialog","wave-dialog")
  const d=modal,info=el("div","wa-info"),row=el("div","wa-row"),actions=el("div","wa-actions")
  row.append(art(c,"poster"),info)
  info.append(el("h2","",c.name))
  if(c.creator)info.append(el("small","",c.creator))
  info.append(el("div","wa-tags",c.tags.map(x=>"#"+x).join(" ")),el("div","wa-about",c.about||"등록된 작품 소개가 없어요."))
  const error=el("div","wa-error")
  async function open(mode){
   for(const b of actions.children)b.disabled=true
   try{await ctx.host.surfaces.invoke({kind:"entity_action",id:"character_chat"},{characterId:c.id,mode});d.remove();if(modal===d)modal=null}
   catch{error.textContent="채팅을 열지 못했어요. 확장의 채팅 권한을 확인해 주세요."}
   finally{for(const b of actions.children)b.disabled=false}
  }
  actions.append(btn("이어하기",()=>open("latest"),"wa-blue"),btn("새 채팅",()=>open("new")))
  d.append(btn("×",close,"wa-x"),row,error,actions)
  d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}
  d.oncancel=close;document.body.append(d);d.showModal()
 }
 function tile(c,kind){
  const box=el("div","wa-tile"),b=btn("",()=>preview(c),"wa-card")
  b.append(art(c),el("span","",c.name));box.append(b)
  if(kind==="all"){
   const star=btn(favorite(c)?"★":"☆",()=>{
    try{const k="wave:star:"+c.id;if(favorite(c))localStorage.setItem(k,"0");else localStorage.setItem(k,"1")
    star.textContent=favorite(c)?"★":"☆";renderStars()}catch{star.title="이 기기에서 저장할 수 없어요"}
   },"wa-star");star.setAttribute("aria-label",c.name+" 즐겨찾기");box.append(star)
  }
  return box
 }
 function renderStars(){
  const list=body.querySelector(".wa-stars")
  list.replaceChildren(...cards.filter(favorite).map(c=>tile(c,"fav")))
  if(!list.children.length)list.append(el("small","","별을 누르면 여기에 모여요."))
 }
 function grid(){
  const target=body.querySelector(".wa-grid")
  const q=query.trim().replace(/^#/,"").toLowerCase()
  const rows=cards.filter(c=>[c.name,...c.tags].some(t=>t.toLowerCase().includes(q)))
  rows.sort((a,b)=>sort===2?a.name.localeCompare(b.name,"ko"):(sort===0?b.played-a.played:0)||b.added-a.added)
  target.replaceChildren(...rows.map(c=>tile(c,"all")))
  if(!rows.length)target.append(el("small","","검색 결과가 없어요."))
 }
 function heading(title){const h=el("h2","wa-heading");h.append(el("span","",title),el("i",""));return h}
 function draw(){
  clearInterval(timer);body.replaceChildren()
  if(!cards.length){body.append(el("p","","등록된 작품이 없어요. 왼쪽 위 ☰를 눌러 루미버스에서 캐릭터를 추가해 주세요."));return}
  const date=new Date().toDateString()
  function rank(c){let n=2166136261;for(const x of date+c.id)n=Math.imul(n^x.charCodeAt(0),16777619);return n>>>0}
  const picks=[...cards].sort((a,b)=>rank(a)-rank(b)).slice(0,6)
  const hero=el("div","wa-hero"),track=el("div","wa-track"),meter=el("span","wa-meter")
  for(const c of picks){
   const slide=btn("",()=>preview(c),"wa-slide"),left=el("div","wa-left")
   left.append(el("small","","오늘의 추천"),el("strong","",c.name),el("span","",c.tags.slice(0,5).map(t=>"#"+t).join(" ")),el("em","","자세히 보기"))
   slide.append(art(c,"back"),left,art(c,"poster"));track.append(slide)
  }
  hero.append(track,meter);index=0
  function go(by){index=(index+by+picks.length)%picks.length;track.style.transform="translateX("+(-100*index)+"%)";meter.textContent=(index+1)+" / "+picks.length;Array.from(track.children).forEach((x,i)=>x.inert=i!==index)}
  go(0)
  if(picks.length>1){
   hero.append(btn("‹",()=>go(-1),"wa-prev"),btn("›",()=>go(1),"wa-next"))
   hero.onmouseenter=()=>paused=true;hero.onmouseleave=()=>paused=false
   timer=setInterval(()=>{if(!paused&&!modal&&!body.hidden&&!document.hidden&&!hero.contains(document.activeElement))go(1)},6500)
  }
  const all=heading("전체 작품"),labels=["업데이트 순","등록 순","가나다 순"]
  const order=btn(labels[sort],()=>{sort=(sort+1)%3;order.textContent=labels[sort];grid()},"wa-sort")
  all.append(order)
  const input=el("input","wa-search");input.type="search";input.placeholder="작품명 또는 태그 검색";input.value=query;input.oninput=()=>{query=input.value;grid()}
  input.readOnly=true;input.onclick=()=>finder(input)
  const searchRow=el("div","wa-search-row")
  const hidden=btn("",()=>host.querySelector('button[class*="_hiddenManagerBtn_"]:not([role="checkbox"])')?.click(),"wa-eye")
  hidden.title="홈에서 숨긴 항목";hidden.setAttribute('aria-label',hidden.title)
  hidden.append(icon("M2 12Q12 -2 22 12Q12 26 2 12M4 3L20 21M15 12A3 3 0 0 0 12 9"))
  searchRow.append(input,btn("",()=>finder(input),"wa-lens"),hidden)
  searchRow.children[1].append(lens());searchRow.children[1].title="검색"
  body.append(hero,heading("즐겨찾기"),el("div","wa-stars"),all,searchRow,el("div","wa-grid"));renderStars();grid()
 }
 function load(){
  const ticket=++request;clearInterval(timer)
  clearTimeout(timeout)
  body.replaceChildren(el("p","","작품을 불러오는 중…"))
  timeout=setTimeout(()=>fail(),12000)
  try{ctx.sendToBackend({type:"wave-list",request:ticket})}catch{fail()}
 }
 function fail(){clearTimeout(timeout);body.replaceChildren(el("p","","작품을 불러오지 못했어요. 캐릭터와 채팅 권한을 확인해 주세요."),btn("다시 시도",load))}
 const off=ctx.onBackendMessage(p=>{
  if(!body||p?.type!=="wave-result"||p.request!==request)return
  clearTimeout(timeout)
  if(!Array.isArray(p.cards))return fail()
  chats=p.chats||[];cards=p.cards;draw()
 })
 function dispose(){query="";paused=false;clearInterval(timer);clearTimeout(timeout);close();root?.remove();host?.classList.remove("wave-open");host=null;body=null;cards=[];request++}
 function mount(){
  const next=document.querySelector('[data-component="LandingPage"]')
  if(host===next&&(!next||root?.isConnected))return
  dispose();if(!next)return
  host=next;root=el("section","wave-library");body=el("div","wa-body")
  const top=el("div","wa-top"),toggle=btn("최근 채팅",()=>{if(!body.hidden){drawer();return}
   const active=host.classList.toggle("wave-open");body.hidden=!active;toggle.textContent=active?"☰":"←  작품 보기";host.scrollTop=0
   if(active)load()
  })
  toggle.textContent="☰";toggle.title="채팅 목록";toggle.className="wa-menu"
  const logout=btn("",()=>host.querySelector('button[class*="_accountBtn_"]')?.click(),"wa-log")
  logout.title="로그아웃";logout.append(icon("M10 4H4V20H10M9 12H22M17 7L22 12L17 17"))
  top.append(toggle,logout)
  root.append(top,body);host.prepend(root);host.classList.add("wave-open");load()
 }
 function icon(path){
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),p=document.createElementNS(svg.namespaceURI,"path")
 for(const [k,v] of Object.entries({viewBox:"0 0 24 24",width:20,height:20,stroke:"currentColor","stroke-width":1.7,fill:"none","stroke-linecap":"round","stroke-linejoin":"round"}))svg.setAttribute(k,v)
 p.setAttribute("d",path);svg.append(p);return svg
}
const lens=()=>icon("M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22")
function sheet(name){
 close();const d=modal=el("dialog","wave-dialog "+name);document.body.append(d)
 d.oncancel=close;d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right)close()}}
 return d
}
function finder(input){
 const d=sheet("wa-find"),bar=el("form","wa-bar"),field=el("input","wa-search"),results=el("div","wa-results")
 field.type="search";field.placeholder="작품명 또는 태그 검색";field.value=query
 const key="wave:recent-search"
 let history=[]
 try{history=JSON.parse(sessionStorage.getItem(key)||"[]").filter(x=>typeof x==="string").slice(0,10)}catch{}
 function save(){try{sessionStorage.setItem(key,JSON.stringify(history))}catch{}}
 function apply(q){
  query=q.trim();input.value=query
  if(query){history=[query,...history.filter(x=>x!==query)].slice(0,10);save()}
  close();grid()
 }
 function render(){
  results.replaceChildren()
  const q=field.value.trim().replace(/^#/,"").toLowerCase()
  if(!q){
   const head=heading("최근 검색어");head.append(btn("전체 삭제",()=>{history=[];save();render()}));results.append(head)
   history.forEach(x=>{const chip=el("span","wa-chip");chip.append(btn(x,()=>apply(x)),btn("×",()=>{history=history.filter(v=>v!==x);save();render()}));results.append(chip)})
   if(query)results.append(btn("전체 작품 보기",()=>apply(""),"wa-item"))
   return
  }
  const matches=cards.filter(c=>[c.name,...c.tags].some(x=>x.toLowerCase().includes(q)))
  results.append(btn("검색 결과 "+matches.length+"개 보기",()=>apply(field.value),"wa-item"))
  for(const c of matches){const b=btn("",()=>{apply(field.value);preview(c)},"wa-item");b.append(art(c),el("span","",c.name));results.append(b)}
 }
 const submit=btn("",()=>apply(field.value));submit.append(lens());submit.title="검색"
 field.oninput=render;bar.onsubmit=e=>{e.preventDefault();apply(field.value)}
 bar.append(btn("‹",close),field,submit);d.append(bar,results);render();d.showModal();field.focus()
}
let view,frame=0,chatKey,chatTicket=0,unlisten,menu
const inputSel='[data-component="InputArea"]',msgSel='[data-component="BubbleMessage"],[data-component="MinimalMessage"]'
function action(name,fn,cls=""){const b=btn("",fn,cls);b.title=name;b.setAttribute("aria-label",name);return b}
function drawer(){
 const d=sheet("wa-drawer")
 const brand=btn("",()=>{
  close()
  if(host)host.scrollTop=0
  else ctx.host.surfaces.invoke({kind:"route",id:"/"})
 },"wa-brand")
 brand.title="작품 목록으로"
 const logo=host?.querySelector('[data-component="LandingPageHeader"] [class*="_logoIcon_"] svg')?.cloneNode(true)||el("img","")
 if(logo.tagName==="IMG"){logo.src="/icon.svg";logo.alt=""}
 logo.setAttribute("aria-hidden","true")
 brand.append(logo,el("span","","Lumiverse"))
 const header=el("div","wa-brand-row"),dismiss=btn("×",close)
 dismiss.title="채팅 목록 닫기"
 header.append(brand,dismiss)
 d.append(header,el("h2","wa-heading","채팅 목록"),btn(host?"루미버스 기본 목록":"전체 작품",()=>{
  close()
  if(host){host.classList.remove("wave-open");body.hidden=true;root.querySelector(".wa-menu").textContent="←  작품 보기";host.scrollTop=0}
  else ctx.host.surfaces.invoke({kind:"route",id:"/"})
 },"wa-item"))
 const list=el("div","wa-list");d.append(list);d.showModal()
 const render=()=>{
  list.replaceChildren()
  for(const chat of chats){
   const c=cards.find(x=>x.id===chat.card)
   const b=btn("",()=>{close();ctx.host.surfaces.invoke({kind:"route",id:"/chat/:chatId"},{chatId:chat.id})},"wa-item")
   if(c)b.append(art(c));b.append(el("span","",chat.name||c?.name||"채팅"));list.append(b)
  }
  if(!chats.length)list.append(el("p","","최근 채팅이 없어요."))
 }
 render()
}
const receiveChat=ctx.onBackendMessage(p=>{
 if(p?.type!=="wave-result"||p.request!=="chat"+chatTicket||!view||!p.cards)return
 chats=p.chats||[];cards=p.cards;chatTitle()
})
function chatTitle(){
 const title=view?.querySelector(".wa-title"),c=chats.find(x=>x.id===chatKey)
 if(!title)return
 const active=ctx.state?.get("chat.active")
 const name=c?.name||cards.find(x=>x.id===active?.characterId)?.name||"채팅"
 if(title.textContent!==name)title.textContent=name
}
function collapse(){
 view.classList.toggle("wa-read")
 if(view.classList.contains("wa-read"))view.querySelector("textarea:focus")?.blur()
}
function tap(e){
 if(e.target.closest(".wa-read "+inputSel)){collapse();return}
 if(!e.target.closest('[data-chat-scroll]')||e.target.closest('button,a,textarea,input,select,iframe,summary,[role=button],img,[contenteditable=true]')||window.getSelection()?.toString())return
 collapse()
}
function outside(e){
 if(menu&&!menu.contains(e.target)){menu.classList.remove("wa-show");menu=null}
}
function tools(area){
 const row=area.querySelector('[class*="_inputRow_"]')
 if(!row||row.querySelector(".wa-tools"))return
 const tools=el("div","wa-tools"),expand=action("입력창 확장",()=>{
 const open=area.classList.toggle("wa-large");expand.title=open?"입력창 축소":"입력창 확장";expand.setAttribute("aria-label",expand.title)
 },"wa-expand")
 expand.append(icon("M5 15L12 8L19 15"))
 const mark=btn("∗",()=>{
 const field=area.querySelector("textarea");if(!field)return
 const a=field.selectionStart,b=field.selectionEnd
 ctx.composer.insertText("*"+field.value.slice(a,b)+"*")
 requestAnimationFrame(()=>{field.focus();field.setSelectionRange(a+1,b+1)})
 })
 mark.title="서술 지문"
 const etc=btn("···",()=>{ctx.composer.insertText("…");area.querySelector("textarea")?.focus()});etc.title="말줄임표"
 const slash=btn("/",()=>{ctx.composer.insertText("/");area.querySelector("textarea")?.focus()});slash.title="명령어"
 const more=action("루미버스 도구",()=>area.classList.toggle("wa-extra"));more.append(icon("M4 7H20M4 17H20M9 4V10M15 14V20"))
 const home=action("홈",()=>{const b=area.querySelector('[data-composer-action="home"] button');if(b)b.click();else ctx.host.surfaces.invoke({kind:"route",id:"/"})})
 home.append(icon("M3 10L12 3L21 10V21H14V14H10V21H3Z"))
 tools.append(mark,etc,slash,home,more)
 const model=btn("연결",()=>{
 const target=area.querySelector('[data-composer-action="connections"] button')
 if(target)target.click();else area.classList.toggle("wa-extra")
 },"wa-model")
 row.prepend(tools,model);area.append(expand)
}
function message(card){
 const footer=card.querySelector('[data-spindle-mount="message_footer"]')
 if(!footer)return
 let bar=footer.querySelector(".wa-meta")
 if(!bar){
  bar=el("div","wa-meta")
  const more=btn("···",()=>{
   if(menu&&menu!==card)menu.classList.remove("wa-show")
   menu=card.classList.toggle("wa-show")?card:null
  })
  more.title="메시지 도구"
  bar.append(el("span","wa-count"),el("span","wa-time"),more);footer.append(bar)
 }
 const text=card.querySelector('[data-component="MessageContent"]')?.textContent||""
 const t=card.querySelector('[class*="_metaSegment_"]:nth-child(2)')?.textContent||""
 const m=t.match(/(\d{1,2}):(\d\d)\s*(AM|PM)?/i)
 const time=m?String(m[3]?+m[1]%12+(m[3]==="PM"?12:0):+m[1]).padStart(2,"0")+":"+m[2]:""
 const tokens=card.querySelector('[class*="_metaSegment_"]:nth-child(3)')?.textContent?.match(/[\d,]+\s*t/i)?.[0]
 const turn=card.querySelector('[class*="_metaSegment_"]:first-child')?.textContent
 const count=[turn,tokens,Array.from(text.trim()).length.toLocaleString()+"자"].filter(Boolean).join(" · ")
 if(bar.children[0].textContent!==count)bar.children[0].textContent=count
 if(bar.children[1].textContent!==time)bar.children[1].textContent=time
 const paging=card.querySelector('[data-component="SwipeControls"]')
 card.classList.toggle("wa-paging",!!paging)
}
function teardown(){
 if(!view)return
 view.removeEventListener("click",tap)
 view.classList.remove("wa-read","wa-chat")
 view.querySelectorAll(".wa-added,.wa-meta,.wa-tools,.wa-expand").forEach(e=>e.remove())
 view.querySelectorAll(".wa-extra,.wa-large,.wa-show,.wa-paging").forEach(e=>e.classList.remove("wa-extra","wa-large","wa-show","wa-paging"))
 view=null;chatKey=null;chats=[];cards=[];close()
}
function sync(){
 frame=0;const current=document.querySelector('[data-component="ChatView"]')
 if(current!==view){teardown();view=current;if(view){view.classList.add("wa-chat");view.addEventListener("click",tap)}}
 mount()
 if(!view)return
 const key=ctx.state?.get("chat.active")?.chatId||location.pathname
 if(key!==chatKey){chatKey=key;view.classList.remove("wa-read");ctx.sendToBackend({type:"wave-list",request:"chat"+(++chatTicket)})}
 const top=view.querySelector('[data-spindle-mount="chat_top_dock"]')
 if(top&&!top.querySelector(".wa-added")){
  const wrap=el("div","wa-added");wrap.append(btn("☰",drawer),el("strong","wa-title","채팅"));const find=action("채팅 검색",()=>{
  if(ctx.host.surfaces.list?.(["command"]).some(x=>x.id==="action-manage-chats"&&x.invocable)){
   ctx.host.surfaces.invoke({kind:"command",id:"action-manage-chats"});return
  }
  const d=sheet("wa-find"),input=el("input","wa-search"),out=el("div","wa-results")
  input.placeholder="현재 불러온 메시지 검색"
  d.append(btn("‹　채팅 검색",close,"wa-item"),input,out)
  input.oninput=()=>{
   out.replaceChildren()
   const q=input.value.trim().toLowerCase()
   if(!q)return
   for(const node of view.querySelectorAll('[data-component="MessageContent"]')){
    const text=node.textContent||"",i=text.toLowerCase().indexOf(q)
    if(i>=0)out.append(btn(text.slice(Math.max(0,i-20),i+70),()=>{close();node.scrollIntoView({block:"center"})},"wa-item"))
   }
   if(!out.childElementCount)out.textContent="현재 화면에 일치하는 메시지가 없어요."
  }
  d.showModal();input.focus()
 })
 find.append(lens());wrap.append(find);top.prepend(wrap)
 }
 chatTitle()
 const area=view.querySelector(inputSel)
 if(area){
  tools(area)
  const model=area.querySelector(".wa-model")
  if(model){
   const label=ctx.state?.get("connections.active")?.model?.split("/").pop()||"연결"
   if(model.textContent!==label)model.textContent=label
   model.title=label
  }
 }
 view.querySelectorAll(msgSel).forEach(message)
}
function refresh(){if(!frame)frame=requestAnimationFrame(sync)}
document.addEventListener("pointerdown",outside,true)
function release(){cancelAnimationFrame(frame);document.removeEventListener("pointerdown",outside,true);receiveChat?.();teardown()}


 const observer=new MutationObserver(refresh);observer.observe(document.body,{subtree:true,childList:true});refresh()
 return ()=>{observer.disconnect();release();dispose();off?.();remove?.()}
}
