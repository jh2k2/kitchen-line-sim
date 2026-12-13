(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,61301,a=>{"use strict";let b,c;var d=a.i(43476),e=a.i(43257),f=a.i(48455),g=a.i(98903),h=a.i(71645),i=a.i(90072),j=a.i(28817),k=a.i(1061),l=a.i(51158),m=a.i(57690),n=a.i(78739),o=a.i(18834),p=a.i(63792);let q={ghost:!0};function r({text:a,w:b,h:c,p:e,r:f,ink:g="#1c2526",paper:j="#fbfaf4"}){let k=(0,h.useMemo)(()=>{let d=document.createElement("canvas");d.width=512,d.height=Math.max(16,Math.round(512*c/b));let e=d.getContext("2d");e.fillStyle=j,e.fillRect(0,0,d.width,d.height),e.fillStyle=g;let f=Math.round(.62*d.height);e.font=`600 ${f}px ui-sans-serif, system-ui, sans-serif`;let h=e.measureText(a).width;h>d.width-24&&(f=Math.floor(f*(d.width-24)/h),e.font=`600 ${f}px ui-sans-serif, system-ui, sans-serif`),e.textAlign="center",e.textBaseline="middle",e.fillText(a,d.width/2,d.height/2+1);let k=new i.Nk(d);return k.colorSpace=i.nj,k.anisotropy=8,new i.aV({map:k,roughness:.9})},[a,b,c,g,j]);return(0,d.jsx)("mesh",{position:e,rotation:f,material:k,userData:q,children:(0,d.jsx)("planeGeometry",{args:[b,c]})})}let s=(a,b=.75)=>new i.aV({color:a,roughness:b}),t={stock:new i.aV({color:"#b0813a",roughness:.15,metalness:.05}),marinara:s("#a3301f",.45),greens:s("#5d9a3b",.85),parsley:s("#2f6b2a",.85),pasta:s("#e6d394",.7),cream:s("#f5f2e8",.3),shrimp:s("#e89b80",.55),steak:s("#8a2d29",.6),chicken:s("#e7b7a1",.6)},u=new i.aV({color:"#eef1ee",roughness:.35,transparent:!0,opacity:.42,depthWrite:!1}),v=new i.aV({color:"#f4f5f1",roughness:.4,transparent:!0,opacity:.85}),w=s("#3f7fd0",.3),x=s("#f2f2ee",.5),y=new i.aV({color:"#d99a8a",roughness:.15,transparent:!0,opacity:.55}),z=s("#f0c1b0",.6),A=s("#c9c7bd",1),B=s("#4f9a62",.72),C=s("#e2bd3b",.72),D=new i.p$({color:"#ffffff",transparent:!0,opacity:.16,depthWrite:!1}),E=a=>t[a.startsWith("chicken")?"chicken":a]??j.E.foodPale;function F({y:a,spread:b=.1}){let c=(0,h.useRef)([]);return(0,g.f)(({clock:d})=>{let e=d.elapsedTime;c.current.forEach((c,d)=>{if(!c)return;let f=(.35*e+d/4)%1;c.position.set(Math.sin(2.1*d+.6*e)*b*.6,a+.35*f,Math.cos(1.7*d+.5*e)*b*.6),c.scale.setScalar(.4+1.1*f),c.visible=f<.92})}),(0,d.jsx)("group",{children:[0,1,2,3].map(a=>(0,d.jsx)("mesh",{ref:b=>{c.current[a]=b},material:D,userData:{ghost:!0},children:(0,d.jsx)("sphereGeometry",{args:[.05,8,6]})},a))})}function G({id:a,name:b}){let c=b.toUpperCase();return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[.2,.12,.18],p:[0,.065,0],m:E(a),shadow:!1}),(0,d.jsx)(j.j,{s:[.22,.17,.2],p:[0,.085,0],m:u}),(0,d.jsx)(j.j,{s:[.23,.014,.21],p:[0,.177,0],m:v}),(0,d.jsx)(r,{text:c.length>18?c.slice(0,18):c,w:.16,h:.045,p:[0,.12,.1015]})]})}function H({id:a,open:b,decision:c}){return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[.38,.26,.3],p:[0,.13,0],m:j.E.cardboard}),(0,d.jsx)(r,{text:"chicken0"===a?"CHICKEN · RECEIVED TUE":`CHICKEN \xb7 CASE ${a.slice(7)} OF 4`,w:.3,h:.05,p:[0,.17,.1505],ink:"#1c2526",paper:"#efe6cf"}),b&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(j.j,{s:[.34,.02,.26],p:[0,.245,0],m:E("chicken"),shadow:!1}),(0,d.jsx)(j.j,{s:[.38,.006,.16],p:[0,.29,-.2],r:[-1.1,0,0],m:j.E.cardboard})]}),c&&(0,d.jsx)(r,{text:"reject"===c?"REJECT":"ACCEPT",w:.12,h:.05,p:[.1,.08,.1505],ink:"#ffffff",paper:"reject"===c?"#b3261e":"#2e7d4f"})]})}function I({wand:a,steaming:b}){return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.T,{d:.36,h:.36,p:[0,.18,0],m:j.E.steel,seg:28}),(0,d.jsx)(j.T,{d:.345,h:.01,p:[0,.33,0],m:t.stock,seg:28}),[-1,1].map(a=>(0,d.jsx)(j.j,{s:[.05,.025,.06],p:[.2*a,.31,0],m:j.E.steelDark},a)),a&&(0,d.jsxs)("group",{position:[.05,.3,.04],rotation:[.12,0,-.1],children:[(0,d.jsx)(j.T,{d:.07,h:.42,p:[0,.06,0],m:w,seg:14}),(0,d.jsx)(j.T,{d:.075,h:.05,p:[0,.29,0],m:x,seg:14})]}),b&&(0,d.jsx)(F,{y:.36,spread:.14})]})}function J({steaming:a}){return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[.36,.012,.27],p:[0,.006,0],m:j.E.steelBrushed}),[-1,1].flatMap(a=>[-1,1].map(b=>(0,d.jsxs)("group",{position:[.088*a,.012,.066*b],children:[(0,d.jsx)(j.j,{s:[.165,.05,.12],p:[0,.025,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.15,.006,.105],p:[0,.048,0],m:t.stock,shadow:!1})]},`${a}${b}`))),a&&(0,d.jsx)(F,{y:.08,spread:.12})]})}function K({id:a,steaming:b,hanging:c}){return(0,d.jsxs)("group",{position:[0,c?-.13:0,0],children:[(0,d.jsx)(j.j,{s:[.17,.15,.3],p:[0,.075,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.19,.012,.32],p:[0,.151,0],m:j.E.steelBrushed}),(0,d.jsx)(j.j,{s:[.158,.008,.285],p:[0,.142,0],m:E(a),shadow:!1}),(0,d.jsx)(j.T,{d:.05,h:.012,p:[.03,.15,.06],m:j.E.steelDark,seg:12}),(0,d.jsx)(j.j,{s:[.016,.012,.24],p:[.03,.2,-.05],r:[-.45,0,0],m:j.E.steelDark}),b&&(0,d.jsx)(F,{y:.16,spread:.08})]})}function L(){return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[.17,.1,.16],p:[0,.05,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.155,.012,.145],p:[0,.096,0],m:t.parsley,shadow:!1})]})}function M({food:a}){let b=a.container;return"parsley"===a.id&&"pass"===a.place?(0,d.jsx)(L,{}):"pot"===b?(0,d.jsx)(I,{wand:a.wand,steaming:a.steaming}):"pans"===b?(0,d.jsx)(J,{steaming:a.steaming}):"insert"===b?(0,d.jsx)(K,{id:a.id,steaming:a.steaming,hanging:"hotwell"===a.place}):"case"===b?(0,d.jsx)(H,{id:a.id,open:"chicken0"===a.id,decision:a.decision}):(0,d.jsx)(G,{id:a.id,name:a.name})}function N({food:a}){let b,c=(0,n.r)(a.place,a.slot),e="truck"===a.place?[c[0],c[1]-.13,c[2]]:c;return(0,d.jsx)(p.d,{id:`food.${a.id}`,position:e,rotation:[0,(b=a.place).startsWith("walkin.")&&"walkin.floor"!==b||"truck"===b?Math.PI/2:0,0],reach:2.4,children:(0,d.jsx)(M,{food:a})})}function O(){let a=(0,o.f)(a=>a.snapshot?.foods);return a?(0,d.jsx)("group",{children:a.map(a=>(0,d.jsx)(N,{food:a},a.id))}):null}function P({id:a,children:b,y:c=.91,turn:e=0}){let f=n.a[a];return(0,d.jsx)("group",{position:[f.x,c,f.z],rotation:[0,e,0],children:b})}function Q({material:a,soiled:b}){return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[.5,.02,.34],p:[0,.01,0],m:a}),b&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(j.j,{s:[.36,.002,.22],p:[-.02,.021,.01],m:y,shadow:!1}),[[-.12,.04,.3],[.02,-.05,-.4],[.1,.06,.9],[-.05,.08,1.4]].map(([a,b,c],e)=>(0,d.jsx)(j.j,{s:[.045,.014,.03],p:[a,.028,b],r:[0,c,0],m:z},e))]})]})}function R(){return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[.2,.003,.035],p:[.05,.004,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.11,.018,.024],p:[-.1,.01,0],m:j.E.black})]})}function S(){return(0,d.jsxs)("group",{children:[[-1,1].map(a=>(0,d.jsx)(j.j,{s:[.24,.006,.014],p:[0,.006,.012*a],r:[0,.04*a,0],m:j.E.steel},a)),(0,d.jsx)(j.j,{s:[.05,.016,.034],p:[-.11,.01,0],m:j.E.black})]})}function T({used:a}){return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.T,{d:.28,d2:.24,h:.05,p:[0,.025,0],m:j.E.steelDark,seg:24}),(0,d.jsx)(j.j,{s:[.022,.016,.26],p:[0,.045,.25],r:[-.12,0,0],m:j.E.steelDark}),a&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(j.T,{d:.2,h:.006,p:[0,.012,0],m:t.cream,seg:18}),[0,1,2].map(a=>(0,d.jsx)(j.j,{s:[.04,.016,.02],p:[.05*Math.cos(2.2*a),.02,.05*Math.sin(2.2*a)],r:[0,a,0],m:t.shrimp,shadow:!1},a))]})]})}function U(){return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[.22,.03,.14],p:[0,.015,0],m:A}),(0,d.jsx)(j.j,{s:[.2,.005,.12],p:[.01,.032,.005],r:[0,.08,0],m:A,shadow:!1})]})}function V(){let a=(0,o.f)(a=>(a.snapshot?.surfaces??[]).map(a=>`${a.id}:${+!!a.soiled}${+!!a.away}`).join(",")),b=(0,o.f)(a=>!!a.snapshot?.panUsed),c=(0,h.useMemo)(()=>{let b={};for(let c of a.split(",")){if(!c)continue;let[a,d]=c.split(":");b[a]={soiled:"1"===d[0],away:"1"===d[1]}}return b},[a]);if(!a)return null;let e=a=>!!c[a]?.away,f=(n.j.z0+n.j.z1)/2;return(0,d.jsxs)("group",{children:[(0,d.jsx)(P,{id:"board1",children:(0,d.jsx)(p.d,{id:"board1",reach:2.3,children:(0,d.jsx)(Q,{material:B,soiled:!!c.board1?.soiled})})}),!e("board2")&&(0,d.jsxs)(P,{id:"board2",children:[(0,d.jsx)(p.d,{id:"board2",reach:2.3,children:(0,d.jsx)(Q,{material:C,soiled:!!c.board2?.soiled})}),(0,d.jsx)("group",{position:[.05,.02,.1],rotation:[0,.3,0],children:(0,d.jsx)(p.d,{id:"knife",reach:2.3,children:(0,d.jsx)(R,{})})})]}),(0,d.jsx)(P,{id:"towel",children:(0,d.jsx)(p.d,{id:"towel",reach:2.3,children:(0,d.jsx)(U,{})})}),!e("tongs")&&(0,d.jsx)(P,{id:"tongs",y:.92,turn:.4,children:(0,d.jsx)(p.d,{id:"tongs",reach:2.4,children:(0,d.jsx)(S,{})})}),!e("pan")&&(0,d.jsx)("group",{position:[n.o.range+.22,.93,n.d-.12],children:(0,d.jsx)(p.d,{id:"pan",reach:2.5,children:(0,d.jsx)(T,{used:b})})}),(0,d.jsxs)("group",{position:[-1.95,.92,f-.05],children:[e("board2")&&(0,d.jsxs)("group",{rotation:[0,.2,0],children:[(0,d.jsx)(Q,{material:C,soiled:!!c.board2?.soiled}),(0,d.jsx)("group",{position:[0,.02,.05],children:(0,d.jsx)(R,{})})]}),e("pan")&&(0,d.jsx)("group",{position:[.1,.03,-.12],children:(0,d.jsx)(T,{used:b})}),e("tongs")&&(0,d.jsx)("group",{position:[-.1,.03,.15],children:(0,d.jsx)(S,{})})]})]})}let W={chicken:s("#a8642c",.6),special:t.pasta,salad:t.greens,marinara:t.pasta};function X(){let a=(0,o.f)(a=>(a.snapshot?.tickets??[]).filter(a=>"open"===a.state).slice(0,3).map(a=>`${a.n}:${a.dish}`).join("|")),b=(0,o.f)(a=>!!a.snapshot?.garnishOut),c=a?a.split("|"):[];if(!c.length&&!b)return null;let e=n.a.garnish;return(0,d.jsxs)("group",{position:[e.x,.92,e.z],children:[(0,d.jsxs)(p.d,{id:"garnish",reach:2.4,children:[c.map((a,b)=>{let c=a.split(":")[1]??"",e=/chicken/i.test(c)?"chicken":/salad/i.test(c)?"salad":/marinara/i.test(c)?"marinara":"special";return(0,d.jsxs)("group",{position:[.3+.3*b,0,.02],children:[(0,d.jsx)(j.T,{d:.27,h:.016,p:[0,.008,0],m:j.E.ceramic,seg:28}),(0,d.jsx)(j.T,{d:.15,d2:.17,h:.035,p:[0,.03,0],m:W[e],seg:16}),"marinara"===e&&(0,d.jsx)(j.T,{d:.1,h:.012,p:[0,.052,0],m:t.marinara,seg:14}),"special"===e&&(0,d.jsx)(j.j,{s:[.05,.02,.03],p:[.02,.055,0],m:t.shrimp,shadow:!1})]},a)}),(0,d.jsx)(p.a,{id:"garnish",s:[.9,.12,.34],p:[.55,.05,.02],reach:2.4})]}),(0,d.jsx)(j.T,{d:.27,h:.05,p:[-.25,.025,.04],m:p.Z.white,seg:24})]})}var Y=a.i(62797);let Z=new i.Ox({color:"#cfe3ea",roughness:.05,transparent:!0,opacity:.16}),$=new i.aV({color:"#aab1b5",metalness:.7,roughness:.45}),_=new i.aV({color:"#b3261e",roughness:.45}),aa=new i.aV({color:"#2f6fb0",roughness:.6}),ab=new i.aV({color:"#efe9d6",roughness:.9}),ac=new i.aV({color:"#a9825a",roughness:.95}),ad={ghost:!0},ae=["must wash hands","before returning to work"],af=["Tell the person in charge","before you start if you have:","","· vomiting or diarrhea","· jaundice","· sore throat with fever","","The person in charge decides."],ag=["Time      Item       °F    By","__________________________","__________________________","__________________________","__________________________","__________________________"],ah=["READY-TO-EAT","SEAFOOD","WHOLE BEEF · PORK","RAW POULTRY"],ai=["GREEN  produce, ready-to-eat","YELLOW  raw poultry","WHITE  bread, dairy","","House rule. Wash, rinse, sanitize","between tasks."];function aj(){return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[.9,.08,.66],p:[0,.04,-.08],m:j.E.steelDark}),(0,d.jsx)(j.j,{s:[.9,.76,.72],p:[0,.46,-.06],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.8,.44,.016],p:[0,.4,.305],m:j.E.steelBrushed}),(0,d.jsx)(j.j,{s:[.9,.1,.03],p:[0,.76,.31],m:j.E.steelDark}),(0,d.jsx)(j.T,{d:.05,h:.03,p:[-.2,.76,.335],r:[Math.PI/2,0,0],m:j.E.black,seg:14}),(0,d.jsx)(j.T,{d:.05,h:.03,p:[.2,.76,.335],r:[Math.PI/2,0,0],m:j.E.black,seg:14}),(0,d.jsx)("mesh",{position:[0,.76,.33],material:j.E.ledRed,children:(0,d.jsx)("sphereGeometry",{args:[.012,10,8]})}),(0,d.jsx)(j.j,{s:[.9,.05,.1],p:[0,.875,.25],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.9,.05,.1],p:[0,.875,-.37],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.06,.05,.72],p:[-.42,.875,-.06],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.06,.05,.72],p:[.42,.875,-.06],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.06,.05,.72],p:[0,.875,-.06],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.78,.01,.52],p:[0,.84,-.06],m:j.E.water,shadow:!1}),(0,d.jsx)("group",{position:[.2,.86,-.04],scale:[2,1,2.2],children:(0,d.jsx)(Y.m,{level:.8,food:ab})}),(0,d.jsx)(j.j,{s:[.9,.34,.03],p:[0,1.07,-.435],m:j.E.steel})]})}function ak(){let a=n.N.x1-n.N.x0,b=(n.N.x0+n.N.x1)/2,c=(n.N.z0+n.N.z1)/2,e=n.N.z1-n.N.z0;return(0,d.jsxs)("group",{position:[b,0,c],children:[(0,d.jsxs)(p.d,{id:"place.reachin",reach:2.6,children:[(0,d.jsx)(j.j,{s:[a,.08,e-.06],p:[0,.04,-.03],m:j.E.steelDark}),(0,d.jsx)(j.j,{s:[a,.78,.03],p:[0,.49,-e/2+.015],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.03,.78,e],p:[-a/2+.015,.49,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.03,.78,e],p:[a/2-.015,.49,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.03,.78,e],p:[0,.49,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[a,.03,e],p:[0,.115,0],m:j.E.steelBrushed}),(0,d.jsx)(j.j,{s:[a-.04,.012,e-.1],p:[0,.44,-.02],m:$}),(0,d.jsx)(j.j,{s:[a,.04,e+.04],p:[0,.9,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[a,.12,.02],p:[0,.98,-e/2+.01],m:j.E.steel}),[-1,1].map(b=>(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[a/2-.04,.03,.02],p:[b*a/4,.86,e/2],m:j.E.steelBrushed}),(0,d.jsx)(j.j,{s:[a/2-.04,.03,.02],p:[b*a/4,.14,e/2],m:j.E.steelBrushed}),(0,d.jsx)(j.j,{s:[.02,.4,.03],p:[.07*b,.5,e/2+.02],m:j.E.steelDark})]},b)),(0,d.jsx)(j.T,{d:.07,h:.015,p:[0,.82,e/2+.012],r:[Math.PI/2,0,0],m:p.Z.white,seg:18}),(0,d.jsx)(j.j,{s:[a-.1,.01,.02],p:[0,.85,.2],m:j.E.panelLight,shadow:!1})]}),[-1,1].map(b=>(0,d.jsx)("mesh",{position:[b*a/4,.5,e/2],material:Z,userData:ad,children:(0,d.jsx)("boxGeometry",{args:[a/2-.05,.7,.012]})},b)),(0,d.jsx)(j.j,{s:[.5,.022,.34],p:[-.5,.931,.1],m:j.E.board}),[.25,.37,.49].map((a,b)=>(0,d.jsx)(j.T,{d:.07,h:.2,p:[a,1.02,-.18],m:1===b?j.E.foodYellow:2===b?j.E.foodRed:j.E.tub,seg:12},a))]})}function al(){let a=(0,o.f)(a=>{let b=a.snapshot?.foods??[],c=a=>b.some(b=>b.id===a&&"range"===b.place&&b.heat);return`${+!!c("stock")}${+!!c("marinara")}${+!!a.snapshot?.panUsed}`}),b=(0,h.useMemo)(()=>["1"===a[0],"1"===a[1],"1"===a[0],"1"===a[2],!1,!1],[a]),c=(0,h.useMemo)(()=>[!1,!1],[]);return(0,d.jsxs)("group",{children:[(0,d.jsxs)("group",{position:[n.o.handsink,0,n.d],children:[(0,d.jsx)(p.d,{id:"handsink",reach:2.5,children:(0,d.jsx)(Y.A,{})}),(0,d.jsx)(p.j,{lines:ae,title:"EMPLOYEES",w:.34,h:.2,p:[0,1.86,-.42],size:40,ink:"#b3261e"})]}),(0,d.jsx)("group",{position:[n.o.fryer,0,n.d],children:(0,d.jsx)(Y.F,{tanks:2,lowered:c,hot:!0})}),(0,d.jsx)("group",{position:[n.o.griddle,0,n.d],children:(0,d.jsx)(Y.t,{})}),(0,d.jsx)("group",{position:[n.o.range,0,n.d],children:(0,d.jsx)(p.d,{id:"place.range",reach:2.5,children:(0,d.jsx)(Y.h,{lit:b})})}),(0,d.jsx)("group",{position:[n.o.hotwell,0,n.d],children:(0,d.jsx)(p.d,{id:"place.hotwell",reach:2.5,children:(0,d.jsx)(aj,{})})}),(0,d.jsx)(ak,{}),(0,d.jsx)("group",{position:[(n.o.fryer+n.o.hotwell)/2,0,n.d],children:(0,d.jsx)(Y.I,{cells:4,height:n.U})})]})}function am({r:a,children:b}){let c=a.x1-a.x0,e=a.z1-a.z0;return(0,d.jsxs)("group",{position:[(a.x0+a.x1)/2,0,(a.z0+a.z1)/2],children:[[-1,1].flatMap(a=>[-1,1].map(b=>(0,d.jsx)(j.j,{s:[.04,.87,.04],p:[a*(c/2-.05),.435,b*(e/2-.05)],m:j.E.steelDark},`${a}${b}`))),(0,d.jsx)(j.j,{s:[c-.08,.02,e-.1],p:[0,.24,0],m:j.E.steelBrushed}),b]})}function an(){return(0,d.jsxs)("group",{children:[(0,d.jsxs)(am,{r:n.y,children:[(0,d.jsx)(p.d,{id:"place.prepA",reach:2.5,children:(0,d.jsx)(j.j,{s:[n.y.x1-n.y.x0,.04,n.y.z1-n.y.z0],p:[0,.89,0],m:j.E.steel})}),(0,d.jsx)(j.j,{s:[.4,.22,.4],p:[-.5,.36,0],m:j.E.tub}),(0,d.jsx)(j.j,{s:[.41,.02,.41],p:[-.5,.48,0],m:j.E.foodYellow,shadow:!1}),(0,d.jsx)(j.j,{s:[.4,.26,.4],p:[.2,.38,0],m:j.E.tub}),(0,d.jsx)(j.j,{s:[.41,.02,.41],p:[.2,.52,0],m:j.E.foodRed,shadow:!1}),(0,d.jsx)(j.j,{s:[.12,.2,.16],p:[.75,1.01,-.22],r:[.25,0,0],m:j.E.wood}),[-.03,.01,.05].map(a=>(0,d.jsx)(j.j,{s:[.022,.09,.016],p:[.75+a,1.14,-.19],r:[.25,0,0],m:j.E.black,shadow:!1},a)),(0,d.jsx)(p.j,{lines:ai,title:"BOARDS",w:.3,h:.22,p:[.3,1.03,-.34],r:[-.25,0,0],size:24}),(0,d.jsx)(j.j,{s:[.32,.24,.012],p:[.3,1.03,-.348],r:[-.25,0,0],m:j.E.steelDark}),(0,d.jsxs)(p.d,{id:"sanitizer",reach:2.5,children:[(0,d.jsx)(j.T,{d:.26,d2:.3,h:.24,p:[-.68,1.03,.05],m:_,seg:20}),(0,d.jsx)(j.T,{d:.27,h:.01,p:[-.68,1.13,.05],m:j.E.water,seg:20}),(0,d.jsx)(j.T,{d:.05,h:.09,p:[-.47,.955,.2],m:p.Z.white,seg:12})]})]}),(0,d.jsxs)(am,{r:n.E,children:[(0,d.jsx)(p.d,{id:"place.prepB",reach:2.5,children:(0,d.jsx)(j.j,{s:[n.E.x1-n.E.x0,.04,n.E.z1-n.E.z0],p:[0,.89,0],m:j.E.steel})}),(0,d.jsx)(j.j,{s:[.5,.3,.5],p:[.3,.4,0],m:j.E.rubber}),(0,d.jsx)(j.j,{s:[.4,.02,.3],p:[.55,.92,-.2],m:j.E.board})]})]})}function ao(){let a=n._.x1-n._.x0,b=n._.z1-n._.z0,c=(0,o.f)(a=>(a.snapshot?.tickets??[]).filter(a=>"open"===a.state).map(a=>`${a.n}${a.note?"!":""}`).join(",")),e=c?c.split(","):[];return(0,d.jsxs)("group",{position:[(n._.x0+n._.x1)/2,0,(n._.z0+n._.z1)/2],children:[(0,d.jsxs)(p.d,{id:"place.pass",reach:2.6,children:[(0,d.jsx)(j.j,{s:[a-.1,.08,b-.14],p:[0,.04,0],m:j.E.steelDark}),(0,d.jsx)(j.j,{s:[a-.06,.78,b-.1],p:[0,.48,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[a,.04,b],p:[0,.9,0],m:j.E.steel})]}),[-a/2+.08,-a/6,a/6,a/2-.08].map(a=>(0,d.jsx)(j.T,{d:.035,h:.5,p:[a,1.17,-b/2+.1],m:j.E.steelDark,seg:10},a)),(0,d.jsx)(j.j,{s:[a,.03,.3],p:[0,1.43,-b/2+.15],m:j.E.steel}),(0,d.jsx)(j.j,{s:[a-.3,.012,.1],p:[0,1.408,-b/2+.15],m:j.E.glowWarm,shadow:!1}),(0,d.jsxs)(p.d,{id:"tickets",reach:3.2,children:[(0,d.jsx)(j.j,{s:[a-.4,.035,.03],p:[0,1.33,-b/2+.32],m:j.E.steelBrushed}),(0,d.jsx)(p.a,{id:"tickets",s:[a-.4,.28,.05],p:[0,1.2,-b/2+.32],reach:3.2}),e.map((a,c)=>(0,d.jsxs)("group",{position:[-.9+.26*c,1.22,-b/2+.335],rotation:[.05,0,(c%2?1:-1)*.03],children:[(0,d.jsx)(j.j,{s:[.09,.19,.002],p:[0,0,0],m:j.E.paper,shadow:!1}),a.endsWith("!")&&(0,d.jsx)(j.j,{s:[.09,.03,.003],p:[0,-.05,0],m:_,shadow:!1})]},a))]}),[0,1,2,3,4,5].map(b=>(0,d.jsx)(j.T,{d:.26,h:.014,p:[a/2-.3,.93+.016*b,.05],m:j.E.ceramic,seg:24},b))]})}function ap(){let a=(n.j.z0+n.j.z1)/2;return(0,d.jsxs)("group",{children:[(0,d.jsxs)("group",{position:[-.95,0,a],children:[[-1,1].flatMap(a=>[-.3,.3].map(b=>(0,d.jsx)(j.j,{s:[.04,.85,.04],p:[a,.425,b],m:j.E.steelDark},`${a}${b}`))),(0,d.jsx)(j.j,{s:[2.1,.3,.7],p:[0,.76,0],m:j.E.steel}),[-.5,0,.5].map((a,b)=>(0,d.jsx)(j.j,{s:[.44,.012,.5],p:[a,.912,.02],m:2===b?p.Z.teal:j.E.water,shadow:!1},a)),(0,d.jsx)(j.j,{s:[2.1,.34,.03],p:[0,1.08,.36],m:j.E.steel}),[-.25,.25].map(a=>(0,d.jsxs)("group",{children:[(0,d.jsx)(j.T,{d:.03,h:.3,p:[a,1.07,.28],m:j.E.steel,seg:10}),(0,d.jsx)(j.T,{d:.026,h:.22,p:[a,1.21,.18],r:[Math.PI/2,0,0],m:j.E.steel,seg:10})]},a)),(0,d.jsx)(r,{text:"WASH          RINSE          SANITIZE",w:1.5,h:.09,p:[0,1.34,.34],r:[0,Math.PI,0]})]}),(0,d.jsxs)("group",{position:[.72,0,a],children:[(0,d.jsx)(j.j,{s:[.82,.86,.72],p:[0,.43,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.78,.56,.68],p:[0,1.2,0],m:j.E.steelBrushed}),(0,d.jsx)(j.T,{d:.03,h:.7,p:[0,1.12,-.38],r:[0,0,Math.PI/2],m:j.E.steelDark,seg:10}),(0,d.jsx)(j.j,{s:[.14,.06,.01],p:[.25,1.4,-.345],m:j.E.display,shadow:!1})]}),(0,d.jsxs)("group",{position:[1.78,0,a],children:[[-.45,.45].flatMap(a=>[-.3,.3].map(b=>(0,d.jsx)(j.j,{s:[.04,.87,.04],p:[a,.435,b],m:j.E.steelDark},`${a}${b}`))),(0,d.jsx)(j.j,{s:[1,.04,.72],p:[0,.89,0],m:j.E.steel}),(0,d.jsx)(j.j,{s:[.5,.1,.5],p:[0,.96,0],m:j.E.galvanised}),[-.16,-.08,0,.08,.16].map(a=>(0,d.jsx)(j.T,{d:.26,h:.012,p:[a,1.06,0],r:[0,0,Math.PI/2-.25],m:j.E.ceramic,seg:20},a))]}),(0,d.jsx)(j.j,{s:[.5,.6,.5],p:[2.75,.3,4.1],m:j.E.rubber})]})}function aq(){return(0,d.jsxs)("group",{children:[[2.6,3.52].map((a,b)=>(0,d.jsx)("group",{position:[n.D.x0+.45,0,a],rotation:[0,Math.PI/2,0],children:(0,d.jsx)(Y.c,{variant:b})},a)),[-4.75,-3.85].map((a,b)=>(0,d.jsx)("group",{position:[a,0,n.D.z1-.45],rotation:[0,Math.PI,0],children:(0,d.jsx)(Y.c,{variant:b+1})},a)),(0,d.jsx)(j.j,{s:[.9,.16,.6],p:[-4.5,.08,2.5],m:j.E.steelDark}),(0,d.jsx)(j.j,{s:[.7,.2,.45],p:[-4.5,.26,2.5],m:p.Z.pillow}),(0,d.jsx)(j.j,{s:[.66,.18,.42],p:[-4.48,.45,2.52],r:[0,.2,0],m:p.Z.pillow})]})}function ar(){return(0,o.f)(a=>!!a.snapshot?.truckHere)?(0,d.jsxs)("group",{position:[n.Y.x,0,n.Y.z],rotation:[0,Math.PI/2,0],children:[(0,d.jsx)(j.j,{s:[.46,.02,.3],p:[0,.05,.02],m:j.E.steelDark}),[-.2,.2].map(a=>(0,d.jsxs)("group",{children:[(0,d.jsx)(j.T,{d:.03,h:1.3,p:[a,.7,-.17],m:_,seg:8}),(0,d.jsx)(j.T,{d:.2,h:.05,p:[1.25*a,.1,-.2],r:[0,0,Math.PI/2],m:j.E.rubber,seg:16})]},a)),(0,d.jsx)(j.T,{d:.03,h:.44,p:[0,1.35,-.17],r:[0,0,Math.PI/2],m:_,seg:8}),(0,d.jsx)(j.j,{s:[.4,.03,.02],p:[0,.7,-.17],m:_}),(0,d.jsxs)(p.d,{id:"invoice",reach:2.8,children:[(0,d.jsx)(j.j,{s:[.24,.32,.012],p:[0,1.18,-.2],m:p.Z.card}),(0,d.jsx)(j.j,{s:[.21,.27,.004],p:[0,1.17,-.21],m:j.E.paper,shadow:!1}),(0,d.jsx)(j.j,{s:[.1,.03,.02],p:[0,1.32,-.21],m:j.E.steelDark,shadow:!1})]})]}):null}function as({id:a,x:b,title:c}){return(0,d.jsxs)(p.d,{id:a,position:[b,1.52,n.D.z0+.02],reach:2.6,children:[(0,d.jsx)(j.j,{s:[.3,.42,.012],p:[0,0,0],m:p.Z.card}),(0,d.jsx)(p.j,{lines:ag,title:c,w:.26,h:.36,p:[0,-.02,.008],size:20}),(0,d.jsx)(j.j,{s:[.12,.035,.02],p:[0,.19,.012],m:j.E.steelDark,shadow:!1})]})}function at({ringing:a}){let b=(0,h.useRef)(null);(0,g.f)(({clock:c})=>{b.current&&(b.current.visible=a&&c.elapsedTime%1<.5)});let c=(n.w.x0+n.w.x1)/2,e=(n.w.z0+n.w.z1)/2;return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[.12,2.2,n.z.z1-n.z.z0],p:[n.z.x,1.1,(n.z.z0+n.z.z1)/2],m:j.E.paint}),(0,d.jsx)(j.j,{s:[.02,.7,.8],p:[n.z.x+.07,1.45,-4],m:ac}),(0,d.jsxs)("group",{position:[c,0,e],children:[(0,d.jsx)(j.j,{s:[1.6,.04,.64],p:[0,.74,0],m:p.Z.laminate}),(0,d.jsx)(j.j,{s:[.04,.72,.6],p:[-.76,.36,0],m:p.Z.charcoal}),(0,d.jsx)(j.j,{s:[.42,.6,.58],p:[.55,.42,0],m:p.Z.charcoal}),(0,d.jsx)(j.j,{s:[.3,.004,.22],p:[-.3,.763,.05],r:[0,.2,0],m:j.E.paper,shadow:!1}),(0,d.jsx)(j.j,{s:[.1,.02,.15],p:[.05,.77,.12],m:p.Z.black})]}),(0,d.jsx)(j.T,{d:.34,h:.04,p:[c-.2,.52,e+.62],m:p.Z.black,seg:20}),(0,d.jsx)(j.T,{d:.05,h:.5,p:[c-.2,.26,e+.62],m:j.E.steelDark,seg:10}),(0,d.jsx)(j.T,{d:.36,h:.03,p:[c-.2,.02,e+.62],m:j.E.steelDark,seg:16}),(0,d.jsx)(as,{id:"log.cooling",x:4.55,title:"COOLING LOG"}),(0,d.jsx)(as,{id:"log.hothold",x:5.05,title:"HOT-HOLDING LOG"}),(0,d.jsx)(as,{id:"log.receiving",x:5.55,title:"RECEIVING LOG"}),(0,d.jsxs)(p.d,{id:"icebath",reach:2.5,children:[(0,d.jsx)(j.T,{d:.14,h:.2,p:[5.6,.86,-4.12],m:p.Z.clear,seg:16}),(0,d.jsx)(j.T,{d:.125,h:.12,p:[5.6,.83,-4.12],m:p.Z.glass,seg:16}),(0,d.jsx)(j.j,{s:[.012,.2,.012],p:[5.63,.95,-4.1],r:[0,0,-.2],m:j.E.steel,shadow:!1}),(0,d.jsx)(j.T,{d:.035,h:.012,p:[5.65,1.05,-4.1],r:[Math.PI/2,0,0],m:p.Z.white,seg:12})]}),(0,d.jsx)(p.d,{id:"policy",reach:2.8,children:(0,d.jsx)(p.j,{lines:af,title:"EMPLOYEE ILLNESS POLICY",w:.42,h:.54,p:[n.D.x1-.015,1.52,-3.9],r:[0,-Math.PI/2,0],size:24})}),(0,d.jsxs)(p.d,{id:"phone",reach:2.8,children:[(0,d.jsx)(j.j,{s:[.05,.24,.16],p:[n.D.x1-.035,1.4,-3.25],m:p.Z.black}),(0,d.jsx)(j.j,{s:[.05,.2,.05],p:[n.D.x1-.08,1.4,-3.31],m:p.Z.charcoal}),(0,d.jsx)(j.j,{s:[.012,.08,.07],p:[n.D.x1-.064,1.38,-3.21],m:p.Z.grey,shadow:!1})]}),(0,d.jsx)("mesh",{ref:b,position:[n.D.x1-.065,1.49,-3.21],material:j.E.ledRed,visible:!1,children:(0,d.jsx)("sphereGeometry",{args:[.012,10,8]})})]})}function au(){let a=(0,h.useRef)(null),b=(0,h.useRef)(null),c=(0,h.useRef)(-999);return(0,h.useEffect)(()=>{let c=document.createElement("canvas");c.width=256,c.height=128;let d=new i.Nk(c);d.colorSpace=i.nj,b.current={ctx:c.getContext("2d"),texture:d};let e=a.current;return e&&(e.map=d,e.needsUpdate=!0),()=>{b.current=null,d.dispose()}},[]),(0,g.f)(()=>{let a=b.current,d=o.f.getState().snapshot?.walkInReads??38;a&&d!==c.current&&(c.current=d,a.ctx.fillStyle="#c9d6c4",a.ctx.fillRect(0,0,256,128),a.ctx.fillStyle="#18221c",a.ctx.font="600 92px ui-monospace, Menlo, monospace",a.ctx.textAlign="center",a.ctx.fillText(`${d}\xb0F`,128,98),a.texture.needsUpdate=!0)}),(0,d.jsxs)(p.d,{id:"walkin.thermo",position:[-4.5,1.58,n.k.z0+.105],reach:3.4,children:[(0,d.jsx)(j.j,{s:[.3,.26,.03],p:[0,0,0],m:p.Z.white}),(0,d.jsxs)("mesh",{position:[0,.02,.017],children:[(0,d.jsx)("planeGeometry",{args:[.24,.12]}),(0,d.jsx)("meshBasicMaterial",{ref:a,toneMapped:!1,color:"#ffffff"})]}),(0,d.jsx)(r,{text:"WALK-IN AIR · keep at 41°F or below",w:.27,h:.04,p:[0,-.09,.017]})]})}function av(){let a=n.g.x1-n.g.x0,b=n.g.z1-n.g.z0,c=(n.g.x0+n.g.x1)/2,e=(n.g.z0+n.g.z1)/2,f=(n.T.x0+n.T.x1)/2,g=(n.T.z0+n.T.z1)/2,h=n.T.z1-n.T.z0;return(0,d.jsxs)("group",{children:[(0,d.jsxs)("group",{position:[c,0,e],children:[[-1,1].flatMap(c=>[-1,1].map(e=>(0,d.jsx)(j.T,{d:.03,h:1.9,p:[c*(a/2-.02),.95,e*(b/2-.02)],m:j.E.steelDark,seg:8},`${c}${e}`))),n.h.map((c,e)=>(0,d.jsxs)("group",{children:[(0,d.jsx)(p.d,{id:`place.walkin.${e+1}`,reach:2.6,children:(0,d.jsx)(j.j,{s:[a,.022,b],p:[0,c,0],m:$})}),(0,d.jsx)(r,{text:ah[e],w:.62,h:.055,p:[a/2+.006,c-.035,0],r:[0,Math.PI/2,0]})]},c))]}),(0,d.jsxs)("group",{position:[f,0,g],children:[[-1,1].flatMap(b=>[-1,1].map(c=>(0,d.jsx)(j.T,{d:.03,h:1.9,p:[b*(a/2-.02),.95,c*(h/2-.02)],m:j.E.steelDark,seg:8},`${b}${c}`))),n.h.map((b,c)=>(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[a,.022,h],p:[0,b,0],m:$}),c%2==0?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(j.j,{s:[.4,.26,.5],p:[0,b+.145,-.5],m:j.E.cardboard}),(0,d.jsx)(j.j,{s:[.4,.22,.46],p:[0,b+.125,.1],m:j.E.cardboard}),(0,d.jsx)(j.j,{s:[.36,.2,.36],p:[0,b+.115,.6],m:j.E.tub})]}):(0,d.jsxs)(d.Fragment,{children:[[-.6,-.44,-.28,-.12].map(a=>(0,d.jsx)(j.T,{d:.11,h:.26,p:[0,b+.145,a],m:1===c?p.Z.amber:p.Z.clear,seg:12},a)),(0,d.jsx)(j.j,{s:[.4,.24,.5],p:[0,b+.135,.45],m:j.E.cardboard})]})]},b))]}),(0,d.jsx)(p.a,{id:"place.walkin.floor",s:[.9,.03,1.3],p:[-4,.02,-3.6],reach:2.8}),(0,d.jsx)(au,{})]})}function aw(){return(0,d.jsxs)(p.d,{id:"gloves",position:[n.k.x1+.06,1.32,-3.45],reach:2.6,children:[(0,d.jsx)(j.j,{s:[.1,.13,.26],p:[.05,0,0],m:aa}),(0,d.jsx)(j.j,{s:[.012,.05,.12],p:[.105,0,0],m:p.Z.white,shadow:!1}),(0,d.jsx)(j.j,{s:[.012,.3,.3],p:[0,0,0],m:j.E.steelBrushed})]})}function ax({ringing:a=!1}){return(0,d.jsxs)("group",{children:[(0,d.jsx)(al,{}),(0,d.jsx)(aw,{}),(0,d.jsx)(ao,{}),(0,d.jsx)(an,{}),(0,d.jsx)(ap,{}),(0,d.jsx)(aq,{}),(0,d.jsx)(ar,{}),(0,d.jsx)(at,{ringing:a}),(0,d.jsx)(av,{}),(0,d.jsx)(j.T,{d:.42,d2:.48,h:.66,p:[2.45,.33,-.35],m:p.Z.grey,seg:18})]})}var ay=a.i(67158),az=a.i(88551),aA=a.i(61095);let aB=Math.round((n.D.x1-n.D.x0)/.25),aC=Math.round((n.D.z1-n.D.z0)/.25),aD=null,aE=(a,b)=>({c:Math.max(0,Math.min(aB-1,Math.floor((a-n.D.x0)/.25))),r:Math.max(0,Math.min(aC-1,Math.floor((b-n.D.z0)/.25)))});function aF(a,b,c){if(!a[c*aB+b])return c*aB+b;for(let d=1;d<12;d++)for(let e=-d;e<=d;e++)for(let f=-d;f<=d;f++){if(Math.max(Math.abs(e),Math.abs(f))!==d)continue;let g=c+e,h=b+f;if(g>=0&&g<aC&&h>=0&&h<aB&&!a[g*aB+h])return g*aB+h}return c*aB+b}var aG=a.i(46115);let aH=(0,aG.v)(aG.y,{LeftArm:[-.1,0,-1.25],RightArm:[-.1,0,1.25],LeftForeArm:[0,-.35,0],RightForeArm:[0,.35,0]}),aI=(0,aG.v)(aG.y,{Spine:[-.05,0,0],Neck:[.04,0,0],LeftArm:[-.32,-1,-1.18],RightArm:[-.22,.95,1.18],LeftForeArm:[0,-1.85,0],RightForeArm:[0,1.7,0]}),aJ=(0,aG.v)(aG.y,{Spine:[.14,0,0],Spine1:[.1,0,0],Neck:[.16,0,0],LeftArm:[-.18,-1,-1.22],LeftForeArm:[0,-1.45,0],RightArm:[-.05,0,1.3],RightForeArm:[0,.25,0]}),aK=(0,aG.v)(aG.y,{Spine:[.14,0,0],Neck:[.2,0,0],LeftArm:[-.35,-.5,-1.32],RightArm:[-.35,.5,1.32],LeftForeArm:[0,-1.3,0],RightForeArm:[0,1.3,0]}),aL=(0,aG.v)(aG.y,{Spine:[.24,0,0],Neck:[.22,0,0],LeftArm:[-.62,-.45,-1.3],RightArm:[-.62,.45,1.3],LeftForeArm:[0,-.75,0],RightForeArm:[0,.75,0]}),aM=(0,aG.v)(aG.y,{LeftArm:[-.25,-.35,-1.3],RightArm:[-.25,.35,1.3],LeftForeArm:[0,-1.45,0],RightForeArm:[0,1.45,0]}),aN=(0,aG.v)(aG.y,{LeftArm:[-.36,-.75,-1.2],LeftForeArm:[0,-1.6,0],RightArm:[-.3,.7,1.2],RightForeArm:[0,1.45,0],Neck:[.12,0,0]}),aO=(0,aG.v)(aG.y,{LeftArm:[-.05,0,-1.28],LeftForeArm:[0,-.2,0],RightArm:[-.7,0,1.15],RightForeArm:[0,.9,0]}),aP=a=>{let b=a;for(;b>Math.PI;)b-=2*Math.PI;for(;b<-Math.PI;)b+=2*Math.PI;return b},aQ={sam:{x:5.75,z:2,facing:-Math.PI/2},driver:{x:-6.4,z:.15,facing:Math.PI/2}},aR=(a,b=.85)=>new i.aV({color:a,roughness:b}),aS=aR("#1d1f22"),aT=aR("#30343a",.9),aU=aR("#f1efe8",.9),aV=aR("#263241",.5),aW=aR("#e4c12a",.5),aX=new i.aV({color:"#d8e23a",roughness:.7,emissive:"#5a6010",emissiveIntensity:.25}),aY=aR("#1b2433"),aZ=aR("#f6f4ec",.9),a$=aR("#8a6a45",.8),a_=new i.aV({color:"#c6cacd",metalness:.85,roughness:.36}),a0=aR("#141516",.5),a1=aR("#33373b",.9),a2=aR("#d8d6cc",1);function a3(a,b,c,d=[0,0,0]){let e=new i.kE(a,b);return e.position.set(...c),e.rotation.set(...d),e.castShadow=!0,e.raycast=()=>{},e}function a4(a,b){a.attach("Spine1",(0,p._)(b,[.5,.95,.42],3),0,.15,0),a.attach("Hips",(0,p._)(b,[.44,.9,.38],3),0,-.45,0)}function a5(a,b,c=!1){a.attach("Hips",a3(new i.kG(.34,c?.62:.4,.014),b,[0,c?-.2:-.12,.125]))}let a6={chef:a=>{a.attach("Head",a3(new i.Gu(.108,18,12,0,2*Math.PI,0,.52*Math.PI),aS,[0,.12,-.01])),a5(a,aT,!0),a.attach("Hips",a3(new i.kG(.05,.22,.12),a2,[.19,-.1,.06]));let b=a3(new i.kG(.26,.004,.035),a_,[-.2,0,.03]),c=a3(new i.kG(.24,.01,.02),a_,[-.18,0,.02]);return a.attach("RightHand",b),a.attach("RightHand",c),a4(a,"chef"),{knife:b,tongs:c}},sam:a=>{let b=a3(new i.kG(.27,.34,.11),a1,[0,0,-.16]);a.attach("Spine2",b);let c=a3(new i.kG(.34,.6,.014),aU,[0,-.18,.125]);return a.attach("Hips",c),a4(a,"sam"),{bag:b,apron:c}},server:a=>(a5(a,aT),a.attach("LeftHand",a3(new i.kG(.09,.012,.13),aZ,[.09,-.02,.03])),a.attach("Head",a3(new i.Gu(.112,16,12),a0,[0,.11,-.03])),a.attach("Head",a3(new i.Gu(.055,12,10),a0,[0,.07,-.14])),a4(a,"server"),{}),driver:a=>(a.attach("Spine1",a3(new i.kG(.32,.32,.016),aX,[0,.11,.11])),a.attach("Spine1",a3(new i.kG(.32,.32,.016),aX,[0,.11,-.1])),a.attach("Head",a3(new i.o1(.108,.104,.07,18),aY,[0,.17,0])),a.attach("Head",a3(new i.kG(.16,.012,.1),aY,[0,.145,.13])),a.attach("RightHand",a3(new i.kG(.22,.012,.3),a$,[-.12,-.02,.06])),a4(a,"driver"),{}),theo:a=>(a.attach("Spine1",a3(new i.kG(.34,.36,.016),aV,[0,.02,.13])),a5(a,aV,!0),a.attach("LeftHand",a3(new i.Gu(.055,12,10),aW,[.06,0,0])),a.attach("RightHand",a3(new i.Gu(.055,12,10),aW,[-.06,0,0])),a4(a,"theo"),{})},a7={chef:{body:"#ebe8e0",joints:"#2a2d31",height:1.68},sam:{body:"#6e757b",joints:"#2f3438",height:1.78},server:{body:"#2c2e33",joints:"#7a6556",height:1.63},driver:{body:"#2a3a55",joints:"#151c27",height:1.82},theo:{body:"#5b666e",joints:"#23292d",height:1.74}},a8=new WeakMap;function a9({id:a,fixed:b}){let c=(0,h.useRef)({});(0,h.useEffect)(()=>()=>void aA.f.delete(`said.${a}`),[a]);let e=(0,h.useRef)({x:0,z:0,yaw:0,path:[],goal:"",shown:!1}),f=a7[a],g=(0,h.useCallback)(b=>{let d=a8.get(b);d||(d=a6[a](b),a8.set(b,d)),c.current=d},[a]),i=(0,h.useCallback)((d,f,g,h)=>{let i=o.f.getState().snapshot,j=e.current;if(!i){f.visible=!1;return}let k=i.people[a],l="sam"===a?(0,n.x)("sam","gone"):"driver"===a?(0,n.x)("driver","gone"):null,p=k.here?(0,n.x)(a,k.spot):l;if(!j.shown){if(!k.here||!p){f.visible=!1;return}let c=b?p:aQ[a]??p;Object.assign(j,{x:c.x,z:c.z,yaw:c.facing,path:[],goal:"",shown:!0})}if(!p){j.shown=!1,f.visible=!1;return}let q=k.here?k.spot:"exit";if(b){if(j.x=p.x,j.z=p.z,j.path=[],j.goal=q,j.yaw=p.facing,!k.here){j.shown=!1,f.visible=!1;return}}else q!==j.goal&&(j.goal=q,j.path=Math.hypot(p.x-j.x,p.z-j.z)>.05?function(a,b){let c=aD??=function(){let a=new Uint8Array(aB*aC),b=(0,n.q)(!1);for(let c=0;c<aC;c++)for(let d=0;d<aB;d++){let e=n.D.x0+(d+.5)*.25,f=n.D.z0+(c+.5)*.25;(e<n.D.x0+.2||e>n.D.x1-.2||f<n.D.z0+.2||f>n.D.z1-.2||b.some(a=>e>a.x0-.26&&e<a.x1+.26&&f>a.z0-.26&&f<a.z1+.26))&&(a[c*aB+d]=1)}return a}(),d=aE(a.x,a.z),e=aE(b.x,b.z),f=aF(c,d.c,d.r),g=aF(c,e.c,e.r),h=new Float32Array(aB*aC).fill(1/0),i=new Int32Array(aB*aC).fill(-1),j=[f];h[f]=0;let k=a=>Math.hypot(a%aB-g%aB,Math.floor(a/aB)-Math.floor(g/aB));for(;j.length;){let a=0;for(let b=1;b<j.length;b++)h[j[b]]+k(j[b])<h[j[a]]+k(j[a])&&(a=b);let b=j.splice(a,1)[0];if(b===g)break;let d=b%aB,e=Math.floor(b/aB);for(let a=-1;a<=1;a++)for(let f=-1;f<=1;f++){if(!a&&!f)continue;let g=e+a,k=d+f;if(g<0||g>=aC||k<0||k>=aB||c[g*aB+k]||a&&f&&(c[e*aB+k]||c[g*aB+d]))continue;let l=g*aB+k,m=h[b]+(a&&f?1.414:1);m<h[l]&&(1/0===h[l]&&j.push(l),h[l]=m,i[l]=b)}}let l=[];for(let a=g;-1!==a&&l.length<400;a=i[a])l.push(a);if(l[l.length-1]!==f)return[[b.x,b.z]];l.reverse();let m=[];for(let a=1;a<l.length-1;a++)l[a]-l[a-1]!=l[a+1]-l[a]&&m.push([n.D.x0+(l[a]%aB+.5)*.25,n.D.z0+(Math.floor(l[a]/aB)+.5)*.25]);return m.push([b.x,b.z]),m}({x:j.x,z:j.z},p):[]);let r=!1;if(j.path.length){let[a,b]=j.path[0],c=a-j.x,d=b-j.z,e=Math.hypot(c,d),f=1.45*g;e<=f?(j.x=a,j.z=b,j.path.shift()):(j.x+=c/e*f,j.z+=d/e*f),e>.001&&(j.yaw+=aP(Math.atan2(c,d)-j.yaw)*Math.min(1,9*g)),r=!0}else{if(!k.here){j.shown=!1,f.visible=!1;return}j.yaw+=aP(p.facing-j.yaw)*Math.min(1,5*g)}f.position.set(j.x,0,j.z),f.rotation.y=j.yaw,aA.f.has(`said.${a}`)||aA.f.set(`said.${a}`,()=>f.visible?{x:f.position.x,y:(a7[a].height??1.75)+.34,z:f.position.z}:null);let s=k.doing,t=c.current;if(t.knife&&(t.knife.visible=!r&&"chop"===s),t.tongs&&(t.tongs.visible=!r&&"plate"===s),t.bag&&(t.bag.visible="unwell"===s||"idle"===s||!k.here),t.apron&&(t.apron.visible="prep"===s||"wash"===s),r)d.play("walk",1.05);else{d.play(null),d.pose(function(a,b){switch(b){case"unwell":return aJ;case"talk":return aI;case"cook":case"chop":case"plate":case"prep":return aK;case"wash":return aL;case"carry":return aM;case"tickets":return aN;case"wait":return aO;default:return"server"===a?aN:aH}}(a,s)),d.nudge("Spine1",.012*Math.sin(1.6*h+a.length),0,0),"chop"===s?d.nudge("RightForeArm",0,.32*Math.max(0,Math.sin(9*h)),0):"cook"===s||"prep"===s?d.nudge("RightForeArm",0,.12*Math.sin(2.4*h+a.length),0):"wash"===s&&(d.nudge("LeftForeArm",0,.14*Math.sin(5*h),0),d.nudge("RightForeArm",0,.14*Math.sin(5*h+1),0));let c=ba(m.$.x,m.$.z,j.x,j.z),e=m.J.getState().menu?.id===a;if(!b&&(e||c<2.6&&"chop"!==s&&"wash"!==s)){let a=Math.max(-1.1,Math.min(1.1,aP(Math.atan2(m.$.x-j.x,m.$.z-j.z)-j.yaw)))*(e?.9:.6);d.nudge("Neck",0,.5*a,0),d.nudge("Head",0,.5*a,0)}}f.visible=b||ba(m.$.x,m.$.z,j.x,j.z)>.38},[a,b]);return(0,d.jsx)(ay.f,{look:f,drive:i,dress:g})}let ba=(a,b,c,d)=>Math.hypot(a-c,b-d);function bb({fixed:a=!1}){return(0,d.jsx)("group",{children:Object.keys(az.C).map(b=>(0,d.jsx)(a9,{id:b,fixed:a},b))})}var bc=a.i(47071),bd=a.i(87222);let be=new i.aV({color:"#dde1e2",metalness:.35,roughness:.55}),bf=new i.aV({color:"#9aa1a5",metalness:.6,roughness:.5}),bg=new i.aV({color:"#2a3440",emissive:"#27384d",emissiveIntensity:.6,roughness:1}),bh=new i.aV({color:"#8d9499",metalness:.3,roughness:.7});function bi(a){return a.map((a,b)=>{let c=a.clone();return c.wrapS=c.wrapT=i.FP,c.anisotropy=8,0===b&&(c.colorSpace=i.nj),c.needsUpdate=!0,c})}function bj({from:a,to:b,y0:c,y1:e,tile:f}){let g=b-a,h=e-c,i=(0,j.A)(g,h,1.6,a,c);return(0,d.jsxs)("group",{position:[a+g/2,c+h/2,0],children:[(0,d.jsx)(j.j,{s:[g,h,.12],p:[0,0,-.06],m:j.E.paint}),(0,d.jsx)("mesh",{geometry:i,material:f,position:[0,0,.002],receiveShadow:!0})]})}function bk({from:a,to:b,openings:c=[],tile:e}){let f=Math.hypot(b[0]-a[0],b[1]-a[1]),g=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),i=(0,h.useMemo)(()=>{let a=[],b=0;for(let d of[...c].sort((a,b)=>a.at-b.at)){let c=d.at-d.width/2,e=d.at+d.width/2;c>b&&a.push({from:b,to:c,y0:0,y1:n.U}),a.push({from:c,to:e,y0:d.y1,y1:n.U}),b=e}return b<f&&a.push({from:b,to:f,y0:0,y1:n.U}),a},[c,f]);return(0,d.jsx)("group",{position:[a[0],0,a[1]],rotation:[0,g,0],children:i.map(a=>(0,d.jsx)(bj,{...a,tile:e},`${a.from}-${a.y0}`))})}function bl({p:a,turn:b,width:c,window:e=!0}){return(0,d.jsxs)("group",{position:a,rotation:[0,b,0],children:[(0,d.jsx)(j.j,{s:[c+.12,2.12,.05],p:[0,1.06,-.03],m:bf}),(0,d.jsx)(j.j,{s:[c,2.06,.05],p:[0,1.03,0],m:j.E.steelBrushed}),(0,d.jsx)(j.j,{s:[c,.3,.056],p:[0,.17,0],m:j.E.steelDark}),(0,d.jsx)(j.j,{s:[.7*c,.05,.07],p:[0,1.05,.04],m:j.E.steel}),e&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("mesh",{position:[0,1.55,.028],material:bg,children:(0,d.jsx)("circleGeometry",{args:[.15,28]})}),(0,d.jsx)("mesh",{position:[0,1.55,.029],material:j.E.steelDark,children:(0,d.jsx)("ringGeometry",{args:[.15,.18,28]})})]})]})}function bm(){let a=n.k.x1-n.k.x0,b=n.k.z1-n.k.z0,c=n.V.x-n.V.width/2,e=n.V.x+n.V.width/2;return(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[.1,2.4,b],p:[n.k.x1,1.2,n.k.z0+b/2],m:be}),(0,d.jsx)(j.j,{s:[c-n.k.x0,2.4,.1],p:[(n.k.x0+c)/2,1.2,n.k.z1],m:be}),(0,d.jsx)(j.j,{s:[n.k.x1-e,2.4,.1],p:[(e+n.k.x1)/2,1.2,n.k.z1],m:be}),(0,d.jsx)(j.j,{s:[n.V.width,2.4-2.02,.1],p:[n.V.x,2.21,n.k.z1],m:be}),(0,d.jsx)(j.j,{s:[.04,2.4,b],p:[n.k.x0+.08,1.2,n.k.z0+b/2],m:be}),(0,d.jsx)(j.j,{s:[a,2.4,.04],p:[n.k.x0+a/2,1.2,n.k.z0+.08],m:be}),(0,d.jsx)(j.j,{s:[a+.1,.1,b+.1],p:[n.k.x0+a/2,2.4+.05,n.k.z0+b/2],m:be}),(0,d.jsx)(j.j,{s:[a-.1,.012,b-.1],p:[n.k.x0+a/2,.006,n.k.z0+b/2],m:bh,shadow:!1}),[-5,-4].map(a=>(0,d.jsx)(j.j,{s:[.02,2.4,.004],p:[a-.25,1.2,n.k.z1+.052],m:bf,shadow:!1},a)),[-3.9,-3.1].map(a=>(0,d.jsx)(j.j,{s:[.004,2.4,.02],p:[n.k.x1+.052,1.2,a],m:bf,shadow:!1},a)),(0,d.jsxs)("group",{position:[e+.03,0,n.k.z1+.1],children:[(0,d.jsx)(j.j,{s:[n.V.width-.06,1.98,.08],p:[(n.V.width-.06)/2,1,0],m:j.E.steelBrushed}),(0,d.jsx)(j.j,{s:[n.V.width-.06,.3,.086],p:[(n.V.width-.06)/2,.17,0],m:j.E.steelDark}),(0,d.jsx)(j.j,{s:[.07,.26,.05],p:[n.V.width-.2,1.08,.06],m:j.E.black}),[.4,1,1.6].map(a=>(0,d.jsx)(j.j,{s:[.06,.14,.04],p:[.02,a,.05],m:j.E.steelDark},a))]}),(0,d.jsx)(j.j,{s:[1,.36,.7],p:[n.k.x0+.9,2.4+.28,n.k.z1-.6],m:j.E.galvanised}),(0,d.jsx)(j.j,{s:[.6,.02,.5],p:[n.k.x0+.9,2.4+.465,n.k.z1-.6],m:j.E.steelDark,shadow:!1}),(0,d.jsx)("pointLight",{position:[n.k.x0+a/2,2.25,n.k.z0+b/2+.2],color:"#e6f0ff",intensity:2.6,distance:4.5,decay:2}),(0,d.jsx)(j.j,{s:[.5,.03,.16],p:[n.k.x0+a/2,2.38,n.k.z0+b/2],m:j.E.panelLight,shadow:!1})]})}function bn({dim:a}){let b=(0,h.useMemo)(()=>{let a=(0,j.l)();return a.repeat.set(20,15),new i.aV({map:a,roughness:.95,color:"#f3f2ee"})},[]),c=a?.3:1;return(0,d.jsxs)("group",{children:[(0,d.jsx)("mesh",{position:[0,n.U,0],rotation:[Math.PI/2,0,0],material:b,children:(0,d.jsx)("planeGeometry",{args:[12,9]})}),[[-4.2,1.2],[-1.2,-1.4],[-1.2,1.9],[1.8,-1.4],[1.8,1.9],[4.6,.4],[4.9,-3.6]].map(([b,e])=>(0,d.jsxs)("group",{children:[(0,d.jsx)(j.j,{s:[1.16,.02,.56],p:[b,n.U-.012,e],m:a?j.E.steelDark:j.E.panelLight,shadow:!1}),(0,d.jsx)("pointLight",{position:[b,n.U-.35,e],color:"#f4f7ff",intensity:8*c,distance:7.5,decay:2})]},`${b}${e}`)),(0,d.jsx)("hemisphereLight",{args:["#e9eef5","#6b5a4e",.55*c]}),(0,d.jsx)("directionalLight",{position:[2,9,3],intensity:.7*c,color:"#fff6ea",castShadow:!0,"shadow-mapSize":[2048,2048],"shadow-bias":-4e-4,"shadow-normalBias":.03,"shadow-camera-left":-8,"shadow-camera-right":8,"shadow-camera-top":7,"shadow-camera-bottom":-7,"shadow-camera-near":1,"shadow-camera-far":18})]})}function bo({dim:a=!1}){let b,c,e=(b=(0,bc.f)([(0,bd.f)("/assets/textures/terracotta_floor_tiles_diff.jpg"),(0,bd.f)("/assets/textures/terracotta_floor_tiles_nor.jpg"),(0,bd.f)("/assets/textures/terracotta_floor_tiles_rough.jpg")]),c=(0,bc.f)([(0,bd.f)("/assets/textures/long_white_tiles_diff.jpg"),(0,bd.f)("/assets/textures/long_white_tiles_nor.jpg"),(0,bd.f)("/assets/textures/long_white_tiles_rough.jpg")]),(0,h.useMemo)(()=>{let a=bi(b),d=bi(c);return{floor:new i.aV({map:a[0],normalMap:a[1],roughnessMap:a[2],roughness:.9,color:"#c9b3a6"}),wall:new i.aV({map:d[0],normalMap:d[1],roughnessMap:d[2],roughness:.7,color:"#f4f2ea"})}},[b,c])),f=(0,j.A)(12,9,1.35),g=(0,h.useMemo)(()=>[{at:n.C.z-n.D.z0,width:n.C.width,y1:2.08}],[]),k=(0,h.useMemo)(()=>[{at:n.D.z1-n.R.z,width:n.R.width,y1:2.12}],[]);return(0,d.jsxs)("group",{children:[(0,d.jsx)("mesh",{geometry:f,material:e.floor,rotation:[-Math.PI/2,0,0],receiveShadow:!0}),(0,d.jsx)(j.j,{s:[.3,.006,.3],p:[-.2,.003,1.2],m:j.E.steelDark,shadow:!1}),(0,d.jsx)(j.j,{s:[.3,.006,.3],p:[.6,.003,-3.2],m:j.E.steelDark,shadow:!1}),(0,d.jsx)(bk,{from:[n.D.x0,n.D.z0],to:[n.D.x1,n.D.z0],tile:e.wall}),(0,d.jsx)(bk,{from:[n.D.x1,n.D.z0],to:[n.D.x1,n.D.z1],openings:g,tile:e.wall}),(0,d.jsx)(bk,{from:[n.D.x1,n.D.z1],to:[n.D.x0,n.D.z1],tile:e.wall}),(0,d.jsx)(bk,{from:[n.D.x0,n.D.z1],to:[n.D.x0,n.D.z0],openings:k,tile:e.wall}),(0,d.jsx)(bl,{p:[n.D.x1+.02,0,n.C.z],turn:-Math.PI/2,width:n.C.width}),(0,d.jsx)(bl,{p:[n.D.x0-.02,0,n.R.z],turn:Math.PI/2,width:n.R.width,window:!1}),(0,d.jsx)(j.j,{s:[.02,.16,.36],p:[n.D.x0+.02,2.32,n.R.z],m:j.E.ledGreen,shadow:!1}),(0,d.jsx)(j.T,{d:.3,h:.03,p:[n.D.x1-.03,2.38,n.C.z],r:[0,0,Math.PI/2],m:p.Z.white,seg:24}),(0,d.jsx)(bm,{}),(0,d.jsx)(bn,{dim:a})]})}var bp=a.i(31067),bq=a.i(38408),br=i,bs=i;let bt=new bs.VQ,bu=new bs.cE;class bv extends bs.Kx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new bs.ki([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new bs.ki([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(a){let b=this.attributes.instanceStart,c=this.attributes.instanceEnd;return void 0!==b&&(b.applyMatrix4(a),c.applyMatrix4(a),b.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(a){let b;a instanceof Float32Array?b=a:Array.isArray(a)&&(b=new Float32Array(a));let c=new bs.hC(b,6,1);return this.setAttribute("instanceStart",new bs.Zq(c,3,0)),this.setAttribute("instanceEnd",new bs.Zq(c,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(a,b=3){let c;a instanceof Float32Array?c=a:Array.isArray(a)&&(c=new Float32Array(a));let d=new bs.hC(c,2*b,1);return this.setAttribute("instanceColorStart",new bs.Zq(d,b,0)),this.setAttribute("instanceColorEnd",new bs.Zq(d,b,b)),this}fromWireframeGeometry(a){return this.setPositions(a.attributes.position.array),this}fromEdgesGeometry(a){return this.setPositions(a.attributes.position.array),this}fromMesh(a){return this.fromWireframeGeometry(new bs.nw(a.geometry)),this}fromLineSegments(a){let b=a.geometry;return this.setPositions(b.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new bs.VQ);let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;void 0!==a&&void 0!==b&&(this.boundingBox.setFromBufferAttribute(a),bt.setFromBufferAttribute(b),this.boundingBox.union(bt))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new bs.L0),null===this.boundingBox&&this.computeBoundingBox();let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;if(void 0!==a&&void 0!==b){let c=this.boundingSphere.center;this.boundingBox.getCenter(c);let d=0;for(let e=0,f=a.count;e<f;e++)bu.fromBufferAttribute(a,e),d=Math.max(d,c.distanceToSquared(bu)),bu.fromBufferAttribute(b,e),d=Math.max(d,c.distanceToSquared(bu));this.boundingSphere.radius=Math.sqrt(d),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(a){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(a)}}var bw=i,bx=a.i(8560),by=a.i(31497);class bz extends bw.Zg{constructor(a){super({type:"LineMaterial",uniforms:bw.SP.clone(bw.SP.merge([bx.O.common,bx.O.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new bw.wq(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${by.f>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(a){this.uniforms.diffuse.value=a}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(a){!0===a?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(a){this.uniforms.linewidth.value=a}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(a){!!a!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===a?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(a){this.uniforms.dashScale.value=a}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(a){this.uniforms.dashSize.value=a}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(a){this.uniforms.dashOffset.value=a}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(a){this.uniforms.gapSize.value=a}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(a){this.uniforms.opacity.value=a}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(a){this.uniforms.resolution.value.copy(a)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(a){!!a!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===a?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(a)}}let bA=by.f>=125?"uv1":"uv2",bB=new br.$i,bC=new br.cE,bD=new br.cE,bE=new br.$i,bF=new br.$i,bG=new br.$i,bH=new br.cE,bI=new br.nd,bJ=new br._i,bK=new br.cE,bL=new br.VQ,bM=new br.L0,bN=new br.$i;function bO(a,b,d){return bN.set(0,0,-b,1).applyMatrix4(a.projectionMatrix),bN.multiplyScalar(1/bN.w),bN.x=c/d.width,bN.y=c/d.height,bN.applyMatrix4(a.projectionMatrixInverse),bN.multiplyScalar(1/bN.w),Math.abs(Math.max(bN.x,bN.y))}class bP extends br.kE{constructor(a=new bv,b=new bz({color:0xffffff*Math.random()})){super(a,b),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let a=this.geometry,b=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=new Float32Array(2*b.count);for(let a=0,e=0,f=b.count;a<f;a++,e+=2)bC.fromBufferAttribute(b,a),bD.fromBufferAttribute(c,a),d[e]=0===e?0:d[e-1],d[e+1]=d[e]+bC.distanceTo(bD);let e=new br.hC(d,2,1);return a.setAttribute("instanceDistanceStart",new br.Zq(e,1,0)),a.setAttribute("instanceDistanceEnd",new br.Zq(e,1,1)),this}raycast(a,d){let e,f,g=this.material.worldUnits,h=a.camera;null!==h||g||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let i=void 0!==a.params.Line2&&a.params.Line2.threshold||0;b=a.ray;let j=this.matrixWorld,k=this.geometry,l=this.material;if(c=l.linewidth+i,null===k.boundingSphere&&k.computeBoundingSphere(),bM.copy(k.boundingSphere).applyMatrix4(j),g)e=.5*c;else{let a=Math.max(h.near,bM.distanceToPoint(b.origin));e=bO(h,a,l.resolution)}if(bM.radius+=e,!1!==b.intersectsSphere(bM)){if(null===k.boundingBox&&k.computeBoundingBox(),bL.copy(k.boundingBox).applyMatrix4(j),g)f=.5*c;else{let a=Math.max(h.near,bL.distanceToPoint(b.origin));f=bO(h,a,l.resolution)}bL.expandByScalar(f),!1!==b.intersectsBox(bL)&&(g?function(a,d){let e=a.matrixWorld,f=a.geometry,g=f.attributes.instanceStart,h=f.attributes.instanceEnd,i=Math.min(f.instanceCount,g.count);for(let f=0;f<i;f++){bJ.start.fromBufferAttribute(g,f),bJ.end.fromBufferAttribute(h,f),bJ.applyMatrix4(e);let i=new br.cE,j=new br.cE;b.distanceSqToSegment(bJ.start,bJ.end,j,i),j.distanceTo(i)<.5*c&&d.push({point:j,pointOnLine:i,distance:b.origin.distanceTo(j),object:a,face:null,faceIndex:f,uv:null,[bA]:null})}}(this,d):function(a,d,e){let f=d.projectionMatrix,g=a.material.resolution,h=a.matrixWorld,i=a.geometry,j=i.attributes.instanceStart,k=i.attributes.instanceEnd,l=Math.min(i.instanceCount,j.count),m=-d.near;b.at(1,bG),bG.w=1,bG.applyMatrix4(d.matrixWorldInverse),bG.applyMatrix4(f),bG.multiplyScalar(1/bG.w),bG.x*=g.x/2,bG.y*=g.y/2,bG.z=0,bH.copy(bG),bI.multiplyMatrices(d.matrixWorldInverse,h);for(let d=0;d<l;d++){if(bE.fromBufferAttribute(j,d),bF.fromBufferAttribute(k,d),bE.w=1,bF.w=1,bE.applyMatrix4(bI),bF.applyMatrix4(bI),bE.z>m&&bF.z>m)continue;if(bE.z>m){let a=bE.z-bF.z,b=(bE.z-m)/a;bE.lerp(bF,b)}else if(bF.z>m){let a=bF.z-bE.z,b=(bF.z-m)/a;bF.lerp(bE,b)}bE.applyMatrix4(f),bF.applyMatrix4(f),bE.multiplyScalar(1/bE.w),bF.multiplyScalar(1/bF.w),bE.x*=g.x/2,bE.y*=g.y/2,bF.x*=g.x/2,bF.y*=g.y/2,bJ.start.copy(bE),bJ.start.z=0,bJ.end.copy(bF),bJ.end.z=0;let i=bJ.closestPointToPointParameter(bH,!0);bJ.at(i,bK);let l=br.rB.lerp(bE.z,bF.z,i),n=l>=-1&&l<=1,o=bH.distanceTo(bK)<.5*c;if(n&&o){bJ.start.fromBufferAttribute(j,d),bJ.end.fromBufferAttribute(k,d),bJ.start.applyMatrix4(h),bJ.end.applyMatrix4(h);let c=new br.cE,f=new br.cE;b.distanceSqToSegment(bJ.start,bJ.end,f,c),e.push({point:f,pointOnLine:c,distance:b.origin.distanceTo(f),object:a,face:null,faceIndex:d,uv:null,[bA]:null})}}}(this,h,d))}}onBeforeRender(a){let b=this.material.uniforms;b&&b.resolution&&(a.getViewport(bB),this.material.uniforms.resolution.value.set(bB.z,bB.w))}}class bQ extends bv{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(a){let b=a.length-3,c=new Float32Array(2*b);for(let d=0;d<b;d+=3)c[2*d]=a[d],c[2*d+1]=a[d+1],c[2*d+2]=a[d+2],c[2*d+3]=a[d+3],c[2*d+4]=a[d+4],c[2*d+5]=a[d+5];return super.setPositions(c),this}setColors(a,b=3){let c=a.length-b,d=new Float32Array(2*c);if(3===b)for(let e=0;e<c;e+=b)d[2*e]=a[e],d[2*e+1]=a[e+1],d[2*e+2]=a[e+2],d[2*e+3]=a[e+3],d[2*e+4]=a[e+4],d[2*e+5]=a[e+5];else for(let e=0;e<c;e+=b)d[2*e]=a[e],d[2*e+1]=a[e+1],d[2*e+2]=a[e+2],d[2*e+3]=a[e+3],d[2*e+4]=a[e+4],d[2*e+5]=a[e+5],d[2*e+6]=a[e+6],d[2*e+7]=a[e+7];return super.setColors(d,b),this}fromLine(a){let b=a.geometry;return this.setPositions(b.attributes.position.array),this}}class bR extends bP{constructor(a=new bQ,b=new bz({color:0xffffff*Math.random()})){super(a,b),this.isLine2=!0,this.type="Line2"}}let bS=h.forwardRef(function({points:a,color:b=0xffffff,vertexColors:c,linewidth:d,lineWidth:e,segments:f,dashed:g,...j},k){var l,m;let n=(0,bq.f)(a=>a.size),o=h.useMemo(()=>f?new bP:new bR,[f]),[p]=h.useState(()=>new bz),q=(null==c||null==(l=c[0])?void 0:l.length)===4?4:3,r=h.useMemo(()=>{let d=f?new bv:new bQ,e=a.map(a=>{let b=Array.isArray(a);return a instanceof i.cE||a instanceof i.$i?[a.x,a.y,a.z]:a instanceof i.wq?[a.x,a.y,0]:b&&3===a.length?[a[0],a[1],a[2]]:b&&2===a.length?[a[0],a[1],0]:a});if(d.setPositions(e.flat()),c){b=0xffffff;let a=c.map(a=>a instanceof i.Es?a.toArray():a);d.setColors(a.flat(),q)}return d},[a,f,c,q]);return h.useLayoutEffect(()=>{o.computeLineDistances()},[a,o]),h.useLayoutEffect(()=>{g?p.defines.USE_DASH="":delete p.defines.USE_DASH,p.needsUpdate=!0},[g,p]),h.useEffect(()=>()=>{r.dispose(),p.dispose()},[r]),h.createElement("primitive",(0,bp.f)({object:o,ref:k},j),h.createElement("primitive",{object:r,attach:"geometry"}),h.createElement("primitive",(0,bp.f)({object:p,attach:"material",color:b,vertexColors:!!c,resolution:[n.width,n.height],linewidth:null!=(m=null!=d?d:e)?m:1,dashed:g,transparent:4===q},j)))}),bT=new i.cE,bU=h.forwardRef(function({start:a=[0,0,0],end:b=[0,0,0],mid:c,segments:d=20,...e},f){let g=h.useRef(null);h.useImperativeHandle(f,()=>g.current);let[j]=h.useState(()=>new i.pN(void 0,void 0,void 0)),k=h.useCallback((a,b,c,d=20)=>(a instanceof i.cE?j.v0.copy(a):j.v0.set(...a),b instanceof i.cE?j.v2.copy(b):j.v2.set(...b),c instanceof i.cE?j.v1.copy(c):Array.isArray(c)?j.v1.set(...c):j.v1.copy(j.v0.clone().add(j.v2.clone().sub(j.v0)).add(bT.set(0,j.v0.y-j.v2.y,0))),j.getPoints(d)),[]);h.useLayoutEffect(()=>{g.current.setPoints=(a,b,c)=>{let d=k(a,b,c);g.current.geometry&&g.current.geometry.setPositions(d.map(a=>a.toArray()).flat())}},[]);let l=h.useMemo(()=>k(a,b,c,d),[a,b,c,d]);return h.createElement(bS,(0,bp.f)({ref:g,points:l},e))});var bV=a.i(69657);let bW={raw:new i.e0(.05,.13,10),ill:new i.Gu(.04,12,10),hands:new i.kG(.07,.07,.07),allergen:new i.R6(.06)},bX=Object.fromEntries(Object.keys(bV.t).map(a=>[a,new i.p$({color:bV.t[a].color,toneMapped:!1,depthTest:!1,transparent:!0})])),bY=new i.p$({color:"#17282b",toneMapped:!1,depthTest:!1,transparent:!0}),bZ=new i.cE(0,1,0),b$=(a,b,c,d)=>new i.cE((1-d)*(1-d)*a[0]+2*(1-d)*d*b[0]+d*d*c[0],(1-d)*(1-d)*a[1]+2*(1-d)*d*b[1]+d*d*c[1],(1-d)*(1-d)*a[2]+2*(1-d)*d*b[2]+d*d*c[2]);function b_({link:a,from:b,to:c}){let e=bV.t[a.kind],f=.35+.12*Math.hypot(c[0]-b[0],c[2]-b[2]),g=[(b[0]+c[0])/2,Math.max(b[1],c[1])+f,(b[2]+c[2])/2],h=[.3,.55,.82].map(a=>{let d=b$(b,g,c,a),e=b$(b,g,c,Math.min(1,a+.02)).sub(d).normalize();return{at:d,turn:new i.as().setFromUnitVectors(bZ,e),u:a}}),j=e.dash?e.dash.split(" ").map(Number):[];return(0,d.jsxs)("group",{children:[(0,d.jsx)(bU,{start:b,end:c,mid:g,color:e.color,lineWidth:"allergen"===a.kind?4:3,dashed:j.length>0,dashSize:j.length?j[0]/40:void 0,gapSize:j.length?j[1]/40:void 0,depthTest:!1,transparent:!0,renderOrder:10,userData:{ghost:!0}}),h.map(({at:b,turn:c,u:e})=>(0,d.jsx)("mesh",{position:b,geometry:bW[a.kind],material:bX[a.kind],quaternion:c,renderOrder:11,userData:{ghost:!0}},e))]})}function b0(){let a=(0,o.f)(a=>a.sim),b=(0,o.f)(a=>a.replayAt),c=(0,h.useMemo)(()=>a?.ended?(0,bV.T)(a):null,[a]);if(!a||!c||null===b)return null;let e=c.links.filter(a=>a.t<=b+1e-9),f=(0,bV.C)(a,c,b);return(0,d.jsxs)("group",{children:[e.map((a,b)=>(0,d.jsx)(b_,{link:a,from:f.get(a.from).at,to:f.get(a.to).at},`${a.from}-${a.to}-${a.kind}-${b}`)),[...f.entries()].map(([a,b])=>(0,d.jsx)("mesh",{position:b.at,material:bY,renderOrder:12,userData:{ghost:!0},children:(0,d.jsx)("sphereGeometry",{args:[.05,12,10]})},a))]})}let b1={x:2.5,z:4.1,yaw:.42,pitch:-.48},b2={x:-.6,z:1.2,yaw:-1.2,pitch:-.16},b3=new i.aV({color:"#d4a083",roughness:.7}),b4=new i.aV({color:"#3f6fd8",roughness:.45}),b5=new i.p$({color:"#c9d6c4",toneMapped:!1}),b6=new i.cE;function b7(){return(0,g.f)(({camera:a,gl:b,size:c})=>{let d=b.domElement.closest("[data-stage]");d&&d.querySelectorAll("[data-anchor]").forEach(b=>{let d=aA.f.get(b.dataset.anchor??"")?.();if(!d||(b6.set(d.x,d.y,d.z).project(a),b6.z>1||b6.x<-1.2||b6.x>1.2||b6.y<-1.2||b6.y>1.2)){b.style.visibility="hidden";return}b.style.transform=`translate(${(b6.x+1)/2*c.width}px, ${(1-b6.y)/2*c.height}px) translate(-50%, -100%)`,b.style.visibility="visible"})}),null}function b8(){let a=(0,h.useRef)(0);return(0,g.f)((b,c)=>{let d=m.J.getState().aim;d?.id==="walkin.thermo"&&d.near?(a.current+=c,a.current>1.4&&(a.current=-999,o.f.getState().glance("walkin.thermo"))):a.current=0}),null}function b9(){let a=(0,h.useRef)(null),b=(0,o.f)(a=>a.snapshot?.carrying?.id??null),c=(0,o.f)(a=>a.snapshot?.task?.kind==="probe"),e=(0,o.f)(a=>!!a.snapshot?.gloved),f=(0,o.f)(a=>a.snapshot?.carrying?a.sim?.foods.get(a.snapshot.carrying.id)?.container??"tub":null),i=(0,o.f)(a=>a.snapshot?.carrying?.name??""),k=(0,h.useMemo)(()=>b&&f?{id:b,name:i,container:f,wand:!1,steaming:!1,place:"hand"}:null,[b,f,i]);(0,h.useEffect)(()=>{a.current?.traverse(a=>{a.raycast=()=>{}})},[k,c,e]),(0,g.f)(({camera:b})=>{let c=a.current;c&&(c.position.copy(b.position),c.quaternion.copy(b.quaternion))});let l=e?b4:b3,m=k?.container==="pot"||k?.container==="case"||k?.container==="pans";return(0,d.jsxs)("group",{ref:a,children:[k&&(0,d.jsxs)("group",{position:[0,m?-.42:-.32,m?-.66:-.56],rotation:[.42,0,0],scale:m?.85:1,children:[(0,d.jsx)(M,{food:k}),(0,d.jsx)(j.j,{s:[.08,.05,.12],p:[m?-.22:-.14,.08,.02],m:l}),(0,d.jsx)(j.j,{s:[.08,.05,.12],p:[m?.22:.14,.08,.02],m:l})]}),c&&(0,d.jsxs)("group",{position:[.2,-.24,-.5],rotation:[.5,-.25,.1],children:[(0,d.jsx)(j.j,{s:[.05,.12,.022],p:[0,0,0],m:j.E.steelDark}),(0,d.jsx)(j.j,{s:[.036,.028,.004],p:[0,.025,.012],m:b5,shadow:!1}),(0,d.jsx)(j.T,{d:.005,h:.14,p:[0,-.13,0],m:j.E.steel,seg:8}),(0,d.jsx)(j.j,{s:[.07,.06,.09],p:[.01,-.02,.04],m:l})]})]})}let ca=new i.p$({color:"#1f8a70",toneMapped:!1}),cb=new i.p$({color:"#1f8a70",transparent:!0,opacity:.35,toneMapped:!1,depthWrite:!1});function cc(){let a=(0,o.f)(a=>{if(null===a.replayAt||!a.sim)return null;let b=a.sim.snapshots[a.replayAt];return b?.you?`${b.you.x},${b.you.z}`:null});if(!a)return null;let[b,c]=a.split(",").map(Number);return(0,d.jsxs)("group",{position:[b,0,c],children:[(0,d.jsx)("mesh",{position:[0,.02,0],rotation:[-Math.PI/2,0,0],material:ca,userData:{ghost:!0},children:(0,d.jsx)("ringGeometry",{args:[.2,.28,28]})}),(0,d.jsx)("mesh",{position:[0,.9,0],material:cb,userData:{ghost:!0},children:(0,d.jsx)("capsuleGeometry",{args:[.16,1.1,4,12]})})]})}a.s(["default",0,function({mode:a="live",frozen:b=!1}){let c=(0,o.f)(a=>!!a.snapshot?.truckHere),g=(0,h.useMemo)(()=>(0,n.q)(c),[c]),i="office"===a;return(0,d.jsxs)(l.f,{background:"#1b2226",children:[(0,d.jsxs)(e.f,{resolution:64,frames:1,environmentIntensity:i?.12:.32,children:[(0,d.jsx)("color",{attach:"background",args:["#3a3d40"]}),(0,d.jsx)(f.f,{form:"rect",intensity:3,color:"#f4f7ff",position:[0,5,0],rotation:[Math.PI/2,0,0],scale:[8,6,1]}),(0,d.jsx)(f.f,{form:"rect",intensity:1,color:"#dfe8ff",position:[7,2,0],rotation:[0,-Math.PI/2,0],scale:[8,3,1]}),(0,d.jsx)(f.f,{form:"rect",intensity:1,color:"#fff1dc",position:[-7,2,0],rotation:[0,Math.PI/2,0],scale:[8,3,1]})]}),(0,d.jsx)(b7,{}),(0,d.jsx)(bo,{dim:i}),(0,d.jsx)(ax,{ringing:i}),!i&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(O,{}),(0,d.jsx)(V,{}),(0,d.jsx)(X,{}),(0,d.jsx)(bb,{fixed:"replay"===a||"still"===a})]}),"live"===a&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(b8,{}),(0,d.jsx)(b9,{}),(0,d.jsx)(k.f,{start:n.n,floor:n.S,blocks:g,frozen:b})]}),"replay"===a&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(b0,{}),(0,d.jsx)(cc,{}),(0,d.jsx)(k.f,{start:b1,seated:!0,sweep:1.2,eye:2.6,frozen:b,fov:80})]}),"still"===a&&(0,d.jsx)(k.f,{start:b2,seated:!0,sweep:.8,frozen:b}),i&&(0,d.jsx)(k.f,{start:n.F,seated:!0,sweep:.9,eye:1.22,frozen:b})]})}],61301)},75906,function(a){a.n(a.i(61301))}]);