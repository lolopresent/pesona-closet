const paths={
'scan-face':"<path d='M3 7V5a2 2 0 0 1 2-2h2'/><path d='M17 3h2a2 2 0 0 1 2 2v2'/><path d='M21 17v2a2 2 0 0 1-2 2h-2'/><path d='M7 21H5a2 2 0 0 1-2-2v-2'/><path d='M8 14s1.5 2 4 2 4-2 4-2'/><path d='M9 9h.01'/><path d='M15 9h.01'/>",
'zoom-in':"<circle cx='11' cy='11' r='8'/><path d='m21 21-4.3-4.3'/><path d='M11 8v6'/><path d='M8 11h6'/>",
'zoom-out':"<circle cx='11' cy='11' r='8'/><path d='m21 21-4.3-4.3'/><path d='M8 11h6'/>",
'notebook-pen':"<path d='M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4'/><path d='M2 6h4'/><path d='M2 10h4'/><path d='M2 14h4'/><path d='M2 18h4'/><path d='M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z'/>",
'lock':"<rect width='18' height='11' x='3' y='11' rx='2' ry='2'/><path d='M7 11V7a5 5 0 0 1 10 0v4'/>",
'lock-open':"<rect width='18' height='11' x='3' y='11' rx='2' ry='2'/><path d='M7 11V7a5 5 0 0 1 9.9-1'/>",
'settings':"<path d='M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915'/><circle cx='12' cy='12' r='3'/>",
'pencil':"<path d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z'/><path d='m15 5 4 4'/>",
'languages':"<path d='m5 8 6 6'/><path d='m4 14 6-6 2-3'/><path d='M2 5h12'/><path d='M7 2h1'/><path d='m22 22-5-10-5 10'/><path d='M14 18h6'/>",
'eye-off':"<path d='M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49'/><path d='M14.084 14.158a3 3 0 0 1-4.242-4.242'/><path d='M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143'/><path d='m2 2 20 20'/>",
'camera':"<path d='M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z'/><circle cx='12' cy='13' r='3'/>",
'sparkles':"<path d='M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z'/><path d='M20 2v4'/><path d='M22 4h-4'/><circle cx='4' cy='20' r='2'/>",
'check':"<path d='M20 6 9 17l-5-5'/>",
'plus':"<path d='M5 12h14'/><path d='M12 5v14'/>",
'chevron-down':"<path d='m6 9 6 6 6-6'/>",
'ellipsis':"<circle cx='12' cy='12' r='1'/><circle cx='19' cy='12' r='1'/><circle cx='5' cy='12' r='1'/>",
'pipette':"<path d='m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12'/><path d='m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z'/><path d='m2 22 .414-.414'/>",
'star':"<path d='M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z'/>",
'chevron-right':"<path d='m9 18 6-6-6-6'/>",
'search':"<path d='m21 21-4.34-4.34'/><circle cx='11' cy='11' r='8'/>",
'arrow-left':"<path d='m12 19-7-7 7-7'/><path d='M19 12H5'/>",
'image-plus':"<path d='M16 5h6'/><path d='M19 2v6'/><path d='M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/><circle cx='9' cy='9' r='2'/>",
'bot':"<path d='M12 8V4H8'/><rect width='16' height='12' x='4' y='8' rx='2'/><path d='M2 14h2'/><path d='M20 14h2'/><path d='M15 13v2'/><path d='M9 13v2'/>",
'book':"<path d='M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20'/>",
'trash':"<path d='M10 11v6'/><path d='M14 11v6'/><path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6'/><path d='M3 6h18'/><path d='M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'/>",
'users':"<path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/><path d='M16 3.128a4 4 0 0 1 0 7.744'/><path d='M22 21v-2a4 4 0 0 0-3-3.87'/><circle cx='9' cy='7' r='4'/>",
'rotate-ccw':"<path d='M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8'/><path d='M3 3v5h5'/>",
'x':"<path d='M18 6 6 18'/><path d='m6 6 12 12'/>",
'square-pen':"<path d='M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7'/><path d='M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z'/>",
'square-plus':"<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M8 12h8'/><path d='M12 8v8'/>",
'grip-vertical':"<circle cx='9' cy='12' r='1'/><circle cx='9' cy='5' r='1'/><circle cx='9' cy='19' r='1'/><circle cx='15' cy='12' r='1'/><circle cx='15' cy='5' r='1'/><circle cx='15' cy='19' r='1'/>",
'folder':"<path d='M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z'/>",
'shirt':"<path d='M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23'/>"
};
export const icon = name => paths[name] ? `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>` : '';

export const css = `
:host{--bg:#f2f3f5;--card:#fff;--soft:#e7e9ed;--line:#1a20301a;--ink:#24262b;--sub:#5f646d;--on:#dbe3ee;--key:#343840;--keyink:#fff;--btn:#dce0e6;--btnink:#24262b;--bad:#b23a43;--accent:#165dbd;
font:14px/1.45 Pretendard,-apple-system,BlinkMacSystemFont,"Noto Sans KR","Malgun Gothic",sans-serif;color:var(--ink);letter-spacing:-.02em;text-shadow:none;display:flex;align-items:center}
:host([data-dark]){--bg:#25272c;--card:#34373e;--soft:#2f3238;--line:#ffffff1f;--ink:#f1f2f4;--sub:#b9bec8;--on:#3b4557;--key:#5a6270;--keyink:#fff;--btn:#474c57;--btnink:#f1f2f4;--tick:#8fb4e8;--bad:#ff9a9f;--accent:#9cc8ff;color-scheme:dark}
*{box-sizing:border-box}[hidden]{display:none!important}
button,input,select,textarea{font:inherit;color:inherit;letter-spacing:inherit;background:none;border:0;padding:0;margin:0}
button,select,summary{cursor:pointer}button{display:flex;align-items:center;justify-content:center;gap:5px;border-radius:10px;min-height:36px}
button:disabled{opacity:.4;cursor:default}
#panel[aria-busy=true]{cursor:progress}#panel[aria-busy=true] :is(.card,[data-action]:not(.card [data-action],[data-action=close],[data-action=translate],:disabled)){opacity:.55;cursor:progress;transition:opacity .2s}
:is(button,summary,input,textarea,select):focus-visible{outline:2px solid var(--accent);outline-offset:1px}
svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
small{display:block;font-size:12px;color:var(--sub);overflow-wrap:anywhere}
input:not([type=checkbox]):not([type=color]),textarea,select{display:block;width:100%;min-width:0;background:var(--card);border-radius:10px;padding:8px 11px;font-size:14px}
@supports(-webkit-touch-callout:none){input:not([type=checkbox]):not([type=color]),textarea,select{font-size:16px}}
textarea{resize:vertical;line-height:1.5}
input[type=checkbox]{width:18px;height:18px;flex:none;accent-color:var(--tick,var(--key));cursor:pointer}
.face{width:var(--bottomFormBlockSize,40px);height:var(--bottomFormBlockSize,40px);margin:0 3px;padding:0;border-radius:50%;touch-action:manipulation}
.face img{width:82%;height:82%;border-radius:50%;object-fit:cover;pointer-events:none;box-shadow:0 0 0 2px #fff,0 1px 4px #0004}
#panel,dialog{position:fixed;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:20px;padding:14px;width:min(392px,calc(100vw - 16px));box-shadow:0 16px 48px #0d142640;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
#panel{inset:auto;margin:0;z-index:30000}dialog{max-height:90dvh}dialog::backdrop{background:#10131a66}
#panel.centered{transform:translate(-50%,50%)}
header{display:flex;align-items:center;gap:6px;min-height:36px}
header b{flex:1;min-width:0;font-size:17px;display:flex;align-items:center;gap:7px;overflow:hidden;white-space:nowrap}
header b span{overflow:hidden;text-overflow:ellipsis}#bookMenu:last-child,#bookMenu~.box:last-child{border-bottom:0}header b i{flex:none;display:flex;align-items:center;gap:3px;font-style:normal;font-size:12px;line-height:21px;font-weight:600;padding:0 8px 0 6px;border-radius:11px;background:#ffe7d1;color:#8f4708}:host([data-dark]) header b i{background:#50392a;color:#ffc895}header b i svg{width:13px;height:12px;stroke-width:2.5}
.ic{width:36px;flex:none;border-radius:10px}
.key,.pair .line{background:var(--btn);color:var(--btnink);width:100%;min-height:44px;font-weight:600;margin-top:12px}
.line{background:var(--card);width:100%;min-height:40px;margin-top:8px}
.pair{display:flex;gap:8px;margin-top:10px}.pair>button{white-space:nowrap}.pair>button{padding:0 4px;margin:0!important;min-height:44px;font-weight:600;flex:1}
.quiet{color:var(--sub);font-size:13px;padding:0 6px}.bad,.pair .line.bad{color:var(--bad)}
.lab{display:block;font-weight:600;font-size:13px;margin:14px 0 5px}.lab small{display:inline;font-weight:400;margin-left:5px}
#notice:empty{display:none}
@media(hover:hover){.ic:hover,.quiet:hover:not(:disabled){background:var(--soft)}.line:hover{background:var(--soft)}:is(.key,.pair .line):hover:not(:disabled){background:var(--btn);filter:brightness(.95)}:host([data-dark]) :is(.key,.pair .line):hover:not(:disabled){filter:brightness(1.12)}}

.find{display:flex;gap:6px;margin-top:8px}.find label{flex:1;min-width:0;position:relative}
.find label svg{position:absolute;left:10px;top:10px;color:var(--sub)}.find #search{padding:0 10px 0 34px;height:38px}
.find .ic{background:var(--card);height:38px;width:38px;color:var(--sub)}.find [aria-pressed=true]{color:#c98508}.find [aria-pressed=true] svg{fill:#ffc94d}
.chips{display:flex;gap:6px;margin:9px -14px 0;padding:0 14px 2px;overflow-x:auto;scrollbar-width:none}.chips::-webkit-scrollbar{display:none}
.chips button{flex:none;min-height:32px;padding:0 11px;background:var(--card);border-radius:16px;font-size:13px;max-width:170px}
.chips span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.chips [aria-pressed=true]{background:var(--key);color:var(--keyink);font-weight:600}
.chips .new{position:sticky;right:0;background:var(--bg);box-shadow:inset 0 0 0 1px var(--line),-8px 0 8px var(--bg),16px 0 0 2px var(--bg);color:var(--sub)}.chips .new svg{width:15px;height:15px}
.dot{width:9px;height:9px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 1px #00000024}
.row{display:flex;gap:6px;margin-top:8px;align-items:center}.row input:not([type=color]){flex:1}.row button{flex:none;padding:0 13px;margin:0;width:auto;min-height:40px}
input[type=color]{width:40px;height:40px;flex:none;padding:5px;background:var(--card);border-radius:10px;cursor:pointer}
input[type=color]::-webkit-color-swatch-wrapper{padding:0}input[type=color]::-webkit-color-swatch{border:0;border-radius:6px}
.bar{display:flex;align-items:center;min-height:34px;margin-top:4px}.bar #notice{flex:1;min-width:0}.bar button{min-height:32px;white-space:nowrap}.bar .mark{width:34px}.bar .mark svg{width:17px;height:17px}.bar select{width:auto;font-size:13px;padding:5px 8px}#sources{flex:1}#area textarea{margin-top:8px}#area .bar{margin:4px 0 0}.photo{flex:none;border-radius:50%}.photo span{display:flex;align-items:center;justify-content:center;width:60px;height:60px;border-radius:50%;background:var(--card);color:var(--sub)}.photo svg{width:20px;height:20px}.lab+.tabs{margin-top:0}
.tip{background:var(--card);border-radius:12px;padding:10px 12px;margin-top:9px;font-size:13px;line-height:1.7}.tip button{margin:4px 0 0 auto;min-height:30px;color:var(--accent);font-weight:600;padding:0 6px}

.last{width:100%;justify-content:flex-start;gap:9px;text-align:left;background:var(--card);border-radius:12px;padding:7px 11px;margin:3px 0 7px;font-weight:600}.last img{width:32px;height:32px;border-radius:50%;object-fit:cover;flex:none}.last span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.last small{font-weight:400;overflow:hidden;text-overflow:ellipsis}.last em{font-style:normal;font-size:13px;color:var(--accent);flex:none}

#scroll{height:min(360px,46dvh);overflow:auto;overscroll-behavior:contain;contain:strict;scrollbar-width:thin;margin:0 -6px}
#space{position:relative}
.card{position:absolute;left:0;right:0;display:flex;align-items:center;gap:7px;padding:0 2px 0 0;border-radius:12px;cursor:pointer;contain:layout paint;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.card.on{background:var(--on)}.card.child{padding-left:20px}
.grip{width:24px;height:100%;color:var(--sub);opacity:.6;touch-action:none;cursor:grab;margin-right:-4px}.child .grip,.plain .grip{display:none}.plain .card{padding-left:8px}
.pic{position:relative;flex:none;width:36px;min-height:36px;height:36px;border-radius:50%}.pic img{width:36px;height:36px;border-radius:50%;object-fit:cover;display:block;-webkit-user-drag:none}
.pic svg{position:absolute;right:-4px;bottom:-3px;width:16px;height:16px;padding:2px;border-radius:50%;background:var(--key);color:var(--keyink);stroke-width:3.4;display:none}.on .pic svg{display:block}
.who{flex:1;min-width:0}.top,.tags{display:flex;align-items:center;gap:5px;min-width:0}
.use{display:block;min-height:0;flex:0 1 auto;min-width:2.2em;text-align:left;font-weight:650;line-height:22px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border-radius:4px}
.about{flex:1 1 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;line-height:22px}
.tall .top{flex-wrap:wrap;row-gap:0}.tall .about{flex:0 0 100%;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1;white-space:normal;line-height:17px;margin-bottom:2px}
.orig{flex:none;font-size:11px;line-height:17px;font-weight:600;background:var(--key);color:var(--keyink);padding:0 5px;border-radius:5px}
.fav{flex:none;color:#c98508;display:flex}.fav svg{width:13px;height:13px;fill:#ffc94d}
.tag{font:600 11px/18px system-ui,sans-serif;padding:0 6px;border-radius:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:0 1 auto}.tag.count{flex:none}.hero .tag{white-space:normal;overflow-wrap:anywhere}
.bot{background:#dbebff;color:#235b97;flex-shrink:0;max-width:50%}.hero .bot{max-width:100%}.book{background:#ece3ff;color:#6a4094}
:host([data-dark]) .bot{background:#27405f;color:#b9d8ff}:host([data-dark]) .book{background:#43345e;color:#dcc8ff}
.fold svg{transition:transform .15s}.fold[aria-expanded=true] svg{transform:rotate(180deg)}
.card>.act{width:40px;height:100%;flex:none;color:var(--sub);margin-left:-4px}.card>.fold{width:auto;min-width:36px;padding:0 2px;margin-right:-6px}.more{display:flex;align-items:center;gap:1px;height:26px;padding:0 5px 0 8px;border-radius:13px;background:#d8f0df;color:#1f6b41;font-size:13px}.more b:empty{display:none}.more:has(b:empty){padding:0 5px}.more svg{width:15px;height:15px;stroke-width:2.6}:host([data-dark]) .more{background:#264a36;color:#a9e6bf}
.tick{width:22px;height:22px;flex:none;border-radius:50%;border:2px solid var(--sub);margin-right:8px;display:none;color:transparent;align-items:center;justify-content:center}.tick svg{width:13px;height:13px;stroke-width:3.5}
.plain.pickMode .tick{display:flex}.pickMode .on .tick{background:var(--key);border-color:var(--key);color:var(--keyink)}.pickMode :is(.act,.pic svg){display:none}
@media(hover:hover){.card:not(.on):hover{background:var(--soft)}.act:hover,.grip:hover{color:var(--ink);opacity:1}}
.lift{background:var(--card)!important;box-shadow:0 6px 18px #0004;z-index:3;pointer-events:none}.drop{position:absolute;left:8px;right:8px;height:3px;margin-top:-2px;border-radius:2px;background:var(--accent);z-index:2}

.hero{display:flex;gap:12px;align-items:center;margin-top:8px}.hero img{flex:none;width:60px;height:60px;border-radius:50%;object-fit:cover;display:block}
.hero>div{min-width:0;flex:1}.hero .top{min-height:30px}#newText{margin-top:6px}.memo{width:34px;min-height:30px;margin-left:-8px;color:var(--sub)}.orig+.memo{margin-left:-2px}.memo.yes{color:var(--accent)}.memo.yes svg{fill:color-mix(in srgb,currentColor 25%,transparent)}#memoBox{margin-top:10px}.dim{opacity:.5}.hero .tags{margin-top:4px;flex-wrap:wrap}
.quick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:12px}.quick button{background:var(--card);font-size:12px;min-height:54px;overflow:hidden;flex-direction:column;gap:3px;padding:0 3px}.quick span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.quick .yes svg{fill:#ffc94d;color:#c98508}
pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere;margin:0;background:var(--card);border-radius:10px;padding:10px 12px;max-height:30dvh;overflow:auto;line-height:1.6;user-select:text;scrollbar-width:thin}
#translation pre{margin-top:6px;border-left:3px solid var(--accent);border-radius:0 10px 10px 0}
summary{display:flex;align-items:center;gap:7px;list-style:none;font-weight:600;font-size:13px;min-height:40px}summary::-webkit-details-marker{display:none}summary small{margin-left:auto;font-weight:400;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:68%}summary svg{width:16px;height:16px;color:var(--sub)}details[open]>summary svg{transform:rotate(180deg)}
details.box{border-bottom:1px solid var(--line)}.quick+details.box{margin-top:8px}.box[open]{padding-bottom:10px}.box>.line{margin-top:10px}.box label.f{display:grid;grid-template-columns:104px 1fr;align-items:center;font-size:13px;margin-top:6px}
.books{background:var(--card);border-radius:12px;padding:4px;max-height:min(212px,30dvh);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}

.books>small{padding:10px}
.bookFind{margin-bottom:6px!important}
.set{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;border-bottom:1px solid var(--line);cursor:pointer}.set select{width:auto;max-width:58%;font-size:14px;height:38px;padding:0 8px}
.go span{text-align:left;padding:7px 0}.go{text-align:left;width:100%;justify-content:space-between;min-height:52px;border-radius:0;border-bottom:1px solid var(--line)}
.pickList button{width:100%;justify-content:flex-start;gap:9px;min-height:46px;border-bottom:1px solid var(--line);border-radius:0;text-align:left}.pickList span:last-child{flex:1;overflow:hidden;text-overflow:ellipsis}
.gallery{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:12px 0;text-align:center;align-items:start}.gallery img{width:100%;aspect-ratio:1;border-radius:50%;object-fit:cover;display:block}.gallery button{border-radius:50%}.gallery button{position:relative}.gallery.manage img{transition:none}.gallery.manage button::after{content:'';position:absolute;right:0;top:0;width:20px;height:20px;border-radius:50%;background:var(--card);box-shadow:inset 0 0 0 1.5px var(--sub),0 0 0 2px var(--bg)}.gallery.manage .now i{display:none}
.gallery.manage [aria-pressed=true] img{box-shadow:0 0 0 2.5px var(--bad);opacity:.6}.gallery.manage [aria-pressed=true]::after{background:var(--bad) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") center/12px no-repeat;box-shadow:0 0 0 2px var(--bg)}
.wipe .line{color:var(--sub)}.pair .wipeBtn:not(:disabled){background:#b23a43;color:#fff}.gallery .wait img{opacity:.45}
.gallery .now{display:block;border-radius:12px;min-height:0}.now span{display:block;position:relative}.now i{position:absolute;right:-2px;bottom:-2px;display:flex;padding:5px;border-radius:50%;background:var(--key);color:var(--keyink);box-shadow:0 0 0 2px var(--bg)}.now i svg{width:15px;height:15px}.now small{margin-top:4px}
.stage{position:relative;height:min(300px,44dvh);margin-top:10px;border-radius:16px;overflow:hidden;background:#15171b;touch-action:none;cursor:grab;contain:strict;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.stage:active{cursor:grabbing}
.stage img{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;will-change:transform;opacity:0;pointer-events:none}.stage.ready img{opacity:1}
.stage i{position:absolute;inset:0;margin:auto;height:86%;aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 600px #0d0f13a8,inset 0 0 0 2px #fffffff0;pointer-events:none}.stage.tall i{aspect-ratio:2/3;border-radius:12px}
.zoom{display:flex;align-items:center;gap:10px;margin-top:10px;padding:0 6px;color:var(--sub)}#panel .zoom input{flex:1;padding:0;background:none;height:36px;accent-color:var(--accent);touch-action:none}
.backup{display:flex;align-items:center;gap:6px;padding:8px 0;border-bottom:1px solid var(--line)}.backup div{flex:1;min-width:0;overflow-wrap:anywhere}.backup button{flex:none;width:auto;margin:0;padding:0 12px;min-height:36px}

.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:6px}.grid button{background:var(--card);min-height:38px}.grid [aria-pressed=true],.tabs [aria-pressed=true]{background:var(--key);color:var(--keyink);font-weight:600}
.check{display:flex;align-items:center;gap:8px;min-height:38px;font-size:13px;cursor:pointer}.check span{overflow-wrap:anywhere}
#references{background:var(--card);border-radius:12px;padding:2px 11px;margin-top:12px}#references :is(input[type=search],select){background:var(--bg);margin-top:6px}
.entries{max-height:200px;overflow:auto;margin:6px 0;scrollbar-width:thin}.entries>div{border-top:1px solid var(--line)}.entries details{margin:0 0 6px 26px;font-size:12px}.entries details summary{min-height:26px;font-weight:400;color:var(--sub);font-size:12px}.entries pre{background:var(--bg);max-height:140px;font-size:12px}
.tabs{display:flex;gap:5px;margin-top:9px}.tabs button{flex:1;background:var(--card);font-size:13px;min-height:36px;white-space:nowrap;padding:0 4px}
.fieldRow{margin-top:8px}.fieldHead{display:flex;align-items:center;gap:4px;min-height:34px}.fieldHead b{flex:1;font-size:13px;overflow-wrap:anywhere}.fieldHead button{font-size:12px;min-height:32px;padding:0 9px;color:var(--sub)}.fieldHead button[aria-pressed=true]{background:var(--key);color:var(--keyink)}.fieldHead button svg{width:14px;height:14px}
.fieldRow textarea{height:40px;resize:none;overflow:hidden}.fieldRow textarea[readonly]{opacity:.65}
.reviewCard{background:var(--card);border-radius:12px;padding:6px 12px 9px;margin-top:8px}.reviewCard .fieldHead{gap:8px}
.diff{word-break:keep-all;display:block;width:100%;text-align:left;line-height:1.85;min-height:0;border-radius:4px;font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere}.old{color:var(--sub)}.new{color:var(--sub)}
.accepted .old{color:var(--bad);text-decoration:line-through}.accepted .new{color:var(--accent);font-weight:700}.old+.new{margin-left:6px}
.notes{background:var(--card);border-radius:12px;padding:0 12px;margin-top:8px}.notes summary{min-height:36px;font-weight:500;color:var(--sub)}.notes summary svg{margin-left:auto}.notes small{padding:0 0 8px}.notes small:last-child{padding-bottom:10px}
.ko{border-top:1px dashed var(--line);margin-top:7px;padding-top:6px;font-size:13px;line-height:1.7;word-break:keep-all;overflow-wrap:anywhere}
.lineEdit .pair{justify-content:flex-end}.lineEdit textarea{background:var(--bg);margin-top:5px}.lineEdit .pair button{flex:none;padding:0 10px;font-size:13px}
.foot{position:sticky;bottom:-14px;background:var(--bg);padding:2px 0 14px;margin-bottom:-14px}
@media(prefers-reduced-motion:no-preference){summary svg{transition:transform .15s}}
.who>.pnote{display:flex;align-items:center;gap:3px;font-size:11.5px;line-height:17px;color:var(--sub);margin-top:1px;min-width:0}.who>.pnote[hidden]{display:none}.pnote span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.pnote svg{width:11px;height:11px;flex:none;stroke-width:2.4}

.fields{display:flex;flex-direction:column;gap:6px;margin-top:14px}
.field{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:10px;align-items:start;margin:0;border:0;padding:0}
.field>b{font-weight:600;font-size:12.5px;color:var(--sub);line-height:20px;padding:10px 0 8px;text-align:center;white-space:nowrap}
#panel details.field{display:block}
#panel details.field>summary{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:10px;align-items:center;min-height:38px;font-weight:400;color:inherit;font-size:13px;padding:0}
#panel details.field>summary>b{font-weight:600;font-size:12.5px;color:var(--sub);line-height:20px;padding:10px 0 8px;text-align:center;white-space:nowrap}
.fbox{position:relative;min-width:0}
#panel .fbox textarea{margin:0;height:38px;min-height:38px;padding:9px 12px;font-size:13px;line-height:20px;resize:none;overflow:hidden;background:var(--soft);border-radius:10px;transition:background .15s,box-shadow .15s}
#panel .fbox textarea:focus,#panel .fbox textarea.open{background:var(--card);outline:none;box-shadow:inset 0 0 0 1.5px var(--accent),0 2px 10px #1a20301f}
#panel .fbox textarea:hover:not(:focus):not(.open){background:color-mix(in srgb,var(--soft) 80%,var(--sub) 12%)}
#panel .fbox textarea::placeholder{color:var(--sub)}
#panel .desc textarea{padding-right:40px}
#panel .fbox.val{display:flex;align-items:center;gap:6px;height:38px;padding:0 10px 0 12px;background:var(--soft);border-radius:10px;color:var(--sub)}
#panel .fbox.val small{padding-top:2px;line-height:20px;flex:1;min-width:0;margin:0;max-width:none;text-align:left;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#panel .fbox.val svg{width:16px;height:16px;margin:0;flex:none}
#panel details.field[open]>summary .val svg{transform:rotate(180deg)}
#panel details.field>.fmore{margin:8px 0 0 50px}
#panel .fmore>small{display:block;font-size:13px;color:var(--sub);line-height:1.6}
.desc .peek{position:absolute;inset:0 40px 0 0;padding:1px 12px 0;font-size:13px;line-height:38px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
#panel .desc textarea:not(.open){color:transparent;caret-color:transparent}
.desc:has(textarea.open) .peek{display:none}
.fields>#textSave{margin:0 0 0 50px}
.fieldIcon{position:absolute;top:5px;right:6px;width:28px;height:28px;border-radius:8px;color:var(--sub);display:flex;align-items:center;justify-content:center;background:none}
.fieldIcon svg{width:16px;height:16px}
.desc .fbox:has(textarea:placeholder-shown) .fieldIcon{display:none}
#translation.compact small{display:block;font-size:12px;color:var(--sub);margin-top:4px}
#translation.compact small:empty{display:none}
header .nameEdit{display:flex;align-items:center;gap:2px;min-width:0;cursor:text}
#panel header .nameEdit input{height:30px;min-height:0;border:0;outline:none;box-shadow:none;flex:none;display:inline-block;width:auto;max-width:100%;background:none;padding:2px 6px;margin:0;border-radius:8px;font-size:17px;font-weight:700;min-width:2em}
#panel header .nameEdit input:focus{background:var(--card);outline:none;box-shadow:inset 0 0 0 1.5px var(--accent),0 2px 10px #1a20301f}
header .nameEdit svg{width:14px;height:14px;color:var(--sub);flex:none}
#panel details.field>summary .val{transition:background .15s,box-shadow .15s}
#panel details.field[open]>summary .val{background:var(--card);color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--accent),0 2px 10px #1a20301f}
#panel details.field[open]:has(.fmore :focus)>summary .val{box-shadow:0 0 0 1px var(--line)}
#panel .fmore .bookFind{height:38px;margin:0 0 8px!important;padding:0 12px;font-size:13px;background:var(--soft);border-radius:10px}
#panel .fmore .bookFind:focus{background:var(--card);outline:none;box-shadow:inset 0 0 0 1.5px var(--accent),0 2px 10px #1a20301f}
#panel .fmore .books{background:var(--card);border-radius:10px;padding:4px}
#panel .fmore>small+small{margin-top:2px}
#panel .fmore>.line{background:var(--btn);color:var(--btnink);font-weight:600;min-height:38px;border-radius:10px;margin-top:10px}
#panel .fbox textarea:focus,#panel .fbox textarea.open{color:var(--ink)}
.fields>#textSave button{min-height:38px;font-size:13px}
#panel .fmore>.flink{width:auto;min-height:32px;padding:0 2px;margin:2px 0 0;background:none;color:var(--accent);font-size:12.5px;font-weight:600}
#panel .fmore>.flink:hover{background:none;text-decoration:underline}
.hero{margin-top:4px}.hero img{width:52px;height:52px}
.quick{display:flex;gap:0;margin-top:12px;background:var(--card);border-radius:12px;padding:3px}
.quick button{flex:1;min-width:0;min-height:44px;background:none;flex-direction:row;gap:5px;font-size:12.5px;border-radius:9px;padding:0 4px;position:relative}
.quick button svg{width:16px;height:16px;flex:none}
.quick button+button::before{content:'';position:absolute;left:0;top:12px;bottom:12px;border-left:1px solid var(--line)}
@media(hover:hover){.quick button:hover{background:var(--soft)}}
.dActs{margin-top:16px!important}
#panel .dActs .delBtn{flex:none;width:auto;padding:0 16px;background:color-mix(in srgb,var(--bad) 9%,var(--soft));color:var(--bad);font-weight:600;gap:6px;font-size:14px;border-radius:12px}
#panel .dActs .delBtn svg{width:16px;height:16px}
#panel .dActs .primary{flex:1;background:var(--key);color:var(--keyink);border-radius:12px;font-size:14px}
@media(hover:hover){#panel .dActs .delBtn:hover{background:color-mix(in srgb,var(--bad) 16%,var(--soft))}#panel .dActs .primary:hover{filter:brightness(1.12)}}
#panel .hero #bookTags{display:contents}
#panel .hero .tag{display:inline-flex;align-items:center;gap:3px}
#panel .hero .tag svg{width:11px;height:11px;flex:none;stroke-width:2.4}
#panel .fmore>small:first-child{margin-bottom:6px;line-height:1.5}
.mates{display:flex;flex-direction:column;background:var(--card);border-radius:10px;padding:3px;margin-bottom:6px}
.mates button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:4px 8px;border-radius:8px;text-align:left;justify-content:flex-start}
.mates img{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none}
.mates span{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.3}
.mates b{font-size:13px}.mates span small{font-size:12px;color:var(--sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mates svg{width:16px;height:16px;color:var(--sub);flex:none}
@media(hover:hover){.mates button:hover{background:var(--soft)}}
/* versions: a quiet round chevron; opened versions sit together in one soft box */
#panel .card>.fold{width:auto;min-width:32px;padding:0;margin-right:-6px}
#panel .card>.fold .more{min-width:26px;height:26px;padding:0 4px 0 3px;gap:3px;justify-content:center;border-radius:13px;background:var(--soft);color:var(--sub)}
#panel .card>.fold[aria-expanded=true] .more{padding:0;width:26px}
#panel .fold .mini{display:flex;align-items:center}#panel .fold .mini:empty{display:none}
#panel .fold .mini>*{width:20px;height:20px;border-radius:50%;box-shadow:0 0 0 2px var(--soft);flex:none}
#panel .fold .mini img{object-fit:cover;display:block}
#panel .fold .mini>*+*{margin-left:-6px}
#panel .fold .mini i{display:flex;align-items:center;justify-content:center;font:700 9.5px/1 system-ui,sans-serif;font-style:normal;background:var(--key);color:var(--keyink);letter-spacing:-.2px}
#panel .card>.fold .more b{display:none}
#panel .card>.fold .more svg{width:16px;height:16px;stroke-width:2.4}
#panel .card.grp{background:color-mix(in srgb,var(--soft) 70%,transparent);border-radius:0}
#panel .card.grpTop{border-radius:12px 12px 0 0}#panel .card.grpEnd{border-radius:0 0 12px 12px}
#panel .card.grp.on{background:var(--on)}
#panel .card.child{padding-left:34px}
#panel .card.child .pic,#panel .card.child .pic img{width:32px;height:32px;min-height:32px}
header b:has(>.aichip)>span{flex:none}
header b>.aichip{flex:0 1 auto;min-width:0;display:inline-flex;align-items:center;gap:3px;height:22px;padding:0 8px 0 6px;margin-left:2px;border-radius:11px;background:var(--soft);color:var(--sub);font-size:11.5px;font-weight:500;min-height:0}
header b>.aichip svg{width:12px;height:12px;flex:none}
header b>.aichip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* folder chip menu and folder settings */
.chips span{min-width:0}
.chips .fmenu{flex:none;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;margin:0 -5px 0 1px;border-radius:10px;font-style:normal;color:var(--fc,currentColor);background:color-mix(in srgb,var(--fc,currentColor) 22%,transparent)}
.chips .fmenu svg{width:15px;height:15px;stroke-width:3}
#panel .field .fbox>input:not([type=hidden]):not([type=radio]){height:38px;padding:0 12px;font-size:13px;background:var(--soft);border-radius:10px}
#panel .field .fbox>input:not([type=hidden]):not([type=radio]):focus{background:var(--card);outline:none;box-shadow:inset 0 0 0 1.5px var(--accent),0 2px 10px #1a20301f}
.swatches{display:grid;grid-template-columns:repeat(8,26px);justify-content:space-between;gap:10px 4px;padding:4px 2px;align-items:center}
.swatches label{position:relative;width:26px;height:26px;cursor:pointer}
.swatches input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;padding:0;border:0;cursor:pointer}
.swatches span{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px #0000001a;pointer-events:none}
.swatches .pick span{background:conic-gradient(#f4a3a8,#f9d08f,#cfe49f,#9ddad3,#aec0ee,#d6b4ea,#f4a3a8);color:#3d4555}
.swatches .pick span svg{width:14px;height:14px}
.swatches .pick.on span{background:var(--c);box-shadow:0 0 0 2px var(--bg),0 0 0 4px color-mix(in srgb,var(--c) 65%,#2a3346)}
.swatches input:checked+span{box-shadow:0 0 0 2px var(--bg),0 0 0 4px color-mix(in srgb,var(--c) 65%,#2a3346)}
.swatches input:focus-visible+span{outline:2px solid var(--accent);outline-offset:4px}
#panel .fnote{margin:10px 0 0 50px;font-size:12.5px;color:var(--sub);line-height:1.5}
@supports(-webkit-touch-callout:none){#panel .fbox textarea{font-size:16px}}
@media(hover:hover){.fieldIcon:hover{background:var(--soft)}}
/* linked lorebooks */
.linkHead{display:flex;align-items:center;min-height:32px;gap:8px}.linkHead small{flex:1;min-width:0}
:is(.linkHead,.bookNote) button{flex:none;min-height:32px;padding:0 6px;font-size:12.5px;font-weight:600;color:var(--accent)}
.links{background:var(--card);border-radius:10px;padding:2px 4px}
.links>*{display:flex;align-items:center;gap:2px;min-height:46px;padding:3px 0 3px 8px}.links>*+*{border-top:1px solid var(--line)}
.links>label{gap:10px;cursor:pointer}
.bookName{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:1px;font-size:13px;line-height:1.35;overflow-wrap:anywhere}
.bookName>span{max-width:100%}.bookName em{font:600 11px/18px system-ui,sans-serif;background:var(--key);color:var(--keyink);border-radius:5px;padding:0 6px}
.bookName .main{min-height:24px;font-size:12px;color:var(--accent)}.bookName .bad{color:var(--bad)}
.links .ic{color:var(--sub);min-height:40px}.links .ic svg{width:16px;height:16px}
.linked .pair{margin-top:8px}.linked .pair button{min-height:40px;font-size:13px}
.addBook{width:100%;min-height:38px;margin-top:6px;border:1px dashed color-mix(in srgb,var(--sub) 45%,transparent);color:var(--sub);font-size:13px;font-weight:600}.addBook svg{width:15px;height:15px}
.linked:not(:empty)~.adder{margin-top:6px}
#panel .books .addRow{width:100%;justify-content:flex-start;gap:8px;min-height:40px;padding:4px 8px;font-size:13px;color:var(--ink);text-align:left}
.addRow svg{width:15px;height:15px;color:var(--accent)}.addRow span{flex:1;min-width:0;overflow-wrap:anywhere;line-height:1.35}.addRow small{flex:none}
.bookNote{display:flex;align-items:center;gap:6px;margin-top:6px}.bookNote:empty{display:none}.bookNote small{flex:1;min-width:0}.bookNote svg{width:14px;height:14px}
@media(hover:hover){.links .ic:hover{color:var(--ink)}.addRow:hover,.addBook:hover{background:var(--soft)}}
.links .sw{flex:none;width:40px;min-height:40px;margin-left:-6px}.sw i{position:relative;width:30px;height:18px;border-radius:9px;background:color-mix(in srgb,var(--sub) 45%,transparent);transition:background .15s}
.sw i::after{content:'';position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:transform .15s}.sw[aria-checked=true] i{background:var(--accent)}.sw[aria-checked=true] i::after{transform:translateX(12px)}
:host([data-dark]) .sw[aria-checked=true] i{background:#5f8fd0}.links .off .bookName>span{opacity:.5}
.links>div>.main{flex:none;min-height:36px;padding:0 6px;font-size:12px;font-weight:600;color:var(--accent)}.linked .none{padding:10px 0}
`;
