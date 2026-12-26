const STYLE=".wave-open{background:var(--lumiverse-bg)!important}\n.wave-open>[data-component=\"LandingPageCharacters\"]{display:none!important}\n.wave-library,.wave-dialog{font:14px/1.5 system-ui,sans-serif;color:var(--lumiverse-text);background:var(--lumiverse-bg);text-align:left}\n.wave-library *,.wave-dialog *{box-sizing:border-box}\n.wave-library button,.wave-dialog button{font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0;text-align:left}\n.wa-top{display:flex;align-items:center;justify-content:space-between;padding:14px 5%;border-bottom:1px solid var(--lumiverse-border)}\n.wa-top .wa-logo{font:1000 23px Arial;letter-spacing:-1px}\n.wa-logo:before{content:\"\";display:inline-block;width:30px;height:18px;margin-right:10px;transform:skew(-17deg);background:repeating-linear-gradient(90deg,var(--lumiverse-primary) 0 8px,transparent 8px 10px)}\n.wa-top button:last-child,.wa-heading .wa-sort{font-size:13px;color:var(--lumiverse-text-muted)}\n.wa-body{max-width:1040px;width:94%;margin:22px auto 70px}\n.wa-hero,.wa-art,.wa-tile{position:relative;overflow:hidden}\n.wa-hero{background:var(--lumiverse-text);border-radius:10px;isolation:isolate}\n.wa-track{display:flex;transition:transform .5s ease}\n.wa-track .wa-slide{flex:0 0 100%;position:relative;display:flex;justify-content:space-between;align-items:stretch;gap:4%;padding:22px 8% 22px 6%;color:var(--lumiverse-bg);overflow:hidden}\n.wa-art{background:linear-gradient(145deg,var(--lumiverse-primary),var(--lumiverse-text));color:var(--lumiverse-bg);display:grid;place-items:center;font:bold 30px system-ui}\n.wa-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%}\n.wa-hero .wa-art.wa-banner-bg{pointer-events:none;position:absolute;inset:-10%;filter:blur(11px) brightness(.85);font-size:0}\n.wa-hero .wa-art.wa-banner-bg img{object-position:center 35%}\n.wa-hero .wa-art.wa-banner-bg::after{pointer-events:none;content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,color-mix(in srgb,var(--lumiverse-text) 90%,transparent),color-mix(in srgb,var(--lumiverse-text) 55%,transparent) 55%,transparent)}\n.wa-left{position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;min-width:0;padding-bottom:8px;overflow-wrap:anywhere}\n.wa-left small{background:var(--lumiverse-primary);color:var(--lumiverse-primary-contrast);font:bold 11px system-ui;padding:3px 6px}\n.wa-left strong{font-size:clamp(19px,3vw,32px);line-height:1.2;margin:9px 0}\n.wa-left span,.wa-left strong,.wa-tags{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}\n.wa-left span{font-size:13px;color:var(--lumiverse-bg)}\n.wa-left em{margin-top:19px;font:600 13px system-ui;padding:8px 14px;border-radius:5px;background:var(--lumiverse-bg);color:var(--lumiverse-text)}\n.wa-slide .wa-poster{flex:none;width:clamp(104px,19%,176px);aspect-ratio:2/3;border-radius:7px;align-self:center}\n.wa-hero>.wa-prev,.wa-hero>.wa-next{position:absolute;top:45%;width:32px;height:40px;color:var(--lumiverse-bg);text-align:center;font-size:28px}\n.wa-next{right:0}.wa-prev{left:0}.wa-meter{position:absolute;bottom:9px;right:12px;font:12px monospace;color:var(--lumiverse-bg);background:color-mix(in srgb,var(--lumiverse-text) 70%,transparent);padding:3px 6px;pointer-events:none}\n.wa-heading{display:flex;align-items:center;gap:8px;font:800 18px system-ui;margin:28px 0 14px;color:var(--lumiverse-text)}\n.wa-heading i{flex:1;border-top:1px solid var(--lumiverse-border)}\n.wa-heading button:not(.wa-sort){border:1px solid var(--lumiverse-border);font-size:20px;width:30px;text-align:center}\n.wa-recent,.wa-stars{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none}\n.wa-recent .wa-tile{flex:none;width:calc((100% - 70px)/8)}\n.wa-tile .wa-card{position:relative;width:100%;display:block}\n.wa-card .wa-art{aspect-ratio:2/3}\n.wa-card span{position:absolute;bottom:0;width:100%;left:0;background:linear-gradient(transparent,color-mix(in srgb,var(--lumiverse-text) 94%,transparent));color:var(--lumiverse-bg);font-weight:700;padding:35px 9px 10px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.wa-tile .wa-star{position:absolute;right:5px;top:5px;background:color-mix(in srgb,var(--lumiverse-bg) 90%,transparent);color:var(--lumiverse-primary);font-size:20px;text-align:center;width:30px;height:30px}\n.wa-stars .wa-tile{flex:none;width:82px}\n.wa-stars .wa-art{aspect-ratio:1;border:3px solid var(--lumiverse-bg);outline:1px solid var(--lumiverse-text);outline-offset:-1px;border-radius:50%}\n.wa-stars span{position:static;display:block;background:none;color:var(--lumiverse-text);text-align:center;font-size:12px;padding:6px 0}\n.wa-search{background:var(--lumiverse-bg);color:var(--lumiverse-text);padding:10px 12px;border:1px solid var(--lumiverse-border);border-radius:6px;width:100%;margin-bottom:18px;font:15px system-ui}\n.wa-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}\n.wa-grid small{grid-column:1/-1}\ndialog.wave-dialog{position:fixed;inset:0;margin:auto;border:0;border-radius:14px;width:min(580px,94vw);max-height:90dvh;overflow:auto;padding:34px 20px 18px}\n.wave-dialog::backdrop{background:color-mix(in srgb,var(--lumiverse-text) 60%,transparent)}\n.wave-dialog .wa-x{position:absolute;top:0;right:5px;width:32px;text-align:center;font-size:23px}\n.wa-row{display:grid;grid-template-columns:36% 1fr;gap:16px}\n.wa-row .wa-poster{aspect-ratio:2/3;border-radius:6px}\n.wa-info{position:relative;min-width:0;height:0;min-height:100%;overflow:auto;display:flex;flex-direction:column;gap:6px;overflow-wrap:anywhere}\n.wa-info h2{font:800 21px/1.2 system-ui;margin:0;color:inherit}\n.wa-info>*{flex:none}\n.wa-tags{color:var(--lumiverse-text-muted);font-size:13px}\n.wa-info .wa-about{background:var(--lumiverse-fill-subtle);padding:12px;flex:1;min-height:44px;overflow:auto;white-space:pre-wrap;border-radius:6px}\n.wa-actions{display:flex;gap:10px;margin-top:18px}\n.wa-actions button{flex:1;text-align:center;background:var(--lumiverse-fill);border-radius:6px;padding:12px;font-weight:700}\n.wa-actions .wa-blue{background:var(--lumiverse-primary);color:var(--lumiverse-primary-contrast)}\n.wa-error{color:var(--lumiverse-danger,var(--lumiverse-text))}\n@media(max-width:720px){\n.wa-body{margin-top:12px}.wa-recent .wa-tile{width:29%}.wa-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}\n.wa-stars .wa-tile{width:68px}.wa-card span{font-size:12px}\n.wa-track .wa-slide{padding:14px 8%;gap:8px}.wa-left span{font-size:11px}.wa-left em{margin-top:10px;font-size:11px;padding:6px 9px}\n.wa-hero>.wa-next,.wa-hero>.wa-prev{width:24px}.wa-heading{font-size:16px;margin:22px 0 10px}\ndialog.wave-dialog{padding:32px 12px 12px}.wa-row{gap:10px}.wa-info h2{font-size:16px}.wa-info .wa-about{padding:7px;font-size:13px}.wa-info{gap:4px}\n}\r\n\n.wave-library .wa-top{padding:0;max-width:1040px;width:94%;margin:auto;height:48px}\n.wa-top .wa-menu,.wa-top .wa-log{font-size:21px;min-height:40px;min-width:38px;display:flex;align-items:center}\n.wa-top .wa-log{margin-inline:auto 0;justify-content:flex-end}\n.wa-top .wa-menu:not(:first-child),.wa-top .wa-menu:not(:only-child){font-weight:500}\n.wa-hero .wa-prev,.wa-hero .wa-next{border-radius:50%;background:color-mix(in srgb,var(--lumiverse-text) 70%,transparent);width:26px;height:26px;line-height:22px;top:calc(50% - 13px)}\n.wa-prev{left:4px}.wa-next{right:4px}\n.wa-stars{overflow-x:auto;overscroll-behavior-inline:contain}\n.wa-heading .wa-sort:before{content:\"\";display:inline-block;width:12px;height:10px;margin-right:6px;background:linear-gradient(currentColor,currentColor) 0 0/100% 1px,linear-gradient(currentColor,currentColor) 0 4px/70% 1px,linear-gradient(currentColor,currentColor) 0 8px/40% 1px;background-repeat:no-repeat}\n.wa-search-row,.wa-bar{display:flex;position:relative;align-items:center;gap:10px;margin-bottom:18px}\n.wa-search-row input,.wa-bar input{margin:0;border:1px solid var(--lumiverse-border);min-width:0;padding-right:40px}\n.wa-search-row .wa-eye{border:1px solid var(--lumiverse-border);border-radius:7px;flex:none;width:42px;height:42px;display:grid;place-items:center}\n.wa-search-row .wa-lens,.wa-bar button:last-child{position:absolute;right:60px;height:38px;display:grid;place-items:center;width:32px}\ndialog.wa-find,dialog.wa-drawer{padding:16px;height: min(680px,92dvh);max-height:100dvh}\ndialog.wa-drawer{margin:0 auto 0 0;height:100dvh;width:min(320px,86vw);border-radius:0}\n.wa-bar button:first-child{font-size:28px;padding:0 6px}.wa-bar button:last-child{right:6px}\n.wa-results .wa-heading button{width:auto;border:none;font-size:13px;color:var(--lumiverse-text-muted)}\n.wa-chip{display:inline-flex;gap:9px;padding:7px 10px;border:1px solid var(--lumiverse-border);margin:0 6px 8px 0;border-radius:20px}\n.wave-dialog .wa-item{display:flex;align-items:center;width:100%;gap:10px;padding:12px 2px;border-bottom:1px solid var(--lumiverse-border);overflow-wrap:anywhere}\n.wa-item .wa-art{width:40px;height:40px;flex:none;font-size:14px;border-radius:50%}\n@media(max-width:720px){\n dialog.wa-find{width:100%;max-width:100%;height:100dvh;border-radius:0}\n .wa-hero .wa-slide{padding:16px 11%}.wa-slide .wa-poster{width:clamp(92px,30vw,138px)}\n .wa-left{padding-bottom:4px}.wa-left em{margin-top:16px}\n .wa-body{margin-top:14px}\n}\n[data-wave-chat] [data-spindle-mount=chat_top_dock]{display:flex;align-items:center;min-height:43px;padding-inline:8px;transition:transform .22s,opacity .22s}\n.wa-added{display:flex;align-items:center;gap:9px;margin-right:auto;min-width:0;color:var(--lumiverse-text)}\n.wa-title{font:600 15px system-ui;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.wa-added button,.wa-tools button,.wa-meta button,[data-wave-chat] .wa-expand{border:none;background:none;color:inherit;display:grid;place-items:center;width:32px;height:32px;cursor:pointer;font:18px system-ui;padding:0}\n[data-wave-chat] :is([data-component=BubbleMessage],[data-component=MinimalMessage]):where([data-wave-row]){display:block!important;box-shadow:none!important;border:0!important;border-bottom:1px solid var(--lumiverse-border)!important;border-radius:0!important;padding:16px 8px!important;background:transparent!important;position:relative}\n[data-wave-chat] :is([data-component=BubbleMessage],[data-component=MinimalMessage]):where([data-wave-row])::before,[data-wave-chat] :is([data-component=BubbleMessage],[data-component=MinimalMessage]):where([data-wave-row])>[class*=\"_avatar\"],[data-wave-chat] :where([data-wave-row]) > [class*=\"_bubble_\"]>[class*=\"_header_\"],[data-wave-chat] :where([data-wave-row]) > [class*=\"_bubble_\"]>div:has(>button [class*=\"_brain_\"]){display:none!important}\n[data-wave-chat] :is([data-component=BubbleMessage],[data-component=MinimalMessage]):where([data-wave-row])>[class*=\"_bubble_\"]{width:100%;max-width:none;background:none!important;box-shadow:none;border:none;padding:0;position:relative}\n[data-wave-chat] :where([data-wave-row]) [data-component=MessageContent]{color:var(--lumiverse-text)!important;font-size:16px;line-height:1.85;overflow-wrap:anywhere}\n[data-wave-chat] :where([data-wave-row]) [data-component=MessageContent] em:not(:where(button *,label *,details *,[risu-btn] *,[risu-trigger] *)){font-style:normal;color:var(--lumiverse-text-muted);opacity:.8}\n[data-wave-chat] .wa-meta{display:flex;align-items:center;gap:8px;width:100%;font:12px system-ui;color:var(--lumiverse-text-muted);margin-top:12px}\n[data-wave-chat] :where([data-wave-row]) :is([data-component=BubbleActions],[class*=\"_actionsWrap_\"]){display:none!important}\n[data-wave-chat] .wa-show :is([data-component=BubbleActions],[class*=\"_actionsWrap_\"]){display:flex!important;position:absolute!important;inset:auto 6px 52px auto!important;max-width:96%;overflow:auto;z-index:8;background:var(--lumiverse-bg)!important;color:var(--lumiverse-text);opacity:1!important;transform:none!important;pointer-events:auto!important;visibility:visible!important;box-shadow:0 2px 15px color-mix(in srgb,var(--lumiverse-text) 14%,transparent);border:1px solid var(--lumiverse-border);border-radius:12px;padding:5px}\n[data-wave-chat] [data-component=InputArea]{transition:max-height .24s,padding .24s;max-height:80dvh}\n[data-wave-chat] [class*=\"_inputRow_\"]{display:flex;flex-wrap:wrap;align-items:center;gap:4px}\n[data-wave-chat] [class*=\"_inputWrapper_\"]{order:-1;flex:0 0 calc(100% - 32px);background:transparent;box-shadow:none}\n[data-wave-chat] [data-component=InputArea] [class*=\"_attachBtn_\"]{display:none!important}\n.wa-tools{display:flex;gap:4px;margin-right:auto}\n.wa-tools button{font-size:16px;border:1px solid var(--lumiverse-border);border-radius:50%}\n.wa-tools svg{width:16px}\n/* Outrank the native direct-child position rule even when InputArea loads last. */\n[data-wave-chat] [data-component=InputArea] > button.wa-expand{position:absolute;inset:6px 6px auto auto;z-index:1;color:var(--lumiverse-text-muted)}\n[data-wave-chat] .wa-large .wa-expand{transform:rotate(180deg)}\n[data-wave-chat] .wa-large :is([class*=\"_inputWrapper_\"],textarea){max-height:50dvh!important;height:50dvh!important}\n[data-wave-chat] [data-component=InputArea] button[class*=\"_sendBtn_\"]{border-radius:50%}\n[data-wave-read] [data-spindle-mount=chat_top_dock]{transform:translateY(-110%);opacity:0;pointer-events:none}\n[data-wave-read] [data-component=InputArea]{max-height:18px!important;height:18px!important;min-height:0!important;padding:0!important;overflow:hidden;cursor:pointer;background:var(--lumiverse-bg)!important}\n[data-wave-read] [data-component=InputArea]>*{visibility:hidden;pointer-events:none}\n[data-wave-chat] [data-chat-scroll]{scrollbar-width:none}\n@media(max-width:720px){[data-wave-chat] :where([data-wave-row]) [data-component=MessageContent]{font-size:17px}[data-wave-chat] [data-lumiverse-surface=chat-column-inner]{width:100%;max-width:100%}}\n\r\n.wa-added{flex:1}.wa-added button:last-child{margin-left:auto}\n[data-wave-chat] [class*=\"_inputRow_\"]{column-gap:6px}\n[data-wave-chat] [class*=\"_inputWrapper_\"]{flex-basis:100%;padding-right:32px}\n[data-wave-chat] .wa-tools{gap:2px}\n[data-wave-chat] .wa-tools button{width:30px;height:30px}\n[data-wave-chat] [data-spindle-mount=\"chat_top_dock\"]:has(.wa-added){width:100%!important;position:relative!important;inset:auto!important;pointer-events:auto}\n[data-wave-read] [data-spindle-mount=\"chat_top_dock\"]:has(.wa-added){pointer-events:none;max-height:0;min-height:0;padding-block:0}\n[data-wave-chat] :where([data-wave-row]) [data-component=\"MessageContent\"] :is(p,span){overflow-wrap:anywhere}\n.wa-find .wa-search{margin-top:8px}\n@media(max-width:370px){.wa-tools button{max-width:26px}[data-wave-chat] [data-component=\"InputArea\"] .wa-model{max-width:27%}}\r\n.wa-brand-row,.wave-dialog .wa-brand{display:flex;align-items:center}\n.wa-brand-row{justify-content:space-between;border-bottom:1px solid var(--lumiverse-border);padding-bottom:10px}\n.wave-dialog .wa-brand{gap:8px;min-height:40px;font:700 16px/1.2 system-ui,sans-serif;letter-spacing:-.4px}\n.wa-brand :is(svg,img){width:24px;height:24px;border-radius:6px}\n.wa-brand-row button:last-child{color:var(--lumiverse-text-muted);text-align:center;width:36px;height:36px;font-size:20px}\n.wa-drawer .wa-heading{font-size:13px;margin:16px 0 4px;color:var(--lumiverse-text-muted)}\n.wa-drawer .wa-item{font-size:13px}\r\n\n\n.wa-card,.wa-slide{user-select:none;-webkit-touch-callout:none}\n:is(.wa-card,.wa-slide) img{pointer-events:none}\ndialog.wa-popup{width:min(270px,90vw);padding:30px 18px 16px}\ndialog.wa-drawer{display:flex;flex-direction:column;overflow:hidden}\n.wa-list{overflow:auto;padding-bottom:65px;scrollbar-width:none;overscroll-behavior:contain}\n.wa-list .wa-heading{font:600 12px system-ui;color:var(--lumiverse-text-muted);width:100%;padding:7px 0;margin:7px 0 0}\n.wa-entry,.wave-dialog .wa-openrow,.wa-options button{display:flex;gap:10px;align-items:center;min-width:0}\n.wa-entry{min-height:55px;gap:4px;font-size:13px}\n.wa-entry>span,.wa-openrow span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.wa-openrow small{display:block;color:var(--lumiverse-text-muted)}\n.wa-openrow{flex:1}\n.wa-entry .wa-art,.wa-cover{width:39px;height:39px;border-radius:50%;font-size:13px;flex:none}\n.wa-cover{display:grid;grid-template-columns:1fr 1fr;overflow:hidden;border-radius:9px;background:var(--lumiverse-fill)}\n.wa-cover .wa-art{height:100%;width:100%;min-height:0;border-radius:0}\n.wa-cover>:only-child{grid-column:span 2;align-self:center;justify-self:center}\n.wa-cover>:first-child:nth-last-child(3){grid-row:span 2}\n.wa-openrow>svg{width:13px;flex:none;color:var(--lumiverse-text-muted)}\n.wa-entry .wa-more{text-align:center;width:30px;height:38px;font-size:18px}\n.wa-options{background:var(--lumiverse-fill-subtle);border:1px solid var(--lumiverse-border);border-radius:10px;width:165px;margin-left:auto;padding:6px}\n.wa-options button{font-size:13px;width:100%;padding:8px}\n.wa-options svg{width:15px;height:15px}\n.wa-options button:hover,.wa-entry:hover{background:var(--lumiverse-fill)}\n.wa-drawer .wa-create,.wa-drawer .wa-confirm{background:var(--lumiverse-primary);color:var(--lumiverse-primary-contrast);text-align:center;border-radius:8px}\n.wa-drawer .wa-create:not([hidden]){position:absolute;bottom:22px;right:18px;border-radius:50%;display:grid;place-items:center;width:42px;height:42px}\n.wa-list .wa-confirm{display:block;padding:10px;width:100%;margin-top:12px;position:sticky;bottom:0}\n[data-wave-chat] :where([data-wave-row]) [data-component=MessageContent]{font:400 14px/1.7 \"MaruBuri\",\"Maru Buri\",\"마루 부리\",\"Nanum Myeongjo\",\"Noto Serif KR\",Batang,serif!important;color:var(--lumiverse-text)!important}\n[data-wave-chat] :where([data-wave-row]) [data-component=MessageContent] em:not(:where(button *,label *,details *,[risu-btn] *,[risu-trigger] *)){color:var(--lumiverse-prose-italic,var(--lumiverse-text-muted));font-style:normal}\n[data-wave-chat] [data-spindle-mount=chat_top_dock]:has(.wa-added){padding-inline:8px!important;gap:3px;box-sizing:border-box}\n.wa-added{gap:4px}\n.wa-title{font-size:13px}\n.wa-added button,.wa-find-button{font-size:16px;width:28px;flex:none}\n[data-wave-chat] .wa-find-button{display:grid;place-items:center;order:999;background:none;border:0;padding:0;height:31px;cursor:pointer;color:var(--lumiverse-text-muted);opacity:.78}\n.wa-find-button svg{width:16px;height:16px}\n/* Native glass and focus styles may arrive after extension setup. */\n[data-component=ChatView][data-wave-chat] [data-component=InputArea]{\n border-radius:16px;border:1px solid var(--lumiverse-border);\n background:var(--lumiverse-bg-elevated,var(--lumiverse-bg));color:var(--lumiverse-text);\n backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:none\n}\n[data-component=ChatView][data-wave-chat] [data-component=InputArea]:focus-within{border-color:var(--lumiverse-border-hover,var(--lumiverse-border))}\n[data-wave-chat] [data-component=InputArea] [class*=\"_inputRow_\"] [class*=\"_inputWrapper_\"],\n[data-wave-chat] [data-component=InputArea] [class*=\"_inputWrapper_\"] textarea{\n background:transparent;border:0;box-shadow:none\n}\n\n[data-wave-chat] [data-component=InputArea] [class*=\"_inputRow_\"]{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px}\n[data-wave-chat] [class*=\"_inputWrapper_\"]{grid-row:1;grid-column:1/-1;min-width:0}\n[data-wave-chat] .wa-tools{grid-area:2/1;align-items:center}\n[data-wave-chat] .wa-tools button{font-size:14px;border:none;height:28px;width:28px}\n[data-wave-chat] .wa-tools svg,[data-wave-chat] .wa-expand svg,[data-wave-chat] [class*=\"_actionBar_\"] button svg{width:14px;height:14px}\n[data-wave-chat] .wa-extra [class*=\"_actionBar_\"] button{flex:0 0 28px}\n[data-wave-chat] :where([data-wave-row]) > [class*=\"_bubble_\"]:has(>[data-spindle-mount=message_footer]){\n display:grid!important;grid-template-columns:minmax(0,1fr) auto auto auto auto;align-items:center;column-gap:3px;row-gap:0;container-type:inline-size\n}\n[data-wave-chat] :where([data-wave-row]) > [class*=\"_bubble_\"]>*{grid-column:1/-1;min-width:0}\n[data-wave-chat] :where([data-wave-row]) [data-spindle-mount=message_footer],[data-wave-chat] .wa-meta{display:contents!important}\n[data-wave-chat] :where([data-wave-row]) [data-lv-receipt]{order:11;grid-column:2;margin:0!important;padding:0!important}\n[data-wave-chat] :where([data-wave-row]) .lv-receipt-bridge :is(.lv-receipt-time,.lv-receipt-usage){display:none!important}\n[data-wave-chat] :where([data-wave-row]) .lv-receipt-bridge button{width:24px;height:28px;padding:4px}\n[data-wave-chat] .wa-count,[data-wave-chat] .wa-time,[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls] span{font:11px/1.3 system-ui!important;white-space:nowrap;color:var(--lumiverse-text-muted);font-variant-numeric:tabular-nums}\n[data-wave-chat] .wa-count{order:12;grid-column:3;margin:0}\n[data-wave-chat] .wa-time{order:10;grid-column:1;justify-self:start;margin:0}\n[data-wave-chat] .wa-meta button{order:14;grid-column:5;width:26px;height:30px;font-size:14px;color:var(--lumiverse-text-muted)}\n[data-wave-chat] .wa-paging [data-component=SwipeControls]{order:13;grid-column:4;display:flex;align-items:center;justify-content:center;margin:0!important;gap:1px}\n[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls] button{width:22px;height:28px;padding:0;border:none;background:transparent}\n@container(max-width:340px){\n [data-wave-chat] .wa-count,[data-wave-chat] .wa-time,[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls] span{font-size:10px!important}\n [data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls] button,[data-wave-chat] .wa-meta button,[data-wave-chat] :where([data-wave-row]) .lv-receipt-bridge button{width:19px;padding:1px}\n}\n@container(max-width:295px){\n [data-wave-chat] .wa-count,[data-wave-chat] .wa-time,[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls] span{font-size:3.1cqw!important}\n}\n@media(max-width:720px){\n .wave-library,.wave-dialog,.wa-search{font-size:13px}\n .wa-left strong{font-size:16px}.wa-left small,.wa-left span,.wa-left em,.wa-meter{font-size:10px}\n .wa-heading{font-size:14px}.wa-heading .wa-sort,.wa-card span,.wa-stars span{font-size:11px}\n [data-wave-chat] [data-component=MessageList]{padding-inline:4px}\n [data-wave-chat] [data-component=InputArea]{left:6px;right:6px}\n}\n\r\n\n[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls]{align-self:center!important;padding:0!important;background:none!important;border:0!important;letter-spacing:normal!important}\n[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls]>span{min-width:0!important}\n\n[data-wave-chat] [class*=\"_sendBtnShell_\"]{grid-area:2/2}\n[data-wave-chat] [data-spindle-mount=chat_top_dock]:has(.wa-added){display:flex!important;pointer-events:auto!important}\n[data-wave-chat][data-wave-read] [data-spindle-mount=chat_top_dock]:has(.wa-added){pointer-events:none!important;padding-block:0!important}\n[data-wave-chat] [data-spindle-mount=chat_top_dock] [class*=\"_nativeDockActions_\"]{order:9998!important;flex:none;margin-inline:auto 0!important}\n[data-wave-chat] .wa-find-button{order:9999!important;pointer-events:auto}\n[data-wave-chat] .wa-meta button,[data-wave-chat] .wa-tools button{touch-action:manipulation}\n[data-wave-chat] .wa-count,[data-wave-chat] .wa-time{letter-spacing:0}\n[data-wave-chat] :where([data-wave-row]) > [class*=\"_bubble_\"]:has(>[data-spindle-mount=message_footer]){min-width:0}\n.wa-stars:empty{min-height:8px}\n.wa-cover{grid-auto-rows:minmax(0,1fr)}\n.wa-list .wa-openrow>span{min-width:0}\n.wa-list .wa-openrow small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n\n.wa-drawer .wa-options{\n position:absolute;z-index:5;max-height:calc(100% - 12px);overflow-y:auto;\n background:var(--lumiverse-bg-elevated,var(--lumiverse-bg));box-shadow:0 4px 16px var(--lumiverse-fill-heavy)\n}\n[data-component=ChatView][data-wave-chat],\n[data-wave-chat] :is([data-lumiverse-surface=chat-column],[data-lumiverse-surface=chat-column-inner],[data-chat-scroll],[data-component=MessageList]),\n[data-wave-chat] [data-spindle-mount=chat_top_dock]:has(.wa-added){background:#fff!important}\n[data-wave-chat] [data-component=InputArea]{margin-bottom:8px}\n[data-wave-chat] .wa-tools{width:100%;margin:0;flex-wrap:nowrap;gap:2px}\n[data-wave-chat] .wa-tools button{display:grid;place-items:center;color:var(--lumiverse-text-muted);opacity:.78;flex:0 0 28px;line-height:1}\n[data-wave-chat] .wa-tools button:last-child{margin-left:auto}\n[data-wave-chat] .wa-tools button:not(:last-child){transition:opacity .13s ease .1s,visibility 0s .1s}\n[data-wave-chat] .wa-extra .wa-tools button:not(:last-child){opacity:0;visibility:hidden;pointer-events:none;transition-delay:0s}\n[data-wave-chat] [data-component=InputArea] [class*=\"_actionBar_\"]{\n display:flex!important;position:absolute;left:14px;right:90px;bottom:15px;\n height:30px;align-items:center;justify-content:safe flex-end;overflow-x:auto;overflow-y:hidden;flex-wrap:nowrap;\n scrollbar-width:none;gap:1px;z-index:2;visibility:hidden;pointer-events:none;\n clip-path:inset(0 0 0 100%);opacity:0;translate:8px 0;\n transition:clip-path .22s ease,translate .22s ease,opacity .18s ease,visibility 0s .22s\n}\n[data-wave-chat] [data-component=InputArea].wa-extra [class*=\"_actionBar_\"]{\n visibility:visible;pointer-events:auto;clip-path:inset(0);opacity:1;translate:0;transition-delay:0s\n}\n@media(prefers-reduced-motion:reduce){\n [data-wave-chat] [data-component=InputArea] [class*=\"_actionBar_\"],[data-wave-chat] .wa-tools button{transition:none!important}\n}\r\n\r\n@media(max-width:768px){\n [data-wave-chat] [data-component=InputArea] [class*=\"_actionBar_\"]{left:10px;right:84px;bottom:calc(13px + env(safe-area-inset-bottom,0px))}\n}\n[data-wave-chat][data-wave-read] [data-component=InputArea] [class*=\"_actionBar_\"]{visibility:hidden!important;pointer-events:none!important}\n@supports(color:rgb(from white r g b)){\n [data-wave-chat] :where([data-wave-row]) [data-component=MessageContent],[data-wave-chat] .wa-added{\n  color:rgb(from var(--lumiverse-text) min(r,70) min(g,70) min(b,80))!important\n }\n [data-wave-chat] :where([data-wave-row]) [data-component=MessageContent] em:not(:where(button *,label *,details *,[risu-btn] *,[risu-trigger] *)){\n  color:rgb(from var(--lumiverse-prose-italic,var(--lumiverse-text-muted)) min(r,136) min(g,136) min(b,145))\n }\n}\r\n\n/* Only the footer gets this spacer, including turns without a receipt. */\n[data-wave-chat] .wa-meta::before{content:\"\";order:9;grid-column:1/-1;height:12px}\n[data-wave-chat] :where([data-wave-row]) [data-component=MessageContent] :is([class*=\"_prose_\"],.prose) p:not(:last-child):not(:has(img)):not(:where(button *,label *,details *,[risu-btn] *,[risu-trigger] *)){margin-bottom:.75em}\n[data-wave-chat] [data-spindle-mount=chat_top_dock]>.wa-find-button{margin-inline:0}\n[data-wave-chat] .wa-extra [class*=\"_actionBar_\"] [data-composer-action]{flex-shrink:0}\n\n[data-wave-chat] .wa-meta :is(.wa-time,.wa-count,button),[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls],[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls]>:is(button,span),[data-wave-chat] :where([data-wave-row]) [data-lv-receipt] :is(.lv-receipt-bridge,.mari-message-actions,button){\n display:flex;align-items:center;justify-content:center;align-self:center;height:30px!important;box-sizing:border-box;margin-block:0;padding-block:0\n}\n[data-wave-chat] .wa-meta :is(.wa-time,.wa-count),[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls]>span{\n line-height:30px!important;font-variant-numeric:tabular-nums!important;font-weight:400!important\n}\n[data-wave-chat] .wa-meta button svg,[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls] button svg,[data-wave-chat] :where([data-wave-row]) .lv-receipt-bridge button svg{display:block;margin:0}\n[data-wave-chat] .wa-meta button svg{width:16px;height:16px}\r\n[data-wave-chat] :where([data-wave-row]) [data-component=SwipeControls]>span{transform:translateY(-.6px) translateZ(0)}\r\n\r\n\n/* Preserve host extension slots without displacing the send button. */\n[data-wave-chat] [data-component=InputArea] [data-spindle-mount^=chat_input_tools_]:not(:empty){\n display:flex;grid-column:1/-1;min-width:0;max-width:100%;flex-wrap:wrap;gap:4px\n}\n[data-wave-chat] [data-spindle-mount=chat_input_tools_left]{grid-row:3}\n[data-wave-chat] [data-spindle-mount=chat_input_tools_right]{grid-row:4;justify-content:flex-end}\n\n@media (min-width: 1024px) and (hover: hover) and (pointer: fine) {\n  [data-component=ChatView][data-wave-chat]:has(> .wa-rail) {\n    --wa-rail-width:256px;\n    position:relative;box-sizing:border-box;padding-left:var(--wa-rail-width);\n  }\n  [data-wave-chat] > .wa-rail {\n    position:absolute;inset:0 auto 0 0;z-index:10;box-sizing:border-box;\n    display:flex;flex-direction:column;overflow:hidden;width:var(--wa-rail-width);\n    padding:12px 14px;border-right:1px solid var(--lumiverse-border);\n  }\n  .wa-rail .wa-list {min-height:0;flex:1}\n  .wa-rail .wa-entry:has([aria-current=page]) {background:var(--lumiverse-fill);border-radius:8px}\n  [data-wave-chat]:has(> .wa-rail) .wa-added > button:first-child {display:none}\n  [data-component=ChatView][data-wave-chat] [data-lumiverse-surface=chat-column-inner] {\n    width:94%;max-width:800px;margin-inline:auto;\n  }\n  [data-wave-chat] :where([data-wave-row]) [data-component=MessageContent] {\n    font-size:16px!important;line-height:26px!important;\n  }\n  [data-wave-chat] :where([data-wave-row]) [data-component=MessageContent] :is([class*=\"_prose_\"],.prose) > p:not(:last-child):not(:has(img)) {margin-bottom:22px}\n}\n"
export function setup(ctx){
 const remove=ctx.dom.addStyle(STYLE)
 let chats=[],host,root,body,timer,timeout,modal,request=0,cards=[],index=0,sort=0,query="",paused=false
 const el=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text!=null)e.textContent=text;return e}
 function btn(label,fn,cls=""){const b=el("button",cls,label);b.type="button";b.onclick=fn;return b}
 let catalog=[],seq=0,hold,cacheKey="",stamp=0
 const pending=new Map(),dates=new Map()
 let prefs={folders:[],moves:{},pins:{},hidden:[]}
 function persist(){try{localStorage.setItem(cacheKey,JSON.stringify(prefs))}catch{ctx.toast?.error?.("보관함을 저장할 수 없어요.")}}
 function touch(id){const f=prefs.folders.find(f=>f.id===id);if(f)f.time=Date.now()}
 function accept(p){
  const key="wave:library:"+(p.owner||"local")
  if(cacheKey!==key){
   prefs={folders:[],moves:{},pins:{},hidden:[]}
   cacheKey=key
   try{prefs=JSON.parse(localStorage.getItem(key))||prefs}catch{}
  }
  chats=p.chats||[];catalog=p.cards;cards=catalog.filter(c=>!prefs.hidden.includes(c.id))
 }
 function visibility(c,hide){
  prefs.hidden=prefs.hidden.filter(x=>x!==c.id)
  if(hide)prefs.hidden.push(c.id)
  persist();close();cards=catalog.filter(x=>!prefs.hidden.includes(x.id));draw()
 }
 function hiddenList(){
  const d=sheet("wa-popup")
  d.append(btn("×",close,"wa-x"),heading("홈에서 숨긴 작품"))
  for(const c of catalog.filter(x=>prefs.hidden.includes(x.id))){
   const b=btn("",()=>visibility(c,false),"wa-item")
   b.append(art(c),el("span","",c.name+" · 다시 표시"));d.append(b)
  }
  const native=host.querySelector('button[class*="_hiddenManagerBtn_"]:not([role="checkbox"])')
  if(native)d.append(btn("루미버스 숨김 관리",()=>{close();native.click()},"wa-item"))
  d.showModal()
 }
 function longPress(b,c){
  let x,y,suppress=false
  const stop=()=>clearTimeout(hold)
  function show(){
   stop();if(!b.isConnected||modal)return
   suppress=true
   const d=sheet("wa-popup")
   d.append(btn("×",close,"wa-x"),btn("캐릭터 편집",async()=>{
    close()
    try{await ctx.host.surfaces.invoke({kind:"modal",id:"character_editor"},{id:c.id})}
    catch{const error=sheet("wa-popup");error.append(btn("편집 창을 열 수 없어요. 닫기",close));error.showModal()}
   },"wa-item"),btn("홈에서 숨기기",()=>visibility(c,true),"wa-item"))
   d.showModal()
  }
  b.oncontextmenu=e=>{e.preventDefault();show()}
  b.onpointerdown=e=>{stop();suppress=false;x=e.clientX;y=e.clientY;if(e.button===0)hold=setTimeout(show,500)}
  b.onpointermove=e=>{if(Math.hypot(x-e.clientX,y-e.clientY)>9)stop()}
  b.onpointerleave=b.onpointercancel=b.onpointerup=stop
  b.addEventListener("click",e=>{if(suppress){e.stopImmediatePropagation();e.preventDefault();suppress=false}},true)
 }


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
  row.append(art(c,"wa-poster"),info)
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
  longPress(b,c);b.append(art(c),el("span","",c.name));box.append(b)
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
  if(!cards.length){body.append(catalog.length?btn("홈에서 숨긴 작품 보기",hiddenList,"wa-item"):el("p","","등록된 작품이 없어요."));return}
  const date=new Date().toDateString()
  function rank(c){let n=2166136261;for(const x of date+c.id)n=Math.imul(n^x.charCodeAt(0),16777619);return n>>>0}
  const picks=[...cards].sort((a,b)=>rank(a)-rank(b)).slice(0,6)
  const hero=el("div","wa-hero"),track=el("div","wa-track"),meter=el("span","wa-meter")
  for(const c of picks){
   const slide=btn("",()=>preview(c),"wa-slide"),left=el("div","wa-left")
   left.append(el("small","","오늘의 추천"),el("strong","",c.name),el("span","",c.tags.slice(0,5).map(t=>"#"+t).join(" ")),el("em","","자세히 보기"))
   longPress(slide,c);slide.append(art(c,"wa-banner-bg"),left,art(c,"wa-poster"));track.append(slide)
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
  const hidden=btn("",hiddenList,"wa-eye")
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
  if(p?.type==="wave-changed"){pending.get(p.request)?.(p.ok);return}
  if(!body||p?.type!=="wave-result"||p.request!==request)return
  clearTimeout(timeout)
  if(!Array.isArray(p.cards))return fail()
  accept(p);draw()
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
 d.oncancel=close;d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}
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
const desktop=matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)")
let rail
function syncRail(reload=false){
 if(reload||!desktop.matches||!rail?.isConnected){
  rail?.remove();rail=null
  if(desktop.matches&&view)drawer(true)
 }
}
desktop.addEventListener("change",refresh)
function drawer(mode){
 const fixed=mode===true
 const d=fixed?el("aside","wave-dialog wa-drawer wa-rail"):sheet("wa-drawer")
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
 header.append(brand);if(!fixed)header.append(dismiss)
 d.append(header)
 const list=el("div","wa-list"),add=action("보관함 만들기",()=>edit(null),"wa-create")
 add.append(icon("M2 6V19H22V7H11L9 4H2ZM12 10V16M9 13H15"))
 d.append(list,add)
 if(fixed){rail=d;d.setAttribute("aria-label","채팅 목록");view.append(d)}
 else d.showModal()
 let page="",all=false
 const items=chats.slice()
 if(items.length)fetch("/api/v1/chats/recent?limit=50",{cache:"no-store",credentials:"same-origin"})
  .then(r=>r.ok?r.json():null).then(data=>{
   if(!d.isConnected||!Array.isArray(data?.data))return
   for(const item of data.data){
    const c=items.find(x=>x.id===item.id)
    if(!c||!item.last_message_preview)continue
    c.preview=item.last_message_preview.slice(0,80)
    const text=Array.from(list.querySelectorAll(".wa-openrow")).find(b=>b.dataset.chat===c.id)?.querySelector("span")
    if(text&&!text.querySelector("small"))text.append(el("small","",c.preview))
   }
  }).catch(()=>{})
 const name=c=>c.name||catalog.find(x=>x.id===c.card)?.name||"채팅"
 const members=id=>chats.filter(c=>(prefs.moves[c.id]||"")===id)
 const avatar=c=>art(catalog.find(x=>x.id===c.card)||{name:name(c)})
 function cover(f){
  const box=el("div","wa-cover")
  const used=new Set()
  for(const c of members(f.id).sort((a,b)=>b.time-a.time)){
   if(used.has(c.card))continue
   used.add(c.card);box.append(avatar(c));if(used.size===4)break
  }
  if(!used.size)box.append(icon("M2 6V19H22V7H11L9 4H2Z"))
  return box
 }
 list.onscroll=()=>d.querySelector(".wa-options")?.remove()
 function panel(title){
  d.querySelector(".wa-options")?.remove()
  add.hidden=true;list.replaceChildren(btn("‹　"+title,render,"wa-item"))
 }
 function save(){d.querySelector(".wa-options")?.remove();persist();render()}
 function edit(f,c){
  panel(c||f?"이름 수정":"보관함 만들기")
  const field=el("input","wa-search");field.placeholder=c?"채팅 이름":"보관함 이름";field.value=c?name(c):f?.name||"";field.maxLength=100
  list.append(field);field.focus()
  const chosen=new Set()
  if(!c&&!f)for(const item of chats){
   const label=el("label","wa-entry"),check=el("input");check.type="checkbox";check.onchange=()=>check.checked?chosen.add(item.id):chosen.delete(item.id)
   label.append(check,avatar(item),el("span","",name(item)));list.append(label)
  }
  const ok=btn("저장",()=>{
   const value=field.value.trim();if(!value||ok.disabled)return field.focus()
   if(c)return mutate(c,value,ok)
   if(f)f.name=value
   else{
    const id=Date.now().toString()
    prefs.folders.unshift({id,name:value,time:Date.now()})
    for(const key of chosen)prefs.moves[key]=id
    page="";all=false
   }
   save()
  },"wa-confirm")
  list.append(ok);field.onkeydown=e=>{if(!e.isComposing&&e.key==="Enter")ok.click()}
 }
 function mutate(c,value,b){
  b.disabled=true
  const id=++seq
  const stop=setTimeout(()=>finish(false),12000)
  function finish(ok){
   pending.delete(id);clearTimeout(stop)
   if(!ok){b.disabled=false;b.textContent="실패 · 다시 시도";return}
   if(value)c.name=value
   else{
    chats=chats.filter(x=>x.id!==c.id);delete prefs.moves[c.id];delete prefs.pins[c.id]
    if(chatKey===c.id){persist();close();ctx.host.surfaces.invoke({kind:"route",id:"/"});return}
   }
   chatTitle();save()
  }
  pending.set(id,finish)
  ctx.sendToBackend({type:value?"wave-rename":"wave-delete",id:c.id,name:value,request:id})
 }
 function move(c){
  panel("보관함 이동")
  let dest=prefs.moves[c.id]||""
  for(const f of [...prefs.folders,{name:"미분류",id:""}]){
   const label=el("label","wa-entry"),radio=el("input");radio.type="radio";radio.name="folder";radio.checked=dest===f.id;radio.onchange=()=>dest=f.id
   label.append(radio,cover(f),el("span","",f.name+" · "+members(f.id).length));list.append(label)
  }
  list.append(btn("확인",()=>{prefs.moves[c.id]=dest;touch(dest);save()},"wa-confirm"))
 }
 function row(item,f){
  const line=el("div","wa-entry"),pinned=f?item.pin:prefs.pins[item.id]
  const open=btn("",()=>{
   if(f){page=item.id;touch(page);persist();render()}
   else{touch(prefs.moves[item.id]);persist();close();ctx.host.surfaces.invoke({kind:"route",id:"/chat/:chatId"},{chatId:item.id})}
  },"wa-openrow")
  const text=el("span","",f?item.name:name(item))
  if(!f)open.dataset.chat=item.id
  if(fixed&&!f&&item.id===chatKey)open.setAttribute("aria-current","page")
  if(!f&&item.preview)text.append(el("small","",item.preview))
  if(f)text.append(el("small","",members(item.id).length+"개"))
  open.append(f?cover(item):avatar(item),text)
  if(item.branch)open.append(icon("M20 6H9A6 6 0 0 0 9 18H20M17 3L20 6L17 9M17 15L20 18L17 21"))
  if(pinned)open.append(icon("M7 4H17L16 11L19 15H5L8 11ZM12 15V21"))
  const more=btn("⋮",()=>{
   const prev=d.querySelector(".wa-options");prev?.remove();if(prev&&prev===line.options){line.options=null;return}
   const box=line.options=el("div","wa-options")
   function option(label,path,fn){const b=btn("",fn);b.append(icon(path),el("span","",label));box.append(b)}
   option(pinned?"고정 해제":"고정하기","M7 4H17L16 11L19 15H5L8 11ZM12 15V21",()=>{if(f)item.pin=!pinned;else prefs.pins[item.id]=!pinned;save()})
   option("이름 수정","M3 16L16 3L21 8L8 21H3Z",()=>f?edit(item):edit(null,item))
   if(!f)option("보관함으로 이동","M2 6V19H22V7H11L9 4H2Z",()=>move(item))
   option("삭제하기","M3 6H21M6 6L7 21H17L18 6M9 3H15",()=>{
    panel("삭제 확인")
    const ok=btn("삭제",()=>{
     if(!f)return mutate(item,null,ok)
     for(const c of members(item.id))delete prefs.moves[c.id]
     prefs.folders=prefs.folders.filter(x=>x.id!==item.id);save()
    },"wa-confirm")
    list.append(el("p","",f?"보관함만 삭제하고 채팅은 미분류 목록에 남겨요.":"‘"+name(item)+"’ 채팅을 삭제할까요? 되돌릴 수 없어요."),btn("취소",render),ok)
   })
   d.append(box)
   const r=more.getBoundingClientRect(),bounds=d.getBoundingClientRect()
   const scale=bounds.height/d.offsetHeight||1
   const below=(r.bottom-bounds.top)/scale+3
   const above=(r.top-bounds.top)/scale-box.offsetHeight-3
   box.style.top=Math.max(6,below+box.offsetHeight<=d.clientHeight-6?below:above)+"px"
   box.style.right=Math.max(6,(bounds.right-r.right)/scale)+"px"
  },"wa-more");more.title="더보기"
  line.append(open,more);list.append(line)
 }
 function render(){
  d.querySelector(".wa-options")?.remove();list.replaceChildren();add.hidden=false
  const folders=prefs.folders.map(f=>({...f,rank:Math.max(f.time,...members(f.id).map(c=>c.time))})).sort((a,b)=>(+!!b.pin- +!!a.pin)||b.rank-a.rank).map(f=>prefs.folders.find(x=>x.id===f.id))
  const back=()=>{page="";all=false;render()}
  list.append(btn(page?"‹　"+folders.find(x=>x.id===page)?.name:all?"‹　보관함":"보관함　›",page||all?back:()=>{all=true;render()},"wa-heading"))
  if(!page)for(const f of folders.slice(0,all?undefined:4))row(f,true)
  if(all&&!page)return
  list.append(el("h2","wa-heading","채팅 목록"))
  for(const c of members(page).sort((a,b)=>Number(!!prefs.pins[b.id])-Number(!!prefs.pins[a.id])))row(c,false)
 }
 render()
}

const receiveChat=ctx.onBackendMessage(p=>{
 if(p?.type!=="wave-result"||p.request!=="chat"+chatTicket||!view||!p.cards)return
 accept(p);chatTitle();syncRail(true)
})
function chatTitle(){
 const title=view?.querySelector(".wa-title"),c=chats.find(x=>x.id===chatKey)
 if(!title)return
 const active=ctx.state?.get("chat.active")
 const name=c?.name||cards.find(x=>x.id===active?.characterId)?.name||"채팅"
 if(title.textContent!==name)title.textContent=name
}
function collapse(){
 view.toggleAttribute("data-wave-read")
 if(view.hasAttribute("data-wave-read"))view.querySelector("textarea:focus")?.blur()
}
// Let the host own interactive HTML, including controls inside shadow roots.
const cardControls='[risu-btn],[risu-trigger],[risu-form],[data-risu-form],[data-rc-trigger],[data-lumiverse-html-island]'
const nativeSlots='[data-spindle-mount=message_header]:not(:empty),[data-spindle-mount=message_footer]>:not(.wa-meta,[data-lv-receipt]):not(:has([data-lv-receipt]))'
function tap(e){
 if(e.defaultPrevented||e.composedPath().some(n=>n.matches?.(cardControls+',label,details,form,[data-spindle-extension-root],[data-spindle-ext-id],[data-spindle-host-surface],[data-risu-bg-host]')))return
 const row=e.target.closest(msgSel)
 if(row&&!row.hasAttribute("data-wave-row"))return
 if(e.target.closest("[data-wave-read] "+inputSel)){collapse();return}
 if(!e.target.closest('[data-chat-scroll]')||e.target.closest('button,a,textarea,input,select,iframe,summary,[role=button],img,[contenteditable=true]')||window.getSelection()?.toString())return
 collapse()
}
function outside(e){
 if(!e.target.closest(".wa-options,.wa-more"))(modal||rail)?.querySelector(".wa-options")?.remove()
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
 const quote=btn('″',()=>{
  const field=area.querySelector("textarea");if(!field)return
  const a=field.selectionStart,b=field.selectionEnd
  ctx.composer.insertText('"'+field.value.slice(a,b)+'"')
  requestAnimationFrame(()=>{field.focus();field.setSelectionRange(a+1,b+1)})
 });quote.title="큰따옴표"
 const more=action("루미버스 도구",()=>more.setAttribute("aria-expanded",String(area.classList.toggle("wa-extra"))))
 more.append(icon("M4 7H20M4 17H20M9 4V10M15 14V20"))
 for(const [b,path] of [[mark,"M12 3V21M4 7L20 17M4 17L20 7"],[etc,"M4 12h.1M12 12h.1M20 12h.1"],[quote,"M7 7v6q0 3-2 4M17 7v6q0 3-2 4"]]){
  const svg=icon(path)
  if(b===etc)svg.setAttribute("stroke-width","3.6")
  if(b===quote)svg.setAttribute("stroke-width","2.5")
  b.setAttribute("aria-label",b.title);b.replaceChildren(svg)
 }
 more.setAttribute("aria-expanded","false")
 tools.append(mark,etc,quote,more)
 row.prepend(tools);area.append(expand)
}
const oldDates=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  oldDates.unobserve(target)
  const key=ctx.state?.get("chat.active")?.chatId,id=target.dataset.messageId
  if(!key||!id||dates.has(id)||!target.isConnected)continue
  dates.set(id,0)
  fetch("/api/v1/chats/"+encodeURIComponent(key)+"/messages/"+encodeURIComponent(id),{cache:"no-store",credentials:"same-origin"})
   .then(r=>r.ok?r.json():null).then(m=>{
    if(!view||key!==chatKey||m?.id!==id||m.chat_id!==key)return
    const t=m.swipe_dates?.[m.swipe_id]??m.send_date
    if(t){dates.set(id,t*1000);refresh()}
   }).catch(()=>{})
 }
})
function message(card){
 // Card controls own their clicks, not the surrounding message layout.
 if(card.querySelector(nativeSlots)){
  if(card.hasAttribute("data-wave-row")){
   oldDates.unobserve(card)
   card.removeAttribute("data-wave-row")
   card.querySelector('[data-spindle-mount=message_footer]>.wa-meta')?.remove()
   card.classList.remove("wa-show","wa-paging")
   if(menu===card)menu=null
  }
  return
 }
 card.toggleAttribute("data-wave-row",true)
 if(card.dataset.messageId&&!dates.has(card.dataset.messageId))oldDates.observe(card)
 const footer=card.querySelector('[data-spindle-mount="message_footer"]')
 if(!footer)return
 let bar=footer.querySelector(".wa-meta")
 if(!bar){
  bar=el("div","wa-meta")
  const more=btn("",()=>{
   if(menu&&menu!==card)menu.classList.remove("wa-show")
   menu=card.classList.toggle("wa-show")?card:null
  })
  more.title="메시지 도구";more.setAttribute("aria-label",more.title)
  const dots=icon("M4 12h.01M12 12h.01M20 12h.01")
  dots.setAttribute("stroke-width","3.4");dots.setAttribute("aria-hidden","true");more.append(dots)
  bar.append(el("span","wa-count"),el("span","wa-time"),more);footer.append(bar)
 }
 const text=card.querySelector('[data-component="MessageContent"]')?.textContent||""
 const parts=card.querySelectorAll('[class*="_metaSegment_"]')
 const turn=parts[0]?.textContent
 const raw=parts[1]?.textContent||""
 const m=raw.match(/([A-Za-z]+) (\d+), (\d+):(\d+)\s*(AM|PM)/)
 const pad=n=>String(n).padStart(2,"0")
 const stamp=dates.get(card.dataset.messageId)
 const d=stamp?new Date(stamp):null
 const label=d?[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join(".")+". "+pad(d.getHours())+":"+pad(d.getMinutes()):m?pad(1+"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ").indexOf(m[1]))+"."+pad(m[2])+". "+pad(m[3]%12+(m[5]==="PM"?12:0))+":"+m[4]:raw.replace("·","").trim()
 const time=[turn,label].filter(Boolean).join(" · ")
 const count=Array.from(text.trim()).length.toLocaleString()+"자"
 if(bar.children[0].textContent!==count)bar.children[0].textContent=count
 if(bar.children[1].textContent!==time)bar.children[1].textContent=time
 const paging=card.querySelector('[data-component="SwipeControls"]')
 card.classList.toggle("wa-paging",!!paging)
}
function teardown(){
 if(!view)return
 view.querySelectorAll("[data-wave-row]").forEach(row=>row.removeAttribute("data-wave-row"))
 oldDates.disconnect();view.removeEventListener("click",tap)
 view.removeAttribute("data-wave-read");view.removeAttribute("data-wave-chat")
 view.querySelectorAll(".wa-added,.wa-find-button,.wa-meta,.wa-tools,.wa-expand").forEach(e=>e.remove())
 view.querySelectorAll(".wa-extra,.wa-large,.wa-show,.wa-paging").forEach(e=>e.classList.remove("wa-extra","wa-large","wa-show","wa-paging"))
 rail?.remove();rail=null;view=null;chatKey=null;chats=[];cards=[];close()
}
function sync(){
 frame=0;const current=document.querySelector('[data-component="ChatView"]')
 if(current!==view){teardown();view=current;if(view){view.setAttribute("data-wave-chat","");view.addEventListener("click",tap)}}
 mount()
 if(!view)return
 const key=ctx.state?.get("chat.active")?.chatId||location.pathname
 if(key!==chatKey){chatKey=key;oldDates.disconnect();dates.clear();stamp=0;view.removeAttribute("data-wave-read");ctx.sendToBackend({type:"wave-list",request:"chat"+(++chatTicket)})}
 syncRail()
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
 find.className="wa-find-button";find.append(lens());top.prepend(wrap);top.append(find)
 }
 chatTitle()
 const area=view.querySelector(inputSel)
 if(area)tools(area)
 const revision=ctx.state?.get("chat.messageCount")+"-"+Array.from(view.querySelectorAll('[data-component=SwipeControls]'),n=>n.parentElement.parentElement.dataset.messageId+n.textContent).join("|")
 if(!stamp||stamp!==revision){
  stamp=revision
  for(const m of ctx.messages?.getRecent(200)||[]){
   const t=m.swipe_dates?.[m.swipe_id]??m.send_date
   if(t)dates.set(m.id,t*1000)
  }
 }
 view.querySelectorAll(msgSel).forEach(message)
}
function refresh(){if(!frame)frame=requestAnimationFrame(sync)}
document.addEventListener("pointerdown",outside,true)
function release(){desktop.removeEventListener("change",refresh);oldDates.disconnect();clearTimeout(hold);cancelAnimationFrame(frame);document.removeEventListener("pointerdown",outside,true);receiveChat?.();teardown()}


 const observer=new MutationObserver(refresh);observer.observe(document.body,{subtree:true,childList:true,attributeFilter:["data-lv-receipt"]});refresh()
 return ()=>{observer.disconnect();release();dispose();off?.();remove?.()}
}
