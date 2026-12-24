"use strict";(()=>{var Ah=(n,e)=>n?e?10:35:2.5;var Ch=(n=1)=>Math.floor(n/5),Rh=n=>Math.floor(Math.sqrt(Math.max(0,n-6)/4)),Ih=n=>Math.max(0,Math.floor((n-2)/2)),Ph=n=>Math.round(Math.sqrt(4+4*Math.max(0,n-2))-2),Rl=n=>Math.floor(Math.min(100,n)/20),Lh=(n,e)=>1+.006*n+.025*e,Il=3;function Dh(n){return{fee:[80,200,400,600].filter(e=>n>=e).length,popularity:Math.min(18,Math.floor(Math.sqrt(n)*.8))}}var q1=8*3600;var Uh=[3,5,10,15,20,25,30];function Xn(n=1){let e=0;for(;e<Uh.length&&n>=Uh[e];)e++;return e}var Nh=Rh;var mt={standard:{name:"\u6807\u51C6\u73BB\u7483\u7F38",cols:3,rows:2,capacity:[3,5,8,12,16],price:90,factor:1},long:{name:"\u957F\u6761\u751F\u6001\u7F38",cols:7,rows:3,capacity:[6,10,15,22,30],price:430,factor:1.65},cylinder:{name:"\u5706\u67F1\u6C34\u6BCD\u7F38",cols:5,rows:5,capacity:[5,8,11,15,20],price:360,factor:1.4},panorama:{name:"\u5DE8\u578B\u5168\u666F\u7F38",cols:11,rows:4,capacity:[12,19,30,44,60],price:1680,factor:2.9}},yr=Object.keys(mt),br=["\u6728\u8D28\u5C0F\u9C7C\u7F38","\u7CBE\u81F4\u73BB\u7483\u7F38","\u9AD8\u7EA7\u751F\u6001\u7F38","\u8C6A\u534E\u5C55\u793A\u7F38","\u68A6\u5E7B\u6C34\u6676\u7F38"],Yi=["\u661F\u4E91\u7D2B","\u51B0\u5DDD\u84DD","\u7425\u73C0\u91D1"];function mn(n,e=1){return Math.max(mt[n.spec].capacity[n.level-1],n.level+2+Xn(e))}function ho(n){return Math.round([60,320,840,1820][n.level-1]*mt[n.spec].factor)}function Fh(n,e=!1){let t=!n.fleet;t&&(n.fleet={version:1,revision:0,stock:[],active:n.tanks.map((r,a)=>({id:n.tankIds[a],spec:e?a?"cylinder":"long":"standard",level:r.level,light:0})),upgradeXP:n.tanks.reduce((r,a)=>r+(a.level-1)*12,0)});let i=n.fleet;if(i.version!==1||!Number.isSafeInteger(i.revision)||i.revision<0||!Number.isSafeInteger(i.upgradeXP)||i.upgradeXP<0||!Array.isArray(i.active)||!Array.isArray(i.stock)||i.active.length!==n.tanks.length)throw Error("\u5C55\u7F38\u8D44\u4EA7\u7248\u672C\u6216\u6570\u91CF\u5F02\u5E38");let s=new Set;for(let[r,a]of[...i.active,...i.stock].entries()){if(!a||typeof a.id!="string"||!/^T\d+$/.test(a.id)||s.has(a.id)||!yr.includes(a.spec)||!Number.isInteger(a.level)||a.level<1||a.level>(t?3:5)||!Number.isInteger(a.light)||!Yi[a.light])throw Error("\u5C55\u7F38\u7F16\u53F7\u3001\u89C4\u683C\u6216\u7B49\u7EA7\u5F02\u5E38");if(r<n.tanks.length&&(a.id!==n.tankIds[r]||a.level!==n.tanks[r].level))throw Error("\u5C55\u7F38\u8D44\u4EA7\u4E0E\u5C55\u4F4D\u4E0D\u5339\u914D");s.add(a.id)}}var qn=n=>(n-14)*.73,Tn=n=>-1.92+n*.74;function Es(n,e,t){let{cols:i,rows:s}=mt[e.spec],r=e.spec==="cylinder";return{index:t,x:qn(n.col),z:Tn(n.row-(s-1)/2),w:i*.73-.25,d:r?i*.73-.25:s*.74-.25,h:1.43+.26*e.level+.24*(s-2)+(r?.5:0),focus:r?5:2,asset:e}}function Nd(n,e){let{cols:t,rows:i}=mt[e.spec],s=(t-1)/2;return{left:n.col-s,right:n.col+s,top:n.row-i+1,bottom:n.row}}function uo(n,e){let t=(mt[e.spec].cols-1)/2,i=t>=3?2:1;return Array.from({length:2*Math.floor(t/i)+1},(s,r)=>n.col+i*(r-Math.floor(t/i)))}function fo(n,e,t,i,s,r){let{left:a,right:o,top:c,bottom:l}=Nd(n,e);if(!Number.isInteger(n.row)||!Number.isInteger(n.col)||a<0||o>28||c<1||l>t-2||l<3)throw Error(e.id+" \u8D8A\u754C\uFF0C\u8BF7\u7ED9\u4E3B\u7F38\u548C\u51FA\u5165\u53E3\u7559\u51FA\u901A\u9053");for(let u=c;u<=l;u++)for(let d=a;d<=o;d++){let f=u*29+d,p=i*2e3+f;if(s.has(p))throw Error(e.id+" \u4E0E\u5176\u4ED6\u5C55\u7F38\u91CD\u53E0");if(r.has(f))throw Error(e.id+" \u4E0E\u5BB6\u5177\u91CD\u53E0");s.add(p)}}function Xe(n,e,t,i,s,r,a,o,c,l,u,d){return{name:n,alt:e,zones:t,speed:i,lane:s,weight:r,points:a,rate:o,coast:c,lift:l,colors:u.split(" ").map(f=>"#"+f),habit:d}}var Yn=[Xe("\u9E92\u9E9F\u9C7C","\u9752\u74F7",[1],22,485,7,315,9.8,.66,.54,"143874 17bfb0 ff9c26 ffed92","\u6247\u52A8\u80F8\u9CCD\u8D34\u7901\u524D\u884C\uFF0C\u505C\u4E0B\u6765\u5544\u98DF\u5C0F\u866B\u3002"),Xe("\u90A6\u76D6\u5929\u7AFA\u9CB7","\u9ED1\u91D1",[1,2],30,360,10,230,6.3,.51,.39,"172444 a3c4db 222749 fffff5","\u5728\u679D\u72B6\u73CA\u745A\u95F4\u7FA4\u6E38\uFF0C\u5E38\u5F20\u5F00\u957F\u9CCD\u60AC\u505C\u3002"),Xe("\u7687\u5E1D\u795E\u4ED9","\u84DD\u7130",[1],39,335,4,360,6.7,.28,.62,"1b237e 236bc5 ffd845 fff7bb","\u5728\u7901\u58C1\u5916\u6CBF\u5DE1\u6E38\uFF0C\u8F6C\u5F2F\u65F6\u4FA7\u8EAB\u9732\u51FA\u91D1\u7EB9\u3002"),Xe("\u957F\u543B\u8776\u9C7C","\u674F\u96EA",[0,1],28,436,11,205,7.7,.43,.78,"af5814 ffbd21 182448 fffbc7","\u7EC6\u957F\u7684\u543B\u7528\u6765\u63A2\u53D6\u7901\u7F1D\u91CC\u7684\u98DF\u7269\u3002"),Xe("\u6708\u4EAE\u9686\u5934\u9C7C","\u6843\u91D1",[2],61,307,12,250,10.5,.57,.96,"00607d 24dbb2 f8418d c6ff75","\u5728\u6D77\u8349\u95F4\u5FEB\u901F\u7A7F\u68AD\uFF0C\u6362\u5411\u65F6\u6708\u7259\u5C3E\u53D1\u529B\u3002"),Xe("\u9EC4\u7BB1\u9C80","\u8393\u51BB",[0],19,432,12,240,14.2,.38,.56,"bb6617 ffd034 562b43 fff5a4","\u9760\u7EC6\u5C0F\u7684\u9CCD\u5212\u6C34\uFF0C\u8F6C\u5F2F\u65F6\u8EAB\u4F53\u4ECD\u5F88\u7A33\u5B9A\u3002"),Xe("\u6781\u5149\u9F99\u9CA4","\u7EEF\u4E91",[2],33,290,2,400,4.6,.34,1.1,"422584 8172ee 63fff1 fff5cb","\u5E7B\u60F3\u751F\u7269\uFF0C\u957F\u5C3E\u968F\u8EAB\u4F53\u8D77\u4F0F\u62D6\u51FA\u4E24\u9053\u6D41\u5149\u3002"),Xe("\u84DD\u67AA\u9C7C","\u91D1\u950B",[0],83,186,3,360,8.3,.79,.23,"0b3270 1487cf 48ccfe e7ffff","\u6CBF\u5F00\u9614\u6C34\u9762\u75BE\u9A70\uFF0C\u51FA\u529B\u540E\u6536\u9CCD\u6ED1\u884C\u3002"),Xe("\u7FFB\u8F66\u9C7C","\u871C\u6708",[0],18,244,4,350,2.8,.32,.44,"284568 789db5 45647a e1f7ff","\u80CC\u9CCD\u548C\u81C0\u9CCD\u534F\u540C\u5212\u6C34\uFF0C\u5E38\u5728\u4E0A\u5C42\u7F13\u7F13\u6F02\u6E38\u3002"),Xe("\u8C79\u7EB9\u9CA8","\u767D\u6C99",[0,2],43,484,4,365,4.3,.25,.42,"514059 c99865 3e3046 ffe8b8","\u6CBF\u6C99\u5730\u5DE1\u6E38\uFF0C\u6210\u5BF9\u80CC\u9CCD\u968F\u8EAF\u5E72\u5E73\u7A33\u6446\u52A8\u3002"),Xe("\u7687\u5E26\u9C7C","\u971C\u7EA2",[2],25,412,2,400,3.8,.15,1.32,"465995 b5dceb ff474f fdfbef","\u7EA2\u8272\u9CCD\u51A0\u968F\u6D41\u98D8\u52A8\uFF0C\u80CC\u9CCD\u4F20\u9012\u8FDE\u7EED\u6CE2\u7EB9\u3002"),Xe("\u96EA\u82B1\u6D77\u9CDD","\u7FE0\u7389",[1],31,510,7,285,5.6,.67,.69,"161935 484672 ffc426 fffff1","\u8EAB\u4F53\u4ECE\u5934\u81F3\u5C3E\u5448\u6CE2\u6D6A\u5F62\uFF0C\u5728\u77F3\u7F1D\u95F4\u6F5C\u884C\u3002"),Xe("\u8760\u9CBC","\u767D\u591C",[0],36,314,3,390,2.6,.44,1.03,"071f4b 255993 64bcdc e4ffff","\u5BBD\u5927\u7684\u80F8\u9CCD\u50CF\u53CC\u7FFC\u4E00\u6837\u8D77\u4F0F\uFF0C\u8FCE\u6D41\u6EE4\u98DF\u3002"),Xe("\u661F\u6CB3\u9B5F","\u665A\u971E",[2],27,477,2,395,3.4,.21,.47,"341453 6935a7 e071e6 99ffff","\u5E7B\u60F3\u751F\u7269\uFF0C\u76D8\u7F18\u6CDB\u8D77\u7EC6\u6CE2\uFF0C\u957F\u5C3E\u62D6\u7740\u661F\u6591\u3002"),Xe("\u864E\u5C3E\u6D77\u9A6C","\u73CA\u745A",[0,2],12,416,9,255,13.1,.36,.94,"a44628 f5a235 853c37 ffeda1","\u5377\u5C3E\u6500\u9644\u6D77\u8349\uFF0C\u80CC\u9CCD\u6025\u632F\uFF0C\u76F4\u7ACB\u7740\u5347\u964D\u3002"),Xe("\u53F6\u6D77\u9F99","\u67AB\u7EA2",[2],14,367,4,355,5.3,.58,1.06,"35613e 8dbd42 edaf40 f8faae","\u53F6\u72B6\u9644\u80A2\u968F\u6C34\u6D41\u6446\u52A8\uFF0C\u85CF\u8EAB\u5728\u85FB\u4E1B\u4E2D\u3002"),Xe("\u6591\u7EB9\u4E4C\u8D3C","\u58A8\u84DD",[2],34,395,8,270,6.1,.49,.76,"6f315f bf738b 783e64 ffe4b9","\u88D9\u8FB9\u9CCD\u6380\u8D77\u7EC6\u6D6A\uFF0C\u89E6\u8155\u5728\u8EAB\u4F53\u4E0B\u65B9\u8212\u5C55\u3002"),Xe("\u84DD\u73AF\u7AE0\u9C7C","\u91D1\u73AF",[1],17,497,4,355,4.9,.71,.48,"8d351e ff9038 1662ff a7fafa","\u516B\u6761\u8155\u8DB3\u4F9D\u6B21\u8737\u66F2\uFF0C\u53D7\u60CA\u65F6\u84DD\u73AF\u66F4\u52A0\u9192\u76EE\u3002"),Xe("\u8424\u706B\u9C7F","\u6D41\u8424",[2],49,255,6,325,7.6,.82,1.19,"2f257a 8653be 36daff d6ffff","\u5916\u5957\u819C\u6536\u7F29\u540E\u55B7\u5C04\u524D\u8FDB\uFF0C\u8155\u5C16\u6CDB\u7740\u51B7\u5149\u3002"),Xe("\u9E66\u9E49\u87BA","\u58A8\u7389",[1],13,417,3,375,2.4,.57,.67,"943327 f9d7a5 c25a36 fffae4","\u4F9D\u9760\u58F3\u5185\u6C14\u5BA4\u8C03\u8282\u6D6E\u529B\uFF0C\u89E6\u987B\u8F7B\u8F7B\u63A2\u52A8\u3002"),Xe("\u7EFF\u6D77\u9F9F","\u73B3\u91D1",[0,2],26,266,5,335,2.9,.62,1.23,"14464d 56ac68 c6ab46 fbf8b8","\u524D\u9CCD\u5212\u51FA\u5927\u5F27\u7EBF\uFF0C\u63A5\u7740\u8212\u5C55\u8EAB\u4F53\u957F\u8DDD\u79BB\u6ED1\u884C\u3002"),Xe("\u661F\u4E91\u6C34\u6BCD","\u6D41\u971E",[2],11,318,3,390,2.25,.46,1.22,"6230ad 9f66ff ff84dc b6ffff","\u5E7B\u60F3\u751F\u7269\uFF0C\u4F1E\u7F18\u9010\u6B21\u95EA\u4EAE\uFF0C\u957F\u89E6\u987B\u62D6\u51FA\u661F\u5149\u3002"),Xe("\u6D77\u6708\u6C34\u6BCD","\u6843\u96FE",[0,1],9,316,10,210,3.05,.38,.8,"256aa3 65d8ff e2baff e4ffff","\u900F\u660E\u4F1E\u4F53\u4E00\u6536\u4E00\u653E\uFF0C\u56DB\u679A\u82B1\u74E3\u82E5\u9690\u82E5\u73B0\u3002"),Xe("\u86CB\u9EC4\u6C34\u6BCD","\u871C\u67DA",[0],13,264,7,285,3.7,.48,.65,"ae7731 ffc935 9c60cf fff8c1","\u91D1\u8272\u4F1E\u9876\u5FAE\u5FAE\u51F8\u8D77\uFF0C\u77ED\u8155\u50CF\u82B1\u7403\u822C\u6447\u66F3\u3002"),Xe("\u767D\u80CC\u6E05\u6D01\u867E","\u8584\u8377",[1],24,504,12,190,11.8,.71,.63,"ae2a33 f64e36 ffad43 ffffe8","\u4E24\u6839\u957F\u89E6\u987B\u63A2\u5411\u524D\u65B9\uFF0C\u8179\u90E8\u5F2F\u66F2\u540E\u5F39\u9000\u3002"),Xe("\u96C0\u5C3E\u87B3\u8782\u867E","\u8D64\u8679",[1,2],28,512,6,315,9.6,.83,.55,"064457 12b595 ed4463 ffe064","\u590D\u773C\u72EC\u7ACB\u8F6C\u52A8\uFF0C\u63A0\u8DB3\u7A81\u7136\u5F39\u51FA\u53C8\u6536\u56DE\u3002"),Xe("\u9526\u7EE3\u9F99\u867E","\u51B0\u84DD",[1],17,552,5,350,6.5,.48,.32,"293264 337a8b ff6935 fff0a9","\u62AB\u7740\u6591\u9A73\u7532\u58F3\uFF0C\u6CBF\u5CA9\u9762\u7F13\u6B65\u641C\u7D22\u98DF\u7269\u3002"),Xe("\u62DB\u6F6E\u87F9","\u4E39\u971E",[0],24,551,12,200,9.1,.81,.22,"8d3424 eb6835 ffb529 fff4c5","\u6A2A\u5411\u5C0F\u8DD1\uFF0C\u505C\u6B65\u65F6\u4F1A\u4E3E\u8D77\u4E00\u53EA\u5DE8\u5927\u7684\u87AF\u3002"),Xe("\u84DD\u82B1\u87F9","\u77F3\u69B4",[0,2],32,520,9,245,8.6,.63,.3,"194977 298ccb 35daca ffe492","\u6241\u5E73\u7684\u540E\u8DB3\u5982\u5C0F\u6868\uFF0C\u4EA4\u66FF\u5212\u52A8\u8D34\u5E95\u6A2A\u884C\u3002"),Xe("\u5BC4\u5C45\u87F9","\u7D2B\u6676",[1],13,551,10,225,7.4,.6,.18,"873536 ef5846 c68959 fff09c","\u80CC\u7740\u87BA\u58F3\u8D70\u8D70\u505C\u505C\uFF0C\u773C\u67C4\u4F1A\u7F29\u8FDB\u58F3\u53E3\u3002"),Xe("\u65E5\u8F6E\u6247\u8D1D","\u73AB\u7470",[0],10,550,11,200,3.6,.82,.27,"ac4140 ff9162 ffc04a fff2cd","\u6247\u5F62\u53CC\u58F3\u5FEB\u901F\u95ED\u5408\uFF0C\u55B7\u6C34\u5411\u524D\u77ED\u8DF3\u3002"),Xe("\u7817\u78F2","\u9752\u7130",[1],0,550,4,370,1.56,.1,0,"265087 12b9c2 4831af fff5d0","\u56FA\u5B9A\u5728\u7901\u5E8A\u4E0A\uFF0C\u6CE2\u6D6A\u72B6\u5916\u5957\u819C\u7F13\u7F13\u8212\u5F20\u3002"),Xe("\u73CD\u73E0\u8D1D","\u9ED1\u73CD\u73E0",[2],0,550,7,310,1.32,.21,0,"43385f 926aba f4abc5 fff7ec","\u5728\u6D77\u5E95\u5F00\u5408\u8D1D\u58F3\uFF0C\u73E0\u5149\u4ECE\u5185\u58C1\u95F4\u900F\u51FA\u3002"),Xe("\u7EA2\u6D77\u661F","\u975B\u661F",[0,1],5,551,12,180,2.2,.29,.1,"a52b3f ee5045 ff9a36 fff0aa","\u4F9D\u9760\u7BA1\u8DB3\u7F13\u6162\u722C\u884C\uFF0C\u4E94\u6761\u8155\u5C16\u8F6E\u6D41\u62AC\u8D77\u3002"),Xe("\u84DD\u9F99\u6D77\u86DE\u8753","\u70C8\u9633",[0],12,175,5,345,4.1,.39,.83,"18226d 3586ee 42ccff f2fdff","\u6F02\u6D6E\u5728\u6C34\u9762\u4E0B\u65B9\uFF0C\u6307\u72B6\u7A81\u8D77\u968F\u6CE2\u5C55\u5F00\u3002"),Xe("\u6D77\u5154","\u6A31\u96EA",[2],7,550,7,280,2.7,.46,.15,"625581 ede2d0 352c53 ffffff","\u89E6\u89D2\u8F7B\u8F7B\u8BD5\u63A2\uFF0C\u8179\u8DB3\u7528\u8FDE\u7EED\u7684\u5C0F\u6CE2\u7F13\u884C\u3002")],ti=n=>n===29||n>=38&&n!==46,As=n=>n===43||n===44;var ni=[{name:"\u5C0F\u4E11\u9C7C",alt:"\u96EA\u7ED2",zones:[0,1],speed:36,lane:392,habit:"\u559C\u6B22\u5728\u73CA\u745A\u9644\u8FD1\u7ED3\u4F34\uFF0C\u77ED\u8DDD\u79BB\u6765\u56DE\u7A7F\u68AD\u3002"},{name:"\u84DD\u5012\u540A",alt:"\u6781\u5149",zones:[0,1],speed:49,lane:295,habit:"\u5E38\u5728\u4E2D\u5C42\u5DE1\u6E38\uFF0C\u9047\u5230\u540C\u4F34\u4F1A\u8C03\u6574\u65B9\u5411\u8DDF\u968F\u3002"},{name:"\u9EC4\u91D1\u8776\u9C7C",alt:"\u6708\u767D",zones:[0,1],speed:32,lane:421,habit:"\u5BBD\u80CC\u9CCD\u968F\u6C34\u6D41\u8F7B\u6446\uFF0C\u559C\u6B22\u7F13\u6162\u5DE1\u89C6\u7901\u77F3\u3002"},{name:"\u7D2B\u62DF\u96C0\u9CB7",alt:"\u843D\u65E5",zones:[1,2],speed:56,lane:468,habit:"\u504F\u7231\u4F4E\u5904\u7684\u5CA9\u7F1D\uFF0C\u53D7\u60CA\u65F6\u4F1A\u7A81\u7136\u52A0\u901F\u3002"},{name:"\u98DE\u9C7C",alt:"\u661F\u6CB3",zones:[0],speed:44,lane:162,habit:"\u8D34\u8FD1\u6C34\u9762\u84C4\u529B\uFF0C\u5C55\u5F00\u80F8\u9CCD\u8DC3\u51FA\u6C34\u9762\u6ED1\u7FD4\u3002"},{name:"\u7EA2\u6D77\u91D1\u9C7C",alt:"\u6843\u971C",zones:[0,2],speed:46,lane:340,habit:"\u4E60\u60EF\u5728\u6C34\u6D41\u4E2D\u4E0A\u4E0B\u6446\u52A8\uFF0C\u5E38\u4E0E\u540C\u4F34\u540C\u884C\u3002"},{name:"\u65D7\u9570\u9C7C",alt:"\u91D1\u7F15",zones:[1],speed:31,lane:330,habit:"\u80CC\u9CCD\u62D6\u7740\u957F\u957F\u7684\u98D8\u5E26\uFF0C\u5E38\u5728\u7901\u9876\u7ED3\u4F34\u7ED5\u884C\u3002"},{name:"\u6591\u70B9\u9C80",alt:"\u871C\u7CD6",zones:[0,2],speed:23,lane:454,habit:"\u9760\u5C0F\u9CCD\u5FEB\u901F\u5212\u6C34\uFF0C\u5E38\u5728\u6C99\u5E8A\u4E0A\u65B9\u60AC\u505C\u3002"},{name:"\u72EE\u5B50\u9C7C",alt:"\u51B0\u7130",zones:[1],speed:24,lane:480,habit:"\u80CC\u523A\u5448\u6247\u5F62\u5C55\u5F00\uFF0C\u6CBF\u73CA\u745A\u8FB9\u7F18\u6162\u6162\u6ED1\u884C\u3002"},{name:"\u7EFF\u9E66\u5634\u9C7C",alt:"\u7FE1\u7FE0",zones:[1,2],speed:40,lane:406,habit:"\u504F\u7231\u7901\u77F3\u4E0B\u5C42\uFF0C\u6E38\u52A8\u65F6\u4F1A\u4E0D\u65F6\u4F4E\u5934\u63A2\u770B\u3002"},{name:"\u94F6\u68AD\u9C7C",alt:"\u5E7D\u84DD",zones:[2],speed:73,lane:230,habit:"\u4F53\u5F62\u7EC6\u957F\uFF0C\u5E38\u5728\u8349\u4E1B\u4E0A\u65B9\u6CBF\u76F4\u7EBF\u5FEB\u901F\u63A0\u8FC7\u3002"},{name:"\u706B\u7130\u4ED9\u9C7C",alt:"\u7409\u7483",zones:[2],speed:43,lane:352,habit:"\u559C\u6B22\u5728\u6C34\u8349\u95F4\u7A7F\u884C\uFF0C\u6E38\u52A8\u65F6\u9891\u7E41\u53D8\u6362\u9AD8\u5EA6\u3002"},...Yn],Nt=ni.length,Ct=n=>n%Nt,Fd=["\u539F\u751F\u8272","\u5F02\u8272","\u95EA\u8000\u8272","\u5E7B\u5F69\u8272"],Oh=["#89efce","#b9adff","#ffda72","#ff9ddd"],Mr=n=>Math.floor(n/Nt),po=n=>Fd[Mr(n)],En=[...ni.map(n=>n.name),...ni.map(n=>n.alt+"\xB7"+n.name),...ni.map(n=>"\u95EA\u8000\xB7"+n.name),...ni.map(n=>"\u5E7B\u5F69\xB7"+n.name)];function Bh(n){let e=n.catalogSize??(n.stock.length<=24?12:Nt),t=i=>i>=e?i-e+Nt:i;if(e<Nt){let i=Array(En.length).fill(0);n.stock.forEach((s,r)=>i[t(r)]=s),n.stock=i;for(let s of n.exhibits??[])s.residents=s.residents.map(t);if(n.best){let s=Array(En.length).fill(null);n.best.forEach((r,a)=>{r&&(s[t(a)]={...r,id:t(r.id)})}),n.best=s}if(n.heldScores&&(n.heldScores=Object.fromEntries(Object.entries(n.heldScores).map(([s,r])=>[t(+s),r]))),n.pending&&(n.pending={...n.pending,id:t(n.pending.id)}),n.brood){n.brood.parents=n.brood.parents.map(t);for(let s of n.brood.children)s.id=t(s.id)}}return n.catalogSize=Nt,n.stock=En.map((i,s)=>n.stock[s]??0),n.best&&(n.best=En.map((i,s)=>n.best[s]??null)),n}var mo=[{at:1,name:"\u6D77\u98CE\u5927\u5385",title:"\u6D77\u8FB9\u5C0F\u9C7C\u9986",tank:"\u6D77\u84DD\u7F38",light:"#63edff",dark:"#11658e"},{at:5,name:"\u73CA\u745A\u82B1\u56ED",title:"\u4EBA\u6C14\u6C34\u65CF\u9986",tank:"\u7EEF\u73CA\u745A\u7F38",light:"#ffad92",dark:"#a54360"},{at:10,name:"\u7FE1\u7FE0\u85FB\u6797",title:"\u6D77\u6D0B\u63A2\u7D22\u9986",tank:"\u7FE1\u7FE0\u7F38",light:"#80ffd2",dark:"#127765"},{at:15,name:"\u6708\u5149\u6C34\u6BCD\u5385",title:"\u73CD\u7A00\u9C7C\u7C7B\u9986",tank:"\u6708\u6676\u7F38",light:"#dabaff",dark:"#6141aa"},{at:20,name:"\u6DF1\u6D77\u9057\u8FF9",title:"\u6D77\u6D0B\u535A\u7269\u9986",tank:"\u6C89\u91D1\u7F38",light:"#ffd26b",dark:"#98612e"},{at:30,name:"\u6781\u5149\u9CB8\u6E7E",title:"\u68A6\u5E7B\u6D77\u6D0B\u4E16\u754C",tank:"\u6781\u5149\u7F38",light:"#99ffff",dark:"#3856c4"}];var An=n=>mo.filter(e=>e.at<=n).length,kh=Ch;var Zi=29,Cn=(n,e)=>n+e*Zi,Cs=n=>n>=3&&n<6;function Pl(n){let e=Cn(n.col,n.row);return Cs(n.kind)?[e-1,e,e+1]:[e]}function zh(n){return new Set(n.flatMap(Pl))}function gt(n,e){if(!n)throw Error(e)}var Et=(n,e=Number.MAX_SAFE_INTEGER,t=0)=>Number.isSafeInteger(n)&&n>=t&&n<=e;function go(n,e=!1){gt(n,"\u672A\u53D1\u73B0\u540C\u6E90\u5B58\u6863\uFF0C\u8BF7\u5BFC\u5165 JSON \u6216\u4F53\u9A8C\u793A\u4F8B\u9986");let t;try{t=JSON.parse(n)}catch{throw Error("JSON \u635F\u574F\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u51FA")}gt(t&&typeof t=="object","\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u9986\u85CF");let i=t.version;gt((i===void 0||i===1)&&[void 0,12,48].includes(t.catalogSize),"\u4E0D\u652F\u6301\u7684\u5B58\u6863\u7248\u672C"),gt(Et(t.coins)&&Array.isArray(t.stock)&&t.stock.length<=192&&t.stock.every(p=>Et(p,1e6)),"\u91D1\u5E01\u6216\u5E93\u5B58\u5F02\u5E38"),gt(Array.isArray(t.tanks)&&t.tanks.length<=500&&Array.isArray(t.exhibits)&&t.exhibits.length===t.tanks.length,"\u5C55\u7F38\u4E0E\u5C45\u6C11\u5217\u8868\u4E0D\u5339\u914D\uFF0C\u8BF7\u4ECE\u539F\u7248\u91CD\u65B0\u5BFC\u51FA");let s=[];(t.catalogSize??(t.stock.length<=24?12:48))===12&&(gt(!t.individuals?.length&&t.stock.length<=24,"\u65E7\u7248\u7269\u79CD\u8868\u4E0E\u4E2A\u4F53\u6863\u6848\u4E0D\u5339\u914D"),s.push("\u5DF2\u6309\u65E7\u8868\u8F6C\u6362\u5F02\u8272\u7F16\u53F7")),Bh(t),t.rank??=1,t.wing??=0,t.tickets??=0,t.photos??=0,gt(Et(t.rank,30,1)&&Et(t.wing,An(t.rank)-1),"\u5C55\u5385\u7B49\u7EA7\u5F02\u5E38");for(let p of[t.tickets,t.photos,t.press??0,t.decorBuzz??0,t.rests??0,t.premium??0,t.starPhotos??0,t.decorIncome??0])gt(Et(p),"\u7ECF\u8425\u7EDF\u8BA1\u5F02\u5E38");let a=10+5*Xn(t.rank);t.tankIds??=t.tanks.map((p,x)=>"T"+(x+1)),gt(Array.isArray(t.tankIds)&&t.tankIds.length===t.tanks.length&&t.tankIds.every(p=>typeof p=="string"&&/^T[0-9]+$/.test(p))&&new Set(t.tankIds).size===t.tanks.length,"\u5C55\u7F38\u7F16\u53F7\u5F02\u5E38"),Fh(t,e);let o=!t.individuals;t.individuals??=[],gt(Array.isArray(t.individuals),"\u4E2A\u4F53\u5217\u8868\u635F\u574F");let c=new Map(t.individuals.map(p=>[p.uid,p])),l=1;for(let p of t.individuals)gt(Et(p.uid,1e9,1)&&Et(p.kind,191)&&Et(p.score,1e3)&&c.get(p.uid)===p,"\u91CD\u590D\u6216\u635F\u574F\u7684\u4E2A\u4F53\u7F16\u53F7 "+p.uid),l=Math.max(l,p.uid+1);let u=new Set,d=new Set,f=new Set(t.exhibits.flatMap(p=>p.uids??[]));if(t.tanks.forEach((p,x)=>{let v=p.wing??0,g=t.tankIds[x],h=t.exhibits[x];t.wide||(p.col+=8),gt(Et(v,An(t.rank)-1)&&Et(p.col,27,1)&&Et(p.row,a-2,3)&&Et(p.level,5,1),g+" \u8D8A\u754C\u6216\u7B49\u7EA7\u65E0\u6548"),fo(p,t.fleet.active[x],a,v,d,new Set),h.decor??=[],h.scores??=[],h.uids??=[],gt(Array.isArray(h.decor)&&h.decor.length<=500&&h.decor.every(m=>Et(m.kind,5)&&[m.x,m.y,m.size].every(Number.isFinite)&&m.x>=0&&m.x<=1&&m.y>=0&&m.y<=1&&m.size>0&&m.size<=3),g+" \u9020\u666F\u5F02\u5E38"),gt(Array.isArray(h.residents)&&Array.isArray(h.scores)&&Array.isArray(h.uids)&&h.scores.length<=h.residents.length&&h.uids.length<=h.residents.length,g+" \u4E2A\u4F53\u6761\u76EE\u6570\u91CF\u5F02\u5E38"),h.residents.length>mn(t.fleet.active[x],t.rank)&&s.push(g+" \u8D85\u5BB9\uFF0C\u5DF2\u5B8C\u6574\u4FDD\u7559"),h.residents.forEach((m,y)=>{let _=h.uids[y],M=h.scores[y]??c.get(_)?.score??0;gt(Et(m,191)&&Et(M,1e3),g+" \u7269\u79CD\u6216\u8BC4\u5206\u5F02\u5E38");let w=c.get(_);if(_==null){let T=t.individuals.filter(E=>!f.has(E.uid)&&!u.has(E.uid)&&E.kind===m&&E.score===M);for(gt(T.length<=1,g+" \u7F3A\u5931 UID\uFF0C\u5B58\u5728\u591A\u4E2A\u76F8\u540C\u4E2A\u4F53");f.has(l);)l++;w=T[0]??{uid:l++,kind:m,score:M,source:"\u65E7\u6863\u8FC1\u5165"},s.push(g+" \u7B2C "+(y+1)+" \u4F4D\u6620\u5C04\u81F3 #"+w.uid)}else gt(Et(_,1e9,1)&&!u.has(_),g+" \u91CD\u590D\u6216\u65E0\u6548 UID "+_);w||(gt(o,g+" \u627E\u4E0D\u5230\u4E2A\u4F53 #"+_),w={uid:_,kind:m,score:M,source:"\u65E7\u6863\u8FC1\u5165"}),gt(w.kind===m&&w.score===M,g+" \u4E2A\u4F53\u4E0E\u6863\u6848\u4E0D\u7B26 #"+w.uid),c.has(w.uid)||(t.individuals.push(w),c.set(w.uid,w)),u.add(w.uid),h.uids[y]=w.uid,h.scores[y]=M})}),o){let p=t.stock.slice();for(let x of[0,2,1,0,1,2])p[x]++;for(let x of t.individuals)p[x.kind]--;gt(p.reduce((x,v)=>x+Math.max(v,0),0)<1e5,"\u5E93\u5B58\u5F02\u5E38"),p.forEach((x,v)=>{for(let g=0;g<x;g++){for(;c.has(l);)l++;t.individuals.push({uid:l++,kind:v,score:t.heldScores?.[v]?.[g]??0,source:"\u65E7\u6863\u8FC1\u5165"})}})}t.wide=!0;for(let[p,x]of Object.entries(t.rooms??{})){gt(Et(+p,An(t.rank)-1)&&x&&Array.isArray(x.items)&&x.tiles,"\u88C5\u4FEE\u8BB0\u5F55\u5F02\u5E38");for(let v of x.items){gt(Et(v.kind,8)&&Et(v.col,28)&&Et(v.row,a),"\u5BB6\u5177\u8D8A\u754C");for(let g of Pl(v)){let h=+p*2e3+g;gt(!d.has(h)&&Math.floor(g/29)===v.row,"\u7B2C "+(+p+1)+" \u5385\u5BB6\u5177\u91CD\u53E0\u6216\u8D8A\u754C"),d.add(h)}}}return{save:t,notes:s,count:u.size,reserve:t.individuals.length-u.size}}var Rs=n=>({x:qn(n%29),z:Tn(Math.floor(n/29))});function ii(n,e){let t=n.wing??0,i=10+(e?0:5*Xn(n.rank)),s=Tn(i),r=s-5.48+.95,a=n.rooms?.[t]?.items??[],o=zh(a),c=n.tanks.flatMap((h,m)=>(h.wing??0)===t?[Es(h,n.fleet.active[m],m)]:[]),l=[12,14,16].map(h=>({cell:Cn(h,0),index:-1,angle:Math.PI})),u=[],d=new Set,f=new Set;for(let h of c){let m=n.tanks[h.index];fo(m,h.asset,i,0,d,o);for(let y of uo(m,h.asset)){let _=Cn(y,m.row+1);if(f.has(_))throw Error("\u89C2\u8D4F\u70B9\u91CD\u53E0\uFF0C\u8BF7\u9519\u5F00\u5C55\u7F38");f.add(_),n.exhibits[h.index].residents.length&&l.push({cell:_,index:h.index,angle:Math.PI+(y-m.col)*.142})}}for(let h of d)o.add(h);for(let h of[-1,1]){let m=14+h*9;u.push({cell:Cn(m,i),index:-2,angle:Math.PI,seat:{x:qn(m),z:s+1.08}})}for(let h of a)Cs(h.kind)&&u.push({cell:Cn(h.col,h.row+1),index:-2,angle:0,seat:{x:qn(h.col),z:Tn(h.row)}});let p=Cn(12,i),x=Cn(18,i);function v(h,m,y){if(o.has(h)||o.has(m))return null;let _=new Int32Array(29*(i+1)).fill(-1),M=[h];_[h]=h;for(let w of M){if(w===m){let T=[];for(let E=m;E!==h;E=_[E])T.push(E);return T.reverse()}for(let T of[w-29,w+29,w-1,w+1])_[T]!==-1||T!==m&&y?.has(T)||o.has(T)||Math.abs(w%29-T%29)>1||(_[T]=w,M.push(T))}return null}if([x,...f,...l.map(h=>h.cell),...u.map(h=>h.cell)].filter(h=>!v(p,h)).length)throw Error("\u5C55\u5385 "+(t+1)+" \u901A\u9053\u88AB\u963B\u65AD\uFF0C\u8BF7\u907F\u5F00\u89C2\u8D4F\u70B9\u4E0E\u5EA7\u4F4D");return{tanks:c,seats:u,stops:l,items:a,front:s,extra:r,entrance:p,exit:x,route:v,blocked:o,last:i}}function Od(n,e=1){let t=n?.items??[],i=10+5*Xn(e),s=(m,y)=>n?.tiles[Cn(m,y)]??n?.base??0,r=0,a=new Set,o=[];for(let m=0;m<i;m++)for(let y=0;y<Zi;y++){let _=s(y,m);_&&(r++,a.add(_),y%5===2&&m%4===2&&o.push({col:y,row:m,weight:1}))}if(r&&!o.length){let m=Number(Object.keys(n.tiles).find(y=>n.tiles[+y]>0));Number.isFinite(m)&&o.push({col:m%Zi,row:Math.floor(m/Zi),weight:1})}let c=r?Math.min(16,Math.ceil(12*r/(Zi*i))+Math.min(4,(a.size-1)*2)):0,l=m=>{let y=t.filter(_=>Math.floor(_.kind/3)===m);return Math.min(18,new Set(y.map(_=>_.kind)).size*4+Math.min(6,y.length*2))},u=l(0),d=l(1),f=l(2),p=t.filter(m=>m.kind>=6),x=t.filter(m=>m.kind<3),v=0;for(let m of t){if(Cs(m.kind))continue;let y=(m.kind<3?p:x).some(_=>(m.col-_.col)**2+(m.row-_.row)**2<=16);y&&m.kind<3&&v++,o.push({col:m.col,row:m.row,weight:3+(y?5:0)+(s(m.col,m.row)?1:0)})}let g=Math.min(30,Math.min(v,p.length)*8+(d&&f&&u?6:0));return{score:c+u+d+f+g,flooring:c,greenery:u,comfort:d,lighting:f,harmony:g,spots:o}}function Ll(n){let e=Array.from({length:An(n.rank??1)},(i,s)=>Od(n.rooms?.[s],n.rank)),t=e.reduce((i,s)=>i+s.score,0);return{rooms:e,points:t,...Dh(t)}}var Bd=[[30,24,14,0,4,19,0,9,0,0,0,0],[14,18,16,19,0,0,9,0,5,19,0,0],[0,0,0,25,0,23,0,13,0,24,10,5]],Dl=[180,220,285,235,400,245,360,350,400,290,365,400,...Yn.map(n=>n.points)],F_=Bd.map((n,e)=>ni.flatMap((t,i)=>t.zones.includes(e)?[[i,n[i]??Yn[i-12].weight,Dl[i]]]:[]));function kd(n,e=0){let t=Dl[Ct(n)]>=350?12:0,i=n>=Nt?16:0,s=e>=640?6+Math.floor((e-640)/20):0;return{species:t,colour:i,grade:s,points:t+i+s}}function Vh(n){let e=new Set,t=(n.exhibits??[]).map(i=>{let s=0,r=i.residents.map((o,c)=>{e.add(Ct(o));let l=i.scores?.[c]??0,u=kd(o,l);return s+=u.points,{id:o,score:l,slot:c,...u}}),a=r.filter(o=>o.points>0).sort((o,c)=>c.points-o.points||c.score-o.score)[0];return{power:s,star:a,fish:r}});return{tanks:t,appeal:t.reduce((i,s)=>i+s.power,0),stockBonus:Nh(t.reduce((i,s)=>i+s.fish.length,0)),diversity:Ih(e.size)}}var Is=class{constructor(e){this.save=e;this.display=Vh(e),this.decor=Ll(e),e.decorBuzz=Math.min(Il,e.decorBuzz??0),e.scenePhotos??=0,e.rests??=0,e.decorIncome??=0,e.press??=0,e.premium??=0,e.starPhotos??=0}save;display;decor;decorFade=0;fade=0;refreshDecor(){this.decor=Ll(this.save),this.decor.points||(this.save.decorBuzz=0,this.decorFade=0)}get decorHeat(){return this.save.decorBuzz??0}get decorExtra(){return this.decor.fee+this.premium-Rl(this.display.appeal+this.buzz)}snapScene(){this.save.scenePhotos++,this.save.decorBuzz=Math.min(Il,this.decorHeat+1)}refresh(){this.display=Vh(this.save),this.display.appeal||(this.save.press=0,this.fade=0)}power(e){return this.display.tanks[e]?.power??0}get buzz(){return this.save.press??0}get value(){return Math.min(100,this.display.appeal+this.buzz+this.decor.popularity+this.decorHeat)}get premium(){return Rl(this.value)}get bonus(){return kh(this.save.rank)}get base(){let e=this.save.tanks.reduce((t,i,s)=>t+(this.save.exhibits?.[s]?.residents.length?i.level:0),0);return 3+Ph(e)+this.display.diversity+this.display.stockBonus+this.bonus}get price(){return this.base+this.premium+this.decor.fee}get flow(){return Lh(this.value,Xn(this.save.rank))}tick(e){this.decorHeat>0&&(this.decorFade+=e)>=10&&(this.decorFade=0,this.save.decorBuzz=this.decorHeat-1),this.buzz>0&&(this.fade+=e)>=8&&(this.fade=0,this.save.press=this.buzz-1)}photo(e){this.power(e)&&(this.save.starPhotos++,this.save.press=Math.min(15,this.buzz+2))}get report(){return{popularity:this.value,photoBuzz:this.buzz,decor:{fee:this.decor.fee,extra:this.decorExtra,popularity:this.decor.popularity,heat:this.decorHeat,ratings:this.decor.rooms.map(e=>e.score)},basePrice:this.base,premium:this.premium,flow:this.flow,...this.display}}};function Hh(n){return 108+n%5*21}function Gh(n,e,t){return{id:n,x:e,z:t,phase:"queue",age:0,look:0,cell:-1,path:[],target:null,angle:-Math.PI/2,distance:0,pace:0,sideX:0,sideZ:0,visited:[],rested:!1}}var Wh=()=>({sold:0,revenue:0,base:0,premium:0,decor:0,photos:0,rests:0,departed:0});function yo(){return{serial:0,lastSale:0,day:"",daily:Wh(),time:0,arrival:0,people:[],rooms:{},flash:0,amount:0}}var $i=n=>n.phase==="queue"||n.phase==="pay",Zn=1/60;function Ji(n,e){n.phase=e,n.age=0}function _o(n,e){let t=e-n.angle;n.angle+=Math.atan2(Math.sin(t),Math.cos(t))*.155}function xo(n,e,t=!1){let i=e.x-n.x,s=e.z-n.z,r=Math.hypot(i,s);if(r<.001)return!0;_o(n,Math.atan2(i,s));let a=1.32+n.id%4*.106,o=Math.min(r,Zn*a*Math.min(1,n.pace+.086,t?1:Math.sqrt(r*3.6)));return n.x+=o*i/r,n.z+=o*s/r,n.distance+=o,n.pace+=(o/Zn/a-n.pace)*.47,r<=o}var vo=class{constructor(e,t,i=!1){this.save=e;this.state=t;this.sample=i;if(this.rep=new Is(e),this.floor=ii(e,i),!t.serial){let s=this.floor.front;for(let r=0;r<3;r++)t.people.push(Gh(++t.serial,-1.46+r*.94,s+1.41));t.arrival=2}}save;state;sample;rep;floor;rebuild(){this.floor=ii(this.save,this.sample),this.rep.refresh()}remainder=0;get count(){return this.state.people.filter(e=>!$i(e)&&e.phase!=="out").length}advance(e,t){let i=this.state;for(t!==i.day&&(i.day=t,i.daily=Wh()),this.remainder+=e;this.remainder+1e-9>=Zn;)this.remainder-=Zn,this.tick()}sale(e){let t=this.state,i=this.rep,s=t.daily;e.id>t.lastSale&&(t.lastSale=e.id,t.amount=i.price,t.flash=1.32,s.sold++,s.revenue+=i.price,s.base+=i.base,s.premium+=i.premium,s.decor+=i.decor.fee,this.save.coins+=i.price,this.save.tickets++,this.save.premium+=i.premium,this.save.decorIncome+=i.decorExtra),Ji(e,"enter")}next(e){let{stops:t,seats:i,route:s,exit:r}=this.floor,a=f=>!this.state.people.some(p=>p!==e&&p.target?.cell===f.cell),o=t.filter(f=>a(f)&&!e.visited.includes(f.index)),c=f=>(e.id*137+f.cell*43)%101+Math.min(65,this.rep.power(f.index));o.sort((f,p)=>c(p)-c(f));let l;e.visited.length&&!e.rested&&e.distance*35>=Hh(e.id)&&(l=i.filter(a).sort((f,p)=>Math.abs(f.cell-e.cell)-Math.abs(p.cell-e.cell))[0]),!l&&e.visited.length<2+e.id%2&&(l=o[0]),e.target=l??null;let u=new Set(this.state.people.flatMap(f=>f!==e&&f.target?[f.target.cell]:[])),d=l?.cell??r;e.path=s(e.cell,d,u)??s(e.cell,d)??[],Ji(e,l?"walk":"leave")}tick(){let e=this.state,{front:t,entrance:i}=this.floor;e.time+=Zn,e.flash=Math.max(0,e.flash-Zn),this.rep.tick(Zn);let s=e.people.filter($i);if((e.arrival-=Zn)<=0&&s.length<4&&e.people.length<13+Math.ceil(this.rep.value*.09)+this.floor.last-10){let r=Gh(++e.serial,2.5,t+1.41);e.people.push(r),s.push(r),e.arrival=Ah(this.save.wing??0,this.floor.stops.length>3)/this.rep.flow}for(let r of e.people){r.age+=Zn;let a=r.distance;switch(r.phase){case"queue":{let l=s.indexOf(r);xo(r,{x:-1.46+l*.94,z:t+1.41})&&l===0&&Ji(r,"pay");break}case"pay":_o(r,-Math.PI/2),r.age>=1.65/this.rep.flow&&this.sale(r);break;case"enter":xo(r,Rs(i))&&(r.cell=i,this.next(r));break;case"leave":case"walk":r.path.length?xo(r,Rs(r.path[0]),r.path.length>1)&&(r.cell=r.path.shift()):r.target?r.target.seat?(this.save.rests++,e.daily.rests++,r.rested=!0,Ji(r,"rest")):(r.visited.push(r.target.index),Ji(r,"watch")):Ji(r,"out");break;case"watch":_o(r,r.target.angle),r.age>2+r.id%3*.54&&((r.id+r.visited.length)%3||this.rep.power(r.target.index)?Ji(r,"photo"):this.next(r));break;case"photo":r.age>=.68&&r.age<.68+Zn&&(e.daily.photos++,this.save.photos++,this.rep.photo(r.target.index)),r.age>1.5&&this.next(r);break;case"rest":_o(r,r.target.angle),r.age>=4.2&&this.next(r);break;case"out":xo(r,{x:3.66,z:t+2.86})&&(e.daily.departed++,r.cell=-2);break}a===r.distance&&(r.pace*=.78),r.look=(r.look??0)*.92+(r.phase==="watch"||r.phase==="photo"?.08:0);let o=0,c=0;if(r.pace>.1&&!$i(r))for(let l of e.people){if(l===r)continue;let u=r.x-l.x,d=r.z-l.z,f=Math.hypot(u,d);if(f>1.23)continue;let p=Math.sin(r.angle),x=Math.cos(r.angle),v=u*x-d*p,g=Math.max(0,1-Math.abs(v)/.65)*Math.min(1,(1.23-f)*1.65);o+=x*g,c-=p*g}r.sideX+=.14*(.24*Math.tanh(o*1.6)-r.sideX),r.sideZ+=.14*(.24*Math.tanh(c*1.6)-r.sideZ)}e.people=e.people.filter(r=>r.cell!==-2)}};function Xh(){let{save:n}=go(JSON.stringify({rank:1,wide:!0,catalogSize:48,coins:520,stock:Array(192).fill(0),tanks:[{col:5,row:6,level:1},{col:23,row:6,level:3}],exhibits:[{residents:[0,1,0,1,0],scores:[870,630,0,0,0]},{residents:[33,33,33,33,33],scores:[940,0,0,0,0]}]}),!0);return n.individuals=n.individuals?.slice(0,10),{format:"sea3d-1",save:n,sample:!0,shift:yo()}}function qh(n){let e=go(n);for(let t=0;t<An(e.save.rank);t++)ii({...e.save,wing:t},!1);return{...e,record:{format:"sea3d-1",save:e.save,shift:yo(),sample:!1}}}function Sr(n){let e=JSON.parse(n);if(e?.format!=="sea3d-1"||typeof e.sample!="boolean")throw Error("3D \u5B58\u6863\u7248\u672C\u4E0D\u517C\u5BB9");let{save:t}=go(JSON.stringify(e.save),e.sample),i=e.shift;if(!i||!Array.isArray(i.people)||!i.rooms||!i.daily||!Number.isSafeInteger(i.serial)||!Number.isSafeInteger(i.lastSale)||!Number.isFinite(i.time)||i.lastSale>i.serial)throw Error("\u8425\u4E1A\u6570\u636E\u635F\u574F");if(![i.time,i.arrival,i.amount,i.flash].every(Number.isFinite)||!Object.keys(yo().daily).every(s=>Number.isSafeInteger(i.daily[s]))||!Object.values(i.rooms).every(Array.isArray))throw Error("\u8425\u4E1A\u7EDF\u8BA1\u5F02\u5E38");if(e.sample&&(t.tanks.length!==2||t.rank!==1))throw Error("\u793A\u4F8B\u9986\u5E03\u5C40\u5F02\u5E38");for(let s=0;s<An(t.rank);s++)ii({...t,wing:s},e.sample);for(let s of[...i.people,...Object.values(i.rooms).flat()])if(s.sideX??=0,s.sideZ??=0,![s.sideX,s.sideZ,s.x,s.z,s.id,s.age,s.angle,s.distance].every(Number.isFinite)||!Array.isArray(s.path)||!Array.isArray(s.visited)||!["queue","pay","watch","photo","rest","walk","leave","out","enter"].includes(s.phase)||["watch","photo","rest"].includes(s.phase)&&!s.target)throw Error("\u6E38\u5BA2\u8BB0\u5F55\u65E0\u6548");return{...e,save:t}}var bi="seabreeze-3d-v1",Yh=()=>localStorage.getItem("seabreeze-v1"),bo=class{record=Xh();error="";previous=null;invalid=!1;constructor(){try{this.previous=localStorage.getItem(bi),this.previous&&(this.record=Sr(this.previous))}catch{this.invalid=!0,this.error="\u65E0\u6CD5\u8BFB\u53D6 3D \u8FDB\u5EA6\uFF0C\u5F53\u524D\u4E3A\u793A\u4F8B\u9884\u89C8\u3002\u53EF\u5C1D\u8BD5\u6062\u590D\u5907\u4EFD\u3002"}}backup(){let e=localStorage.getItem(bi+".bak");if(!e)throw Error("\u8FD8\u6CA1\u6709\u53EF\u6062\u590D\u7684\u5907\u4EFD");return Sr(e)}alternate(){let e=localStorage.getItem(bi+(this.record.sample?".mine":".demo"));if(e)return Sr(e);if(!this.record.sample)return Xh();throw Error("\u8BF7\u5148\u5BFC\u5165\u4F60\u7684\u9986\u85CF")}write(e=this.record){try{if(this.invalid&&e===this.record)return!1;if(localStorage.getItem(bi)!==this.previous)throw Error("\u5176\u4ED6\u9875\u9762\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u7EE7\u7EED");let t=JSON.stringify(e);return t!==this.previous&&(this.previous&&!this.invalid&&(e!==this.record&&this.record.sample!==e.sample&&localStorage.setItem(bi+(this.record.sample?".demo":".mine"),JSON.stringify(this.record)),(e!==this.record||!localStorage.getItem(bi+".bak"))&&localStorage.setItem(bi+".bak",e===this.record?this.previous:JSON.stringify(this.record))),localStorage.setItem(bi,t),this.previous=t),this.invalid=!1,this.error="",this.record=e,!0}catch(t){return this.error="\u4FDD\u5B58\u5931\u8D25\uFF0C\u53EF\u91CD\u8BD5\u6216\u5BFC\u51FA\u3002"+String(t),!1}}switchWing(e){let t=structuredClone(this.record),i=t.shift;return i.rooms[t.save.wing]=i.people.filter(s=>!$i(s)),t.save.wing=e,i.people=i.rooms[e]??[],delete i.rooms[e],i.arrival=0,this.write(t)}};function Zh(n){let e=document.createElement("a"),t=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));e.href=t,e.download="\u6211\u7684\u6C34\u65CF\u4E16\u754C-3D.json",e.click(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}function Ki({save:n},e,t,i=""){let{col:s,row:r}=n.tanks[e],a=n.fleet.active[e];return{i:e,id:a.id,action:t,revision:n.fleet.revision,choice:i,col:s,row:r,light:a.light,remove:[],add:[]}}function ji(n,e){let t=n.save,i=t.fleet,s=i.active[e.i];if(!s||e.revision!==i.revision||s.id!==e.id||(t.tanks[e.i].wing??0)!==t.wing)throw Error("\u5C55\u4F4D\u5DF2\u6539\u53D8\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");let r={...s},a=0;switch(e.action){case"upgrade":if(s.level>=5)throw Error("\u5DF2\u8FBE\u5230\u6700\u9AD8\u7B49\u7EA7");a=ho(s),r.level++;break;case"buy":{let u=e.choice;if(!yr.includes(u))throw Error("\u672A\u77E5\u89C4\u683C");let d=1,f=new Set([...i.active,...i.stock].map(p=>p.id));for(;f.has("T"+d);)d++;r={id:"T"+d,spec:u,level:1,light:0},a=mt[u].price;break}case"reuse":{let u=i.stock.find(d=>d.id===e.choice);if(!u)throw Error("\u4ED3\u5E93\u4E2D\u5DF2\u6CA1\u6709\u8FD9\u53E3\u7F38");r={...u};break}case"light":if(s.spec!=="cylinder"||!Number.isInteger(e.light)||!Yi[e.light])throw Error("\u706F\u8272\u4E0D\u53EF\u7528");r.light=e.light;break;case"move":case"residents":break;default:throw Error("\u64CD\u4F5C\u65E0\u6548")}let o=mn(r,t.rank),c=r.id!==s.id,l=Math.max(0,t.exhibits[e.i].residents.length-o);return{before:s,after:r,capacity:o,cost:a,needed:l,swap:c}}function Ul(n,e){let t=n.save,{after:i,swap:s}=ji(n,e),r=e.i,a=t.tanks[r];if(!s&&e.action!=="move"&&(e.col!==a.col||e.row!==a.row))throw Error("\u539F\u4F4D\u5347\u7EA7\u4E0D\u80FD\u6539\u53D8\u5730\u5757");let o=t.tanks.slice(),c=t.fleet.active.slice();return o[r]={...a,level:i.level,col:e.col,row:e.row},c[r]=i,ii({...t,tanks:o,fleet:{...t.fleet,active:c}},n.sample)}function Nl(n,e){let t=ji(n,e),{i,remove:s,add:r}=e;if(t.cost>n.save.coins)throw Error("\u8FD8\u5DEE "+(t.cost-n.save.coins)+" \u91D1");let a=Ul(n,e),o=structuredClone(n),c=o.save,l=c.exhibits[i],u=c.fleet;if(e.action!=="residents"&&(r.length||s.length!==(t.swap?t.needed:0)))throw Error("\u8BF7\u9009\u62E9\u6070\u597D "+t.needed+" \u53EA\u6682\u517B");let d=new Set(c.exhibits.flatMap(g=>g.uids)),f=new Set(s);if(f.size!==s.length||s.some(g=>!l.uids.includes(g)))throw Error("\u6682\u517B\u540D\u5355\u65E0\u6548");for(let g=l.uids.length-1;g>=0;g--)f.has(l.uids[g])&&(l.uids.splice(g,1),l.scores.splice(g,1),l.residents.splice(g,1));for(let g of r){let h=c.individuals.find(m=>m.uid===g);if(!h||d.has(g))throw Error("\u4E2A\u4F53\u4E0D\u5728\u6682\u517B\u7BB1\u4E2D");d.add(g),l.uids.push(g),l.residents.push(h.kind),l.scores.push(h.score)}if((t.swap||r.length)&&l.residents.length>t.capacity)throw Error("\u5BB9\u91CF\u4E0D\u8DB3");t.swap&&(u.stock=u.stock.filter(g=>g.id!==t.after.id),u.stock.push({...t.before})),e.action==="upgrade"&&(u.upgradeXP+=12),c.coins-=t.cost,u.revision++,u.active[i]=t.after,c.tankIds[i]=t.after.id;let p=c.tanks[i],x=p.col!==e.col||p.row!==e.row||t.swap;if(Object.assign(p,{col:e.col,row:e.row,level:t.after.level}),x||e.action==="residents"){let g=ii(c,o.sample);for(let h of o.shift.people){if(h.cell<0||h.phase==="out")continue;let m=!g.route(g.entrance,h.cell);m&&(h.cell=g.entrance,Object.assign(h,Rs(h.cell)));let y=h.target?.index===i;if(y){let _=g.stops.filter(w=>w.index===i&&!o.shift.people.some(T=>T!==h&&T.target?.cell===w.cell)),M=_.find(w=>w.cell===h.target?.cell);if(h.target=M??_[0]??null,M&&!m&&!h.path.some(w=>a.blocked.has(w)))continue}(m||y||h.path.some(_=>a.blocked.has(_)))&&(h.phase=h.target?"walk":"leave",h.age=0,h.path=g.route(h.cell,h.target?.cell??g.exit),Object.assign(h,Rs(h.cell)))}}let v=new Is(c);return v.refresh(),{...t,next:o,ticket:v.price}}function Jh(n,e){let t=n.record,i=Nl(t,e);if(!n.write(i.next))throw Error(n.error||"\u4FDD\u5B58\u5931\u8D25");return Object.assign(t.save,i.next.save),Object.assign(t.shift,i.next.shift),n.record=t,i}var{sin:Ps,cos:Fl,max:$h}=Math,Kh=Yn.map((n,e)=>({rate:n.rate,flex:e===10||e===11?1.65:e===5||e===8?.32:.83,sweep:.7+n.lift*.38,finRate:n.rate*(e<12?1.28:1.72),fan:1,turn:5+n.speed*.084,coast:n.coast,cycle:1.1+n.rate*.2,lift:n.lift}));function jh(n,e,t,i,s){let r=n.clock,a=n.beat,o=Yn[e-12],c=s?563:325,l=$h(0,Fl(a))**3;if(ti(e)){let u=c-n.bed*11;if(As(e))return{dx:0,dy:(u-n.y)*5};let d=.07+.93*(.5+.5*Ps(r*o.rate*.34))**2,f=e===42?$h(0,Ps(a))**3*19:e===40?l*8:e===29?l*14:0;t=n.feeding?Math.max(-44,Math.min(44,t)):n.dir*o.speed*(e===42?l*4:e===45||e===47?d+.42:d*1.6),i=(u-f-n.y)*6}else n.feeding||(s||(i+=(147+(o.lane-150)*.38-n.y)*.41),e>=33&&e<=35?(t=t*.55+7*Ps(.65*r),i=i*.36+10-54*l+(s?o.lane-n.y:223-n.y)*.48):e===36||e===37?(t*=.48+2.2*l,i+=Ps(a*.5)*19):e===26||e===27?(t*=.74,i+=18*Fl(1.9*r)):e===24||e===32?(t*=.76+.62*l,i+=17*Ps(a-.45)):e===30||e===28?(t*=.55+2*l,i-=22*l):e===22||e===23?i+=17*Ps(a):e===15||e===12?i+=22*Fl(r*2.3):e===46&&(i+=(s?182-n.y:164-n.y)*1.4,t*=.66));return{dx:t,dy:i}}var{sin:Qh,cos:uv,abs:wr,exp:zd,hypot:Vd}=Math;function gn(n,e,t,i,s,r,a,o,c){return{rate:n,flex:e,sweep:t,finRate:i,fan:s,turn:r,coast:a,cycle:o,lift:c}}var Hd=[gn(8.7,.96,1,9.1,1,10,.43,3.4,1),gn(6.9,.73,1.22,5.8,.76,8,.39,2.1,.69),gn(5.4,.57,.74,8.7,1.35,7.6,.22,2.3,.87),gn(11,1.14,1.03,10,.86,12,.68,3.9,.8),gn(9.6,.79,1.23,4.5,.55,10,.53,2,.43),gn(9.1,1.12,1.15,8.1,1,11,.47,3,1.13),gn(5.1,.65,.81,6.2,1.1,6.6,.27,1.55,.81),gn(5,.34,.56,17.3,1.4,9,.29,2.6,.76),gn(3.8,.71,.73,3.3,1.24,5.8,.48,1.27,.54),gn(5.7,.64,.79,7.5,1.65,7.4,.41,2.2,.84),gn(8.2,.45,1.35,4.1,.48,10,.81,1.64,.27),gn(8.5,.78,.94,10.6,1.13,10.4,.39,3.6,1.04),...Kh],Tr=n=>Hd[Ct(n)];function Mo(n){let e=Tr(n.k),t=.5+.5*Qh(n.clock*e.cycle);return 1-e.coast*(1-t*t)}function eu(n,e){let t=Tr(n.k),i=Vd(n.vx,n.vy),s=(u,d,f)=>u+(d-u)*(1-zd(-e*f)),r=t.turn*(n.feeding?1.32:1)/Math.sqrt(n.size),a=n.trapped?n.dir:Math.tanh(n.vx/(n.feeding?15:Ct(n.k)>=12?1.95:10));n.face=s(n.face,a,r),n.trunk=s(n.trunk,n.face,r*1.42),n.tailFace=s(n.tailFace,n.trunk,r*1.13),n.tipFace=s(n.tipFace,n.tailFace,r*1.28),n.turn=n.face-n.tailFace;let o=n.dir*n.vx<0&&!n.trapped&&!n.air;n.coil=s(n.coil,o?1:Math.min(1,wr(n.turn)),r*(o?1.2:.76)),n.wing=s(n.wing,n.air?1:0,15),n.effort=s(n.effort,Math.min(1,i/100+wr(n.turn)*.65+n.fear),9);let c=(1-Mo(n))*(1-Math.max(n.effort**2,n.pulse));n.beat+=e*(t.rate*(.69+n.effort*.97)*(1-.73*c)+n.pulse*19)*(1-.84*n.wing)/n.size,n.finBeat+=e*(t.finRate*(1.12-.25*n.effort+.36*wr(n.turn))+n.pulse*13)*(1-.86*n.wing)/Math.sqrt(n.size);let l=Math.atan2(n.vy,wr(n.vx)+(n.air?1:23))*n.face;n.pitch=s(n.pitch,l,n.air?25:9),n.tailPitch=s(n.tailPitch,n.pitch,n.air?15:7)}function tu(n){let e=Tr(n.k),t=n.beat,s=(.48+n.effort*.97+n.pulse*2.1)*(1-(1-Mo(n))*(1-n.effort**2))*(1-.88*n.wing),r=Math.min(1,.73*n.coil+.67*wr(n.turn)),a=Math.tanh((n.pitch-n.tailPitch)*3)*n.trunk,o=(6.3*r+2.35*a)*(.39+.61*e.flex);function c(l){let u=Math.max(0,(6-l)/19);return u*u*(o+1.86*e.flex*s*Qh(t-2.25*u))}return{offset:c,push:s,bend:r,g:e}}var Qi=(n,e,t)=>Math.min(t,Math.max(e,n)),{sin:Er,cos:Ar,abs:nu,random:So,hypot:Gd}=Math,Ls=class{constructor(e,t,i,s){this.k=e;this.x=t;this.y=i;this.dir=s;this.trunk=this.tipFace=this.tailFace=this.face=s,this.vx=As(Ct(e))?0:s*32}k;x;y;dir;density=1;bed=Math.random();feeding;chomp=0;vx=0;vy=0;face=1;beat=So()*6;clock=So()*8;fear=0;air=!1;next=2.2;launch=!1;recovery=0;pitch=0;tailFace=1;wing=0;effort=0;caughtTime=0;pulse=0;turn=0;coil=0;trunk=1;tipFace=1;tailPitch=0;finBeat=this.beat*1.3;pose(e){eu(this,e)}capture(){this.trapped=!0,this.launch=!1,this.caughtTime=0,this.dir=this.face>=0?1:-1}trapped=!1;size=.84+So()*.3;update(e,t,i,s){if(this.clock+=e,this.fear=Math.max(0,this.fear-e*1.4),this.trapped){this.caughtTime+=e;let h=this.caughtTime;this.pulse=Math.min(1,h*18)*Math.exp(-h*1.35)*(.35+.65*Math.pow(Ar(h*10/this.size),2)),this.vx*=Math.exp(-e*7),this.vy*=Math.exp(-e*7),this.pose(e);return}if(this.recovery=Math.max(0,this.recovery-e),this.air){this.vy+=386*e,this.y+=this.vy*e,this.x+=this.vx*e,this.y>=106&&(this.air=!1,this.recovery=.72,s(this.x,106)),this.pose(e);return}let r=Ct(this.k),a=ni[r],o=r===4&&i,c=i?106:135,l=i?594:330;o&&(this.next-=e),this.x<58+Math.max(0,-this.vx)*.16&&(this.dir=1),this.x>347-Math.max(0,this.vx)*.16&&(this.dir=-1),o&&this.next<0&&!this.fear&&nu(this.vx)>20&&this.dir*this.vx>0&&(this.dir===1?this.x>101&&this.x<199:this.x<304&&this.x>206)&&(this.launch=!0);let u=this.clock,d=Tr(this.k),f=!i&&t.length>5;this.density+=(Math.max(.67,1-.052*Math.max(0,t.length-5))-this.density)*(1-Math.exp(-4*e))*(i?0:1);let p=Mo(this)-1+d.coast*.625,x=this.dir*(a.speed*(1+p*.86)+5*Ar(u*.78)),v=d.lift*(25*Er(u*d.cycle*.64)+16*Ar(u*.8));for(let h of t){if(h===this||h.trapped||h.air)continue;let m=this.x-h.x,y=this.y-h.y,_=Gd(m,y*(f?1.55:1))||1;f&&_<75?(x+=m/_*(75-_)*1.85,v+=y/_*(75-_)*3.1):_<51?(x+=m/_*(51-_)*2,v+=y/_*(51-_)*2):!f&&_<130&&Ct(h.k)===r&&(v+=h.vy*.2-y*.25,x-=m*.18)}i&&(v+=(a.lane-this.y)*.58),r===7&&(x*=.65+.32*Er(u*2),v*=.7),r===10&&(v*=.56),r===11&&(v+=25*Er(u*2.9)),r===9&&(v+=20*Er(u*1.6)),o&&(v=(163-this.y)*1.8+v*.35),this.launch?(x=125*this.dir,v=-183):(this.y<c+44&&(v+=(c+44-this.y)*3),this.y>l-38&&(v-=(this.y-l+38)*3)),this.feeding&&(x=this.feeding.x,v=this.feeding.y,nu(x)>8&&(this.dir=Math.sign(x))),r>=12&&({dx:x,dy:v}=jh(this,r,x,v,i));let g=1-Math.exp(-e*(this.feeding||this.launch?7:this.recovery>.5?6:this.fear?3:4));this.vx+=(x-this.vx)*g,this.vy+=(v-this.vy)*g,this.x=Qi(this.x+this.vx*e,26,379),this.y=Qi(this.y+this.vy*e,c,l),this.launch&&this.y<=106&&(this.launch=!1,this.air=!0,this.next=6+So()*4,s(this.x,106)),this.pose(e)}flee(e,t){this.launch=!1;let i=Math.atan2(this.y-t,this.x-e);this.dir=Ar(i)>0?1:-1,this.vx=Ar(i)*182,this.vy=Er(i)*150,this.fear=1}};function Ol(n,e,t,i,s){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,s),r.addColorStop(1,s.slice(0,7)+"00"),n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}var{sin:Rn,cos:su,abs:Wd}=Math,wo=["#ff648f","#ffbc58","#fbff97","#42ffd0","#52cdff","#8971ff","#ee74ff"],Xd=["#ffbc47","#62deff","#ff9269","#7df3ce"];function ru(){let n=document.createElement("canvas");return n.width=192,n.height=160,n.getContext("2d")}var Mi,xn;function iu(n,e,t,i,s){i<.38||(Ol(n,e,t,i*2.7,s+"74"),n.fillStyle=s,n.fillRect(e-.38,t-i,.76,2*i),n.fillRect(e-i*.78,t-.38,i*1.56,.76),n.fillStyle="#ffffed",n.fillRect(e-.57,t-.57,1.14,1.14))}function qd(n,e,t,i,s){let r=e*.86+t*.48,a=Rn(r)*7;xn??=ru(),xn.save(),xn.translate(96,80),xn.scale(2,2);let o=9+5*Rn(r*.83),c=i?xn.createLinearGradient(-75+a,-27-o,75+a,2*o+9):xn.createLinearGradient(-25+a,-9,25+a,o);if(i){let f=e*.23%1;for(let p=-21;p<=21;p++){let x=(1+p/7+f)/3;x>=0&&x<=1&&c.addColorStop(x,wo[(p+21)%7])}}else{let f=Xd[t%4];["#563998",f,"#fff6c5",f,"#8562bf","#feebaf",f].forEach((p,x)=>c.addColorStop(x/6,p))}xn.fillStyle=c,xn.fillRect(-48,-40,96,80),xn.globalCompositeOperation="luminosity",xn.drawImage(n.canvas,-48,-40,96,80),xn.restore(),n.globalCompositeOperation="source-atop",n.globalAlpha=i?.91:.82,n.drawImage(xn.canvas,-48,-40,96,80),n.globalAlpha=1;let l=Rn(r*1.48)*29+s*4,u=n.createLinearGradient(l-9,-4,l+9,4),d=[[0,"#ffe3a300"],[.27,"#fff4c42e"],[.42,"#fff4c483"],[.48,"#ffffefce"],[.53,"#fffff580"],[.66,"#a4faff00"],[.76,"#b6fcff7e"],[.82,"#adfaff00"],[1,"#ffffff00"]];for(let[f,p]of d)u.addColorStop(f,p);n.fillStyle=u,n.globalAlpha=i?.56:.86,n.fillRect(-48,-40,96,80);for(let f=0;f<(i?3:1);f++){n.fillStyle=i?["#95ffff","#fff8e2","#ffb9f5"][f]:"#fff4c0";for(let p=-29;p<29;p++){n.globalAlpha=.14+.28*(.5+.5*su(p*.32-r*4+f));let x=-5+f*5+Rn(p*.19-r*2+f*.75)*2+s*p*.08;n.fillRect(p,x,1,.78)}}n.globalAlpha=1}function ou(n,e,t,i,s,r){let a=e.k,o=Ct(a),c=Mr(a)===3,l=e.clock,u=e.size*s;if(u<=0)return;Mi??=ru(),Mi.clearRect(0,0,192,160),Mi.save(),Mi.setTransform(2,0,0,2,96,80);let d=e.size;try{e.k=o,e.size=1,r(Mi,e,0,0,1)}finally{e.k=a,e.size=d}if(qd(Mi,l,o,c,e.turn),Mi.restore(),n.save(),n.translate(t,i),n.scale(u,u),n.imageSmoothingEnabled=!1,u>1&&Ol(n,0,0,29,c?"#87aaff54":"#ffe69938"),c&&u>1){let f=ti(o),p=o>=33&&o<=35;for(let x=0;x<13;x++){let v=(l*.68+x*.383)%1,g=x*17.41,h=f||p?Rn(g)*15+3*Rn(v*4):-(13+v*23)*e.trunk,m=f?-v*19:p?7+v*15:Rn(g)*4+3*Rn(v*5-e.beat*.52)-v*4,y=Rn(v*Math.PI);n.fillStyle=wo[x%7]+"bf",n.fillRect(h,m,y*1.3,y*1.3),x%4===0&&iu(n,h,m,y*1.6,wo[x%7])}}n.drawImage(Mi.canvas,-48,-40,96,80);for(let f=0;f<(u>1?7:2);f++){let p=l*(1.9+f*.09)+f*13.71+o,x=Math.max(0,Rn(p))**5,v=Rn(f*3.84+o)*(10+9*Wd(e.trunk));iu(n,v,su(f*4.53+o)*10-2*x,x*(f%2?2.7:1.85),c?wo[f%7]:"#ffed9b")}n.restore()}var{sin:Tv,cos:Ev,PI:Yd}=Math,Zd=["065375 61efdd fff4c9 e9ffff","25152e fcbc31 64351c ffffaa","331b77 3181f6 56ffff ffffff","ad4258 ffb279 fffff3 fff1b0","9b265c f469a1 ffd063 fff8de","783979 ff74a8 79e7fd ffeabe","92254e fa674e ffe3af fffff5","8b361e fda733 ffe263 fffacb","723275 ec88ae ffe4ba fffbe7","855565 f6d8b5 a65c6e ffffff","b5395e ff8594 ffe9bf ffffea","004c6e 01c18c f4b443 c4fff1","5669a0 b3daff 89fff8 ffffff","8f1452 ff536c fdbf57 fffcd4","9b2043 ff6261 b1306c ffc8ae","871526 ef472f ffad3b fff296","172563 4b93e7 203667 a3fff5","682eb0 982da8 ffd837 fffda2","342ba4 664bee 81ffda fffade","0c1e40 3e6286 152348 77f6dc","9d4527 df9155 856739 fff3ac","982768 db4e97 ff9e65 ffe0be","81388e ff9fda f95376 fffffd","a7571d ff9731 c2ed58 fffdd5","077083 29e5c5 f1ff92 fffff0","a73832 ff625b 42e3ec ffff75","1c3379 5fa6ff 72ffff eaffff","7e2d61 fc4289 ffc61a fff09b","8b2443 e5416a ff924e ffe691","4a2e82 9b76ff 3a78c6 f7d8ff","92225a f4447e ff89c3 ffe0c6","115275 39fbd7 334dea e4fff4","1b183e 384e71 67d8c6 aedafa","381687 7658ff 46bdff f8f5ff","852734 ff7138 ffcb41 ffffaa","9b496f ffb3cd 812759 fffffe"].map(n=>n.split(" ").map(e=>"#"+e)),_n="#081a3a",In="#fffef0";function au(n,e,t,i){let[s,r,a,o]=i?Zd[t-12]:Yn[t-12].colors,c=e.beat,l=e.finBeat,u=e.clock;function d(_,M){n.fillStyle=_,n.fill(),M&&(n.lineWidth=M,n.strokeStyle=_n,n.stroke())}function f(_,M,w,T,E,b=0,S=0){n.beginPath(),n.ellipse(_,M,Math.abs(w),Math.abs(T),b,0,2*Yd),d(E,S)}function p(_){n.beginPath();for(let M=0;M<_.length;M+=2)n.lineTo(_[M],_[M+1])}function x(_,M,w=.85){p(M),n.closePath(),d(_,w)}function v(_,M,...w){p(w),n.strokeStyle=_,n.lineWidth=M,n.stroke()}function g(_,M,w,T){f(_,M,w,w,T)}function h(_,M,w=r,T=o,E=s){let b=n.createLinearGradient(0,_,0,M);return b.addColorStop(0,T),b.addColorStop(.38,w),b.addColorStop(1,E),b}function m(_,M,w=2){g(_,M,w+.6,_n),g(_,M,w,o),g(_+.16*w,M,.78*w,_n),g(_-.16*w,M-.35*w,.29*w,In)}function y(_,M,w,T,E,b=a,S=0){let R=Math.hypot(w,T)||1,D=-T/R*E,P=w/R*E;x(b+"dc",[_,M,_+.46*w+D*.6,M+.46*T+P*.6,_+w+D,M+T+P,_+w*1.14+S,M+T*1.14,_+w-D,M+T-P,_+.4*w-D*.6,M+.4*T-P*.6],.68);for(let L=-2;L<=2;L++)v(L===2?o:s+"a0",.48,_,M,_+w+D*L/2,M+T+P*L/2)}return{c:n,f:e,id:t,d:s,b:r,a,h:o,w:c,l,t:u,oval:f,poly:x,line:v,dot:g,grad:h,eye:m,fin:y}}var{sin:Rt,cos:Si,abs:To,PI:Jd}=Math,$d=[[17,13,8,11,2],[13,12,10,10,6],[16,13,12,9,1],[14,12,11,7,0],[19,15,6,11,6],[15,11,10,6,-1],[17,13,8,12,4],[22,18,5,12,8],[12,9,13,3,0],[23,16,6,11,5]];function lu(n){let{id:e,f:t,c:i,d:s,b:r,a,h:o,w:c,l,oval:u,poly:d,line:f,dot:p,grad:x,eye:v,fin:g}=n,[h,m,y,_,M]=$d[e-12],w=Rt(c-2.7),T=t.turn*4,E=2.2*w+T+t.coil*3,b=E+Rt(c-3.6)*3+t.turn*3,S=e===18?18:e===19?11:9,R=-m-S*(1-.5*To(t.turn))+2*w*w,D=N=>Math.pow(Math.max(0,-N/m),2)*E;if(e!==20){let N=[-m+3,E-2];for(let O=-8;O<=8;O++){let J=O/8;N.push(R+M*(1-To(J))+(e===21?J*4:0)+.85*Rt(J*3+c),b+_*J*(1+.1*Si(c)))}N.push(-m+3,E+2),d(x(b-_,b+_,e===14?r:a),N);for(let O=2;O<36;O+=4)f(O%8===2?o:s,.58,-m,E,N[O],N[O+1]);if(e===12||e===16)for(let O=-2;O<3;O++)p(R+3,b+O*3,1.1,r)}if(e===20){for(let N of[-1,1])g(-5,N*7,-4+Rt(l)*4,N*15,4,a);for(let N=-3;N<=3;N++)u(-10+To(N),N*2.5,2.3,2.1,a,0,.65)}else if(e===21||e===19)d(x(-16,-2),[-10,-3,-4,-9,-4,e===21?-15:-11,6,-4,13,-3]),d(r,[-15,E,-15,-7+E,-8,E]),e===19&&d(r,[8,-3,36,-3.4,15,.3]);else if(e===17)g(-7,-6,-3+Rt(l),-6,2,o),g(-8,6,-3+Si(l),5,2,o);else{let N=e===13?13:e===12?9:5,O=[-m,E-1,-m-2+Rt(l),-y-.5,-6,-y-N*.54,1,-y-N,6,-y*.73,9,-y*.42];e===13&&O.splice(4,2,-8,-y-3,-15+3*Rt(l*.6),-y-N,0,-y-4),d(x(-y-N,-2,e===14?r:a),O);for(let J=-9;J<=2;J+=2)f(o,.6,J,-y*.54,J-2,-y-N*.55-J*.22);g(-4,y*.59,-8,y*.5,3,e===14?r:a)}if(e===18||e===13)for(let N of[-1,1]){let O=[];for(let J=0;J<=20;J++)O.push(4-J*1.62,y*.72+N*J*.45+2.6*Rt(c-J*.25));f(a,1.8,...O),f(o,.68,...O)}let P=[];for(let N=0;N<48;N++){let O=N*Jd/24,J=(h+m)/2*Si(O)+(h-m)/2,ae=e===17||e===14,me=e===21||e===19,ge=Rt(O),$e=Math.sign(ge)*To(ge)**(ae?.48:.95)*y*(.86+.22*Math.tanh((J+5)/6))*(me?.85:1);P.push(J,$e+D(J))}d(x(-y,y),P,1.2),i.save(),i.clip();for(let N=-4;N<=4;N++)for(let O=-6;O<=6;O++)(O+N)%2===0&&f(In+"47",.54,O*2.3,N*2,O*2.3-.8,N*2+.7,O*2.3,N*2+1.5);switch(e){case 12:for(let N=-2;N<=2;N++){let O=[];for(let J=-15;J<13;J++)O.push(J,N*4+2*Rt(J*.51+N));f(s,3.6,...O),f(a,1.9,...O)}for(let N of[-6,2,11])p(N,-3,2.3,s),p(N,-3,1.3,o);break;case 13:for(let N of[-9,1,9]){f(a,4,N-3,-13,N+1,10);for(let O=-2;O<=2;O++)p(N+O*.55-1,O*3,.76,o)}break;case 14:for(let N=-5;N<=5;N++)f(a,1.43,-17,N*2.45+3,-6,N*2.45+1,4,N*2.35-1,12,N*2.3-2);f(o,7,6,-11,11,5),f(s,5,6,-11,11,5);break;case 15:d(a,[0,-14,15,-13,18,2,8,0],0),f(o,2,3,-12,11,3),p(-7,5,2.6,_n),p(-7,5,1.4,o);break;case 16:for(let N=-3;N<=3;N++)f(a,1,-20,2*N,7,N*1.6,12,N*.5,20,2*N);u(-10,0,3,5,o);break;case 17:for(let N=-2;N<=2;N++)for(let O=-2;O<=2;O++)p(N*5+O%2*2.3,O*4,1.14,a);break;case 18:for(let N=0;N<7;N++)u(-11+N*3.5,3*Rt(N*4),2+Si(N),3.1,N%2?o:a,N);break;case 19:case 21:d(o,[-20,0,23,.5,25,9,-22,8],0);for(let N=-4;N<=4;N++)e===21?(p(N*4,-2.5,1.22,a),p(N*4-1,0,.68,a)):f(a,.81,N*4,-6,N*4-1,-1);break;case 20:for(let N=0;N<38;N++)p(10*Si(N*4)*Rt(N),10*Rt(N*3),.38+N%3*.34,o+"9e")}f(In+"8c",1,-12,-y*.55,0,-y*.78,10,-y*.59),i.restore(),e===15&&d(r,[10,-2,22,2,22,4,10,3]);let L=h-(e===20?3:5);e!==17&&f(s,.83,L-3,-y*.5,L-4,0,L-2,y*.54);let k=Rt(l)*2;if(g(L-3,1,-6-.25*y+k,3.7+Si(l)*2,e===21?1.7:3.3,e===13||e===17?o:r),e===21)for(let N=0;N<4;N++)f(s,.6,10+N,-2,9+N,1);v(L,-y*.26,e===21||e===19?1.55:2.1);let z=e===15?22:h;f(_n,.82,z-2,1,z,1.5+t.chomp),e===18&&f(a,.65,z,2,z+3,5,z-3,7+2*Si(l))}function Bl(n){let{id:e,f:t,d:i,b:s,a:r,h:a,w:o,l:c,poly:l,line:u,eye:d,dot:f,grad:p}=n,x=e===22,v=M=>Rt(o-M*.18)*(1+M*.155)+t.turn*M*.11,g=[],h=[],m=[],y=[];for(let M=0;M<=42;M++){let w=19-M*1.17,T=v(M),E=(x?3.6:5.2)*(1-M/51);g.push(w,T-E),h.unshift(w,T+E),m.push(w,T-E-(x?2:1)-.6*Rt(M*.6-o)),y.push(w,T-E*.2)}l(r,[...m,...h],.6),l(s,[...g,...h],.86),u(i,1.45,...y),u(a,.6,...g);for(let M=3;M<42;M++){let w=19-M*1.17,T=v(M),E=1-M/51;if(x)u(a,.66,w,T+E*2,w-.7,T-E*2),M%5===0&&f(w,T,.77,i);else{let b=1.3*Rt(M*1.7)*E;f(w,T+b,2*E,M%3?a:r),f(w+.5,T-b+2*E,E,i),f(w+.6,T-3*E,E,a)}}let _=v(0);if(n.oval(17,_,7,5,p(-5,6),0,.9),x)for(let M=0;M<3;M++)u(r,1.2,15+M*2,_-4,11+M*3,-13,-4+M*3,-13+Rt(c+M)*2);else for(let M=0;M<6;M++)f(12+M,_-3+Si(M),.65,a);l(_n,[18,_+1,24,_,24,_+2+Rt(c)],0),d(19,_-1.6,1.65)}var{sin:Ze,cos:Yt,PI:wi,abs:cu}=Math;function kl(n){let{id:e,b:t,a:i,d:s,h:r,w:a,line:o,eye:c,dot:l,poly:u,grad:d,oval:f}=n,p=e===24,x=[];for(let v=0;v<25;v++)x.push(-6-v,2+3*Ze(a-v*.19));o(s,1.8,...x),o(r,.52,...x);for(let v of[-1,1]){let g=[13,0];for(let h=0;h<=18;h++){let m=h/18,y=m*2*wi,_=p?1-cu(m*2-1):Ze(wi*m),M=13-25*m-_*(p?10:3),w=v*_*((p?13:12)+5*Ze(a-_*1.6+y*.2));g.push(M,w)}u(d(-15,15,t,p?t:i,s),g);for(let h=1;h<9;h++){let m=10-h*2.2;l(m-4,v*(5+3*Ze(h*.37)),h%2?.7:1.2,r),o(i+"85",.62,m,v*2,m-3,v*(5+3*Ze(h*.35)))}}f(1,0,14,5.4,d(-6,6),0,.6);for(let v of[-1,1]){if(p){o(t,2.7,12,v*2,18,v*4,18,v*2),o(r,.74,12,v*2,18,v*4),o(i,1,-9,v*3,-1,v*2,4,v*3);for(let g=0;g<7;g++)l(-7+g*1.3,v*(4+Ze(g)),.52,r)}else for(let g=0;g<7;g++)l(-10+3*g,v*2.3,1+Ze(a+g)*.43,i);c(10,v*3.3,1.3)}}function zl(n){let{id:e,d:t,b:i,a:s,h:r,w:a,l:o,t:c,fin:l,line:u,dot:d,oval:f,grad:p,eye:x}=n,v=e===27,g=[];for(let h=0;h<38;h++){let m=h*.21+.8,y=v?-5-h*.55+4*Ze(m*.6+c):-3+(8-h*.18)*Yt(m+2.8),_=v?8+h*.19+Ze(m*.7+c)*4:12+(8-h*.18)*Ze(m+2.8);g.push(y,_),v&&h%8===0&&l(y,_,-6,5*Ze(h)+Ze(a),2.4,i)}u(t,3.1,...g),u(i,1.8,...g);for(let h=0;h<g.length;h+=6)d(g[h],g[h+1],.74,r);u(t,5,2,-12,-4,-7,-3,3,g[0],g[1]),u(i,3,2,-12,-4,-7,-3,3,g[0],g[1]),l(-4,-2,-6+Ze(o)*2,1,4,v?i:r),f(-1,2,5.3,8.7,p(-6,10),-.3,.85);for(let h=-4;h<=4;h++)u(r,.65,-3,h*1.6+1,1,h*1.6+1,3,h*1.6),d(-4,h*1.9,1,s),v&&h%2===0&&l(-3,h*2,-7+Yt(h),-4+Ze(c+h)*3,2.5,i);for(let h=0;h<4;h++)l(1+h,-13,-5+h,-4-h%2*3,1.2,v?i:s);f(3,-11,6,5,p(-16,-5),0,1),u(t,4,6,-10,15,-7),u(i,2.3,6,-10,15,-7),d(15,-7,1.3,s),x(5,-12,2.1)}function Vl(n,e,t,i){let{b:s,a:r,d:a,h:o,grad:c,line:l,oval:u}=n;u(e,t,i,i,c(t-i,t+i),0,1);let d=[];for(let f=0;f<=64;f++){let p=f*wi/16,x=i*(.06+f*f/4300);d.push(e+x*Yt(p),t+x*Ze(p)),f>36&&f%2===0&&l(f%4?a:r,1.6,e+x*Yt(p),t+x*Ze(p),e+i*Yt(p+.19),t+i*Ze(p+.19))}l(a,1.65,...d),l(o,.76,...d),l(o,1.3,e-i*.7,t-i*.53,e-i*.4,t-i*.78,e,t-i*.84)}function Cr(n){let{id:e,b:t,d:i,a:s,h:r,w:a,l:o,oval:c,grad:l,line:u,eye:d,dot:f,poly:p,fin:x}=n,v=e===29,g=e===31,h=e===30,m=1+.08*Ze(a);if(g)Vl(n,-4,-3,13);else if(v){c(-2,-5,10*m,10/m,l(-16,5),0,1);for(let _=0;_<7;_++)f(-3+6*Yt(_*2.4),-6+5*Ze(_*2.4),1.95,s),f(-3+6*Yt(_*2.4),-6+5*Ze(_*2.4),.95,i)}else{if(h)for(let _ of[-1,1])x(8,0,5,_*(7+2*Ze(o)),5,t);else for(let _ of[-1,1])for(let M=0;M<24;M++)c(-8+M,_*(6+Ze(a-M*.48)*1.5)*Ze(wi*M/24),2.5,3,M%3?s:r,.3);p(l(-8,8),[-9,-5,0,-8*m,11,-6*m,21,0,11,6*m,0,8*m,-9,5]);for(let _=0;_<7;_++)u(_%2?s:r,1,-4+_*2.7,-4,-2+_*2.7,0,-4+_*2.7,3)}for(let _=0;_<(g?12:8);_++){let M=[];for(let w=0;w<=14;w++){let T=w/14,E=o*.62+_*2.38-w*.34,b=v?(_-3.5)*(1.4+4*T)+T*4*Ze(E):g?7+12*T+3*T*Yt(E):-8-T*(13+(h&&_%4===0?10:0)),S=v?2+T*(12+4*Yt(E)):(_-3.5)*(g?.91:1.1)+Ze(E)*T*3+(g?4:0);M.push(b,S)}if(u(i,g?1.15:v?3.4:2.1,...M),u(_%2?r:t,g?.62:v?2.2:1.2,...M),v||h)for(let w=8;w<=28;w+=8)f(M[w],M[w+1],v?1.15:.85,s)}let y=v?4:g?8:-6;c(y,0,6,5.3,l(-6,6),0,.75),d(y+1,-1,2.6),!g&&!v&&u(_n,1,y-1,-1,y+3,-1)}function hu(n){let{d:e,b:t,a:i,h:s,w:r,fin:a,oval:o,line:c,dot:l,grad:u,eye:d}=n;for(let f of[-1,1]){a(-8,0,-9,f*(9+Ze(r+.7)*2),3,t);let p=Ze(r)*8;a(7,f*4,p-3,f*(12+3*Yt(r)),3.9,t);for(let x=1;x<4;x++)l(7+(p-3)*x/4,f*(4+(12+3*Yt(r))*x/4),1.15,s)}o(15,0,6.4,4.7,u(-5,5),0,.92);for(let f=0;f<5;f++)l(12+Yt(3*f)*2,Ze(3*f)*3,1,e);d(17,-1.6,1.5),c(_n,.72,18,1,21,1),o(-1,0,14,9.5,u(-10,10,i,s,e),0,1);for(let f=-1;f<=1;f++)for(let p=-1;p<=1;p++){let x=-1+p*(f?6:7),v=5.4*f;o(x,v,3.7,f?2.2:3.3,f?t:e,.22*f*p,.67),c(s,.65,x-2,v,x-1,v-1,x+1,v-1)}}function Eo(n){let{id:e,w:t,l:i,t:s,d:r,b:a,a:o,h:c,oval:l,poly:u,dot:d,line:f,grad:p}=n,x=e===35,v=e===34,g=(1+Ze(t))*.5,h=(v?16:14)-g*(x?2.5:4),m=-2-4*g,y=x?6:10+3*g;for(let M=-5;M<=5;M++){let w=[],T=(x?10:v?14:24)*(1-.08*cu(M)+.13*Yt(M*4));for(let E=0;E<=16;E++){let b=E/16,S=M*h*.155+b*(2.5*Ze(s*2.6-E*.32+M)+Ze(i*.5-E)*.7),R=m+b*T;w.push(S,R),E%3===1&&M%2===0&&d(S,R,x?2.15:1.1,x?o:a+"aa")}f(M%2?c+"ac":o+"cc",x?2.2:v?1.05:.86,...w),v||d(w[32],w[33],x?1.5:1,c)}x&&l(0,m-4,7.2,7.3,p(-16,-6,a,c,r));let _=[];for(let M=-20;M<=20;M++){let w=wi*M/40;_.push(Ze(w)*h,m-y*Yt(w))}for(let M=20;M>=-20;M--)_.push(M*h/20,m+1.4*Ze(M*.87+i*.31));u(p(m-y,m,x?c+"cb":a+"b0",c+"d9",r+"96"),_,.68);for(let M=-4;M<=4;M++){let w=M*h/4.5;f(c+"8a",.64,w*.3,m-y*.85,w*.93,m-y*.5,w,m),d(w,m+Ze(i*.31+M)*.76,x?1.5:1,M%2?c:o)}if(v)for(let M=0;M<4;M++)l(3.6*Yt(M*wi/2),m-5+2.3*Ze(M*wi/2),2.6,1.5,o+"b8",M*wi/2);l(-h*.33,m-y*.75,3.8,1.2,In+"aa",-.29)}var{sin:st,cos:Pn,PI:Hl,abs:Kd,max:Gl}=Math;function Ao(n){let{id:e,d:t,b:i,a:s,h:r,l:a,w:o,fin:c,line:l,dot:u,oval:d,eye:f,grad:p}=n,x=e===37,v=e===38,g=st(o)*(.8+n.f.effort);for(let h of[-1,1]){let m=[];for(let y=0;y<=14;y++)m.push(11+y*(v?1.85:1.2),-4-y*(h<0?v?1.65:1.1:.52)+y*y*.038+y*.16*st(a*.34-y*.13+h));l(v?s:r,v?1.12:.7,...m)}if(v)for(let h=0;h<4;h++){let m=5-h*4;l(t,2.5,m,1,m-3,5,m-10+st(a+h)*2,10+h*.9),l(s,1,m,1,m-3,5,m-10+st(a+h)*2,10+h*.9)}for(let h=0;h<6;h++){let m=8-h*3,y=st(a-h*1.4);l(t,1.7,m,1,m+3+y,7,m+1+y*3,12-2*Pn(a-h*1.4)),l(h%2?s:r,.85,m,1,m+3+y,7,m+1+y*3,12-2*Pn(a-h*1.4))}for(let h=7;h>=0;h--){let m=3-2.8*h,y=-4+.19*h*h+g*h*h*.071;if(h===7)for(let _=-1;_<=1;_++)c(m,y,-6+_*_*2,_*5+g,2.1,_?i:s);d(m,y,3.4,5.8-.4*h,p(y-5,y+5,h%2&&x?s:i),h*.095,.8),l(v?s:r,1,m-1,y-3,m,y+1,m-1,y+2)}d(6,-2,9,6,p(-9,5),.2,.9);for(let h=0;h<8;h++)u(h*1.7,-3+st(4*h)*1.8,.82,v?s:r);for(let h of[-1,1]){let m=12+h*2+st(o+h),y=-7+h;l(t,2.5,10,-3,m,y),f(m,y,x?2.4:1.6);let _=x?Gl(0,Pn(o*.43))**9*8:0;l(t,2.5,9,1,13,6,18+_,4+h*2+st(a*.52)),l(s,1.23,9,1,13,6,18+_,4+h*2+st(a*.52)),x&&d(17+_,3+h*2,3.6,2,s,-.65,.88)}if(v)for(let h=0;h<5;h++)n.poly(s,[h*2,-5,h*2-2,-10+Pn(h),h*2+2,-6],.45);!x&&!v&&l(r,1.8,-14,-1,-6,-6,5,-7,14,-4)}function Co(n){let{id:e,d:t,b:i,a:s,h:r,t:a,l:o,w:c,oval:l,dot:u,eye:d,poly:f,line:p,grad:x}=n,v=e===41,g=e===40;v&&Vl(n,-4,-5,12);let h=v?5:0;for(let y of[-1,1])for(let _=0;_<4;_++){let M=c*1.2+_*2.5+y,w=y*(22-_*3.7)+2*st(M),T=13-3*Gl(0,Pn(M)),E=[h+5*y,3,h+y*(16-_*2),1+_*1.4,h+w,T];p(_n,2.55,...E),p(_%2?s:i,1.48,...E),u(E[2],E[3],1,r),g&&!_&&l(w,T-2,3.8,1.7,i,y*st(c),.72)}let m=v?7:g?15:11;f(x(-8,9),[h-m,0,h-m*.67,-6,h+m*.67,-6,h+m,0,h+m*.54,8,h-m*.54,8],1);for(let y=-3;y<=3;y++)u(h+y*m*.23,1.5*Pn(y*3),1.14,y%2?r:s);for(let y of[-1,1]){let _=y===-1&&e===39,M=h+y*(_?17:v?10:18),w=_?-9+5*st(a*2):-2+2*st(c*.6+y);p(t,4,h+y*5,4,M,5,M,w),p(i,2,h+y*5,4,M,5,M,w);let T=_?7:4;l(M,w,T,T*.85,x(w-T,w+T,_?s:i),y*.4,.9),p(_?s:i,2.6,M+y*T*.6,w,M+y*T*.68,w-T,M,w-T*1.4),p(r,1.75,M-y*T*.4,w,M-y*T*.5,w-T*(1+.3*st(o*.5)));let E=h+y*4,b=-7.4+(v?st(c)*2:0);p(i,2.8,E,-3,E,b),d(E,b,1.8)}p(t,.85,h-2,4,h,5,h+2,4)}function Ro(n){let{id:e,d:t,b:i,a:s,h:r,l:a,w:o,t:c,poly:l,dot:u,oval:d,line:f,grad:p}=n,x=e===43,v=e===44,g=(x?3+st(o):v?5+3*st(o):3+3*st(o+.45))-n.f.chomp*3,h=x?19:15,m=M=>Math.sqrt(Gl(0,1-M*M))*(x?1+Pn(5*Hl*M)*.22:1);d(0,7,h,6,p(1,14),0,1);let y=[-7,9,-h,3];for(let M=-24;M<=24;M++){let w=M/24;y.push(w*h,3-(9+g)*m(w)+.5*Pn(M*1.57))}y.push(h,3,7,9),l(p(-16,9,v?t:i,r,t),y);for(let M=-10;M<=10;M++){let w=M*.095;f(M%2?t:r,.84,w*4,8,w*h,3-(8+g)*m(w))}if(v){d(0,1,13,7,p(-7,9,r,In,s),0,.75);let M=5+st(c)*.35;u(0,1,M+.6,t),u(0,1,M,p(-4,6,r,In,i)),u(-2,-1,1.45,In),u(1,-2.5,.65,In),f(r,.76,1,4,3,3,4,1)}if(x)for(let M=-2;M<=2;M++){let w=M*6;d(w,-1+Pn(M*a*.05),4,3.6+g*.55,i,M*.21,.72);for(let T=-1;T<=1;T++)u(w+1.7*T,-3+st(c+M+T),.9,T?s:r)}let _=[];for(let M=-16;M<=16;M++){let w=M/16,T=3+(g-2)*m(w);_.push(w*h,T)}l(p(1,14,x?r:i,r,t),[..._,9,12,0,14,-9,12]),f(r,1.3,..._);for(let M=-6;M<=6;M++)f(s,1,M*1.15,12-Kd(M)*.3,M*2.23,5+m(M/7)*(g-2))}function uu(n){let{b:e,a:t,h:i,w:s,d:r,poly:a,grad:o,line:c,dot:l}=n;for(let u=0;u<5;u++){let d=u*Hl*.4-Hl*.5+st(s*.28)*.14,f=Pn(d),p=st(d)*.72,x=st(s-u*2)*2,v=f*20-p*x,g=p*20+f*x;a(o(-14,15),[-p*7,f*6,f*12-p*3,p*12+f*3,v,g,f*12+p*3,p*12-f*3,p*7,-f*6]),c(t,2,0,0,v*.86,g*.86);for(let h=2;h<=5;h++)l(v*h/6,g*h/6,1,i)}l(0,0,5,e),l(0,0,2.9,t),l(0,0,1,r)}function Wl(n){let{id:e,d:t,b:i,a:s,h:r,t:a,w:o,line:c,dot:l,oval:u,eye:d,grad:f,fin:p}=n;if(e===46){for(let x=0;x<3;x++)for(let v of[-1,1])for(let g=0;g<6;g++){let h=9-x*8,m=g*2.6-8+st(o-g*.3+x)*2,y=v*(16-x*3-g*.85);p(h,0,m,y,1.2,g%2?i:s),l(h+m,.93*y,1,t)}for(let x=0;x<=30;x++)l(14-x,2*st(o-x*.2),4-x*.12,x%2?r:i);d(12,-1,1.3)}else{for(let x=0;x<8;x++)u(-10,0,1.6,7,r,x*.5+st(o)*.25,.62);u(0,3,16,8,f(-6,12,i,r,t),0,.92);for(let x=0;x<17;x++)l(11*st(7*x),2+4*Pn(x*4),.62,s);for(let x=-6;x<=6;x++)u(x*2,9+st(o-x*.87),2.25,1.5,r);for(let x of[-1,1]){let v=9+4*x;c(r,3,v,0,v+x*2,-10),u(v+x*2,-10,2.4,5,s,x*.32+st(a+x)*.22,.6),l(v,-10,.8,r)}d(12,1,1.2)}}var jd=[...Array.from({length:10},()=>lu),Bl,Bl,kl,kl,zl,zl,Cr,Cr,Cr,Cr,hu,Eo,Eo,Eo,Ao,Ao,Ao,Co,Co,Co,Ro,Ro,Ro,uu,Wl,Wl],Xl;function fu(n,e,t,i,s,r,a){if(!Xl){let y=document.createElement("canvas");y.width=176,y.height=128,Xl=y.getContext("2d")}let o=Xl;o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,176,128),o.setTransform(2,0,0,2,88,64),o.lineJoin="round",o.lineCap="round";let c=e.trunk,l=t===24||t===25||t===32,u=l||t===29||t>=33&&t<=35||t>=39&&t<=45,d=c<0?-1:1,f=t===26||t===27,p=Math.abs(c),x=t===28||t===30?-1:1,v=t===19||t===21||t===22||t===23?.83:t===33||f?.91:1,g=a*e.size*v,h=e.pulse*.32*Math.sin(e.beat)+(t===43||t===44?0:.035*Math.sin(e.finBeat*.41));o.save(),o.scale(u?1:d*x*(.21+.79*p),1),u||(o.globalAlpha=Math.min(1,.08+p*4.4));let m=au(o,e,t,i);if(jd[t-12](m),o.restore(),!u&&p<.48){o.save(),o.globalAlpha=Math.min(1,(.48-p)*3);let y=t===24||t===25?3.7:t===20?11:t===22?4.8:6,_=f?-9:0;m.oval(0,_,5.7,y,m.grad(_-y,_+y),0,.9);for(let M of[-1,1])m.eye(4*M,_-1.4,1.28);m.line(m.d,1,-1.6,_+1,1.6,_+1),o.restore()}if(i)for(let y=0;y<4;y++){let _=Math.max(0,Math.sin(e.clock*3+y*4));if(_>.25){let M=14*Math.sin(y*5),w=8*Math.cos(y*2);m.line("#fffacb",.72,M-_*2,w,M+_*2,w),m.line("#fffacb",.72,M,w-_*2,M,w+_*2)}}n.save(),n.translate(s,r),n.rotate((l?Math.acos(Math.max(-1,Math.min(1,c))):0)+h+(ti(t)?0:e.pitch*(u||f?.23:.9))),n.imageSmoothingEnabled=!1,n.drawImage(o.canvas,-44*g,-32*g,88*g,64*g),n.restore()}var{sin:Ds,cos:Rr,abs:Le}=Math,es=[["#cc351c","#ff791b","#ffcb64","#ff7224",10,1],["#1141b4","#1765ef","#42dcff","#ffdc27",11,1.06],["#fb9912","#ffe32a","#fff6a0","#ffb91a",13,.94],["#6b2bc9","#aa44ec","#ffabf4","#ffac20",7.6,1.04],["#0d779c","#5ce4ef","#f2ffff","#41b6e7",6,1.21],["#cf2350","#ff545d","#ffd481","#ff994b",8,.96],["#344576","#fff8d9","#fae3ad","#ffcf39",13,.91],["#996237","#f4c26c","#fff7c7","#f59038",12,.81],["#841934","#e96540","#ffb95f","#ff6034",11,1.06],["#0a8098","#18c7a4","#96f2ca","#7870ee",10,1.13],["#304e77","#8dc8e4","#edfbff","#3b8cbc",5,1.45],["#b01844","#fa5032","#ffaf38","#294894",12,.94]],Ir=[["#3870be","#9ce1ff","#ffffff","#ff9140"],["#5940da","#09dec4","#ffbcfb","#ff70ce"],["#7978aa","#fff5e6","#aaddff","#98f9ff"],["#c12e83","#ff9329","#ffec87","#c44580"],["#342176","#835cff","#e9f2ff","#34deed"],["#c6488e","#ff97be","#fff1f9","#ffe093"],["#a54808","#ffc637","#fff1c1","#ff7622"],["#b95102","#ff9731","#ffdc7a","#ffe542"],["#3d50af","#75d5ff","#ddf8ff","#b992ff"],["#07587b","#0ba88d","#f4eb77","#e3fa58"],["#412a93","#4675dd","#6cf9ee","#ab64fc"],["#6531b5","#148bdc","#96fff1","#ed70e4"]],Zt="#0c173a",Io=[-14,-11,-7,-2,3,7,11,14,16,18],Qd=[[.23,.39,.7,.93,1,.96,.82,.6,.41,.15],[.16,.36,.73,.94,1,.96,.78,.56,.31,.1],[.21,.53,.82,1,.97,.8,.53,.26,.14,.09],[.29,.47,.72,.91,1,.99,.8,.6,.4,.1],[.23,.38,.53,.75,.93,1,.94,.67,.46,.14],[.21,.37,.66,.95,1,.9,.72,.53,.28,.09],[.17,.47,.74,1,.96,.77,.51,.29,.16,.08],[.14,.28,.68,.94,1,.97,.83,.61,.41,.19],[.22,.5,.73,.91,1,.9,.69,.58,.36,.15],[.24,.43,.7,.91,1,.98,.88,.68,.41,.12],[.24,.48,.7,.87,1,.93,.71,.41,.28,.13],[.19,.51,.82,.96,1,.94,.77,.55,.33,.1]];function ep(n){return parseInt(n.slice(1),16)}function It(n,e,t){let i=1-t;return i*(n>>16)+t*(e>>16)<<16|i*(n>>8&255)+t*(e>>8&255)<<8|(i*(n&255)+t*(e&255)|0)}var Ln=3,du=new Map;function ql(n,e=!1){let t=e?~n:n,i=du.get(t);if(i)return i;let s=Ct(n),r=n>=Nt,a=es[s][4],[o,c,l,u]=(r?Ir[s]:es[s]).slice(0,4).map(b=>ep(String(b))),d=document.createElement("canvas"),f=d.width=36*Ln,p=d.height=30*Ln,x=d.getContext("2d"),v=x.createImageData(f,p),g=v.data,h=r?16776689:16775654,m=r?2496839:792892,y=It(m,o,.42),_=Qd[s],M=r?16774087:12778239;function w(b,S,R){let D=R<-.72?o:R<-.39?It(o,c,.56):R<-.19?It(o,c,.83):R>.54?l:R>.35?It(c,l,.66):R>.17?It(c,l,.28):c;if(e){let L=Le(b-2);return s===0&&L>10?h:s===6&&L<3?m:s===7&&R<-.48&&Le(L-5)<1.6?y:s===8&&Le(L-3+S*.24)<1.1?h:s===2&&L>9?m:D}let P=b+.024*S*S;switch(s){case 0:{let L=Math.min(Le(b+11-.1*S)-1.1,Le(P+1)-1.55-Math.max(0,1-Le(S)/3)*1.6,Le(b-7.1-.13*S-.018*S*S)-1.35);if(L<1.04)return L<0?R>.38?12443125:h:r?3232133:m;if(r&&b<6&&Le(R)<.2)return 15728383;if(r&&b>9)return R>.48?l:u;break}case 1:if(r&&Le(S-3.1+Ds(b*.38)*1.6)<.51)return 16774578;if(b<-9&&Le(S)<(-b-8)*.68)return u;if((b+2)**2/32+(S+2.6)**2/4.4>1&&((S+3+.02*(b-1)**2)**2/21+(b-2)**2/109<1||b<1&&Le(S+1+.18*b)<1.6))return m;if(r&&Le(S-3+Rr(b*.46)*1.4)<.8)return l;break;case 2:{let L=Math.hypot(b+6,S+5);if(L<3.65)return L<2.36?m:L<2.98?h:r?u:16287760;if(Le(b-11.4-S*.27)<2.6)return Le(b-11.4-S*.27)<1.65?m:h;if(b<7&&Le((b+.55*Le(S-1)+24)%3.6-1.8)<.48)return r?o:16030234;break}case 3:if(Le(S+1.5+.024*b*b)<.35&&b>0)return r?16769685:7727871;if(b<-3+1.3*Ds(S*.6)+.23*S)return R<-.4?It(u,o,.33):R>.4?It(u,h,.43):u;if(Le(S+2.7+.02*(b-6)**2)<.78&&b>2)return m;if(r&&R<-.24&&b<10)return 15286140;break;case 4:if(S>1&&S<2&&b<10)return r?10660863:10158079;if(Le(S+.4+.009*b*b)<.65)return h;if(S<0&&S>-2.1-.009*b*b)return m;if(r&&S<0&&Rr(b*2.1+S*1.2)>.85)return l;break;case 5:if(b<6&&Le(S+.026*b*b)<.38&&Rr(2*b)>.06)return 16774320;if(Le(S-2+.53*(b-6))<.8&&b>2)return r?15357083:12265575;if(b<7&&Le(S+2+.022*b*b)<.72)return r?h:16759626;if(r&&R<-.52)return 15361690;break;case 6:if(D=r?D:h,Le(b+6-.34*S)<2.17&&r)return 12407335;if(Le(b-8-.32*S)<1.72&&r)return 12079386;if(!r&&b<-6&&R<-.58)return u;if(Le(b+6-.34*S)<3.2||Le(b-8-.32*S)<2.7)return r?8663341:m;if(b<-7&&S>1)return u;if(r&&Le(b-.32*S)<1)return h;break;case 7:{if(R>.08+.09*Rr(b*.64))return l;let L=Math.hypot((b+24+Math.floor((S+15)/4)%2*2.6)%5.2-2.6,(S+15)%4-2);if(L<1.5)return L>1.22?16768640:r?L<.84?h:o:L<.85?m:y;break}case 8:{let L=(b+24-S*.39+Ds(S*.65+b*.3)*.62)%5.2;return L<.85||L>4.7?h:L>2.35&&L<2.81?l:L<1.56||L>3.72?o:D}case 9:{if(b>15)return S<.6?h:9952220;if(b>8&&Le(S-3+.19*b)<.41)return 16762473;if(b>7){if(Le(S-2.2*Ds((b-7)*.7))<.72||Le(S+5-.39*(b-9))<.6)return u}else{let L=(S+16)%4-2,k=(b+28+Math.floor((S+16)/4)%2*2.1)%4.2;if(Le(k-1-.42*L*L)<.68)return o;if(Le(k-2-.42*L*L)<.57)return r?l:7339990}break}case 10:if(b<10&&Le(S-.63)<.38)return 16056319;if(b<9&&Le(S+.7+.004*b*b)<.72)return m;if(S<0&&b<8&&(b+26-S*.45)%3.3<1.22)return y;if(b>10&&Le(S-.7)<.36)return m;break;case 11:if(b<9&&R<.47&&Le((b+23-S*.16)%4.75-2.37)<1.05-.74*R&&S<3+2*Ds(b*1.3))return r?4268921:m;if(b<-7&&Le(S)>3.7&&Rr(b*2.5+S)>.25)return r?16766975:7724287;if(b<-8&&Le(S)>2)return u;if(Le(b-1)<7&&Le(R)<.38)return r?4781803:16749351}return D}function T(b,S,R){let D=4*(S*f+b);g[D]=R>>16,g[D+1]=R>>8&255,g[D+2]=R&255,g[D+3]=255}let E=new Uint8Array(f*p);for(let b=0;b<f;b++){let S=(b+.5)/Ln-16;if(S<-14||S>18)continue;let R=Io.findIndex(J=>J>=S),D=(S-Io[R-1])/(Io[R]-Io[R-1]),P=_[R-1],L=_[R],k=(L-(_[R-2]??P))*.5,z=((_[R+1]??L)-P)*.5,N=a*(e?Math.sqrt(1-((S-2)/16)**2):P+(L-P)*D*D*(3-2*D)+D*(1-D)*(k*(1-D)-z*D)),O=e?0:(s===7?.25:s===10?.48:s===6||s===2?1.58:1)*Math.max(0,(S-9)/9);for(let J=0;J<p;J++){let ae=(J+.5)/Ln-15,me=(ae-O)/N;if(Le(me)>1)continue;let ge=w(S,ae,me),$e=e?Le(S-2)/16:Math.abs(S-3)/19,tt=me*.73+$e*.32;if(tt>.35&&(ge=It(ge,2564182,tt>.74?.4:tt>.56?.24:.115)),me>.89&&(ge=It(ge,7786239,.39)),me<-.79&&(ge=It(ge,8511487,me<-.92?.61:.26)),!e&&Le(me)<.74&&S<6&&s!==7&&s!==9){let Y=ae+.016*(S-1)**2,j=Math.floor((Y+30)/2),xe=(Y+30)%2-1,ve=(S+30+1.24*(j%2))%2.48-.78*xe*xe,Ge=Ds(j*7+Math.floor((S+30+1.24*(j%2))/2.48)*4.3);ve>.13&&ve<.49?ge=It(ge,y,.135):ve>.54&&ve<1.16&&xe<.15&&xe>-.65&&(ge=It(ge,M,Ge>.78?.41:Ge>0?.19:.085))}if(!e&&S>5&&S<12&&Le(ae)<a*.56){let Y=S-6.1-.08*(ae+.65)**2;Le(Y)<.32?ge=It(ge,y,.6):Y>.32&&Y<.96&&(ge=It(ge,h,.52)),(S-10)**2/5+(ae-1.6)**2/1.4<1&&s!==10&&(ge=It(ge,r?16756703:16746616,.37)),Le(S-10+.48*ae)<1.82&&Le(ae-1)<.3&&(ge=It(ge,h,.65))}let ze=me+.64+.003*(S-2)**2;Le(ze)<.12&&S>-8&&S<12&&me<-.26&&(ge=It(ge,M,Le(ze)<.058?.37:.14)),me<-.84&&S>-3&&S<10&&(ge=It(ge,16777215,.39)),!e&&r&&S<6&&Le(me)<.68&&(b*17+J*37)%197===0&&(ge=16775340),T(b,J,ge),E[J*f+b]=1}}for(let b=2;b<p-2;b++)for(let S=2;S<f-2;S++){let R=b*f+S;E[R]||(E[R+1]||E[R-1]||E[R+f]||E[R-f]?T(S,b,It(m,o,b<p/2?.52:.29)):(E[R+2]||E[R-2]||E[R+f*2]||E[R-f*2]||E[R+1+f]||E[R+1-f]||E[R-1+f]||E[R-1-f])&&T(S,b,m))}return x.putImageData(v,0,0),du.set(t,d),d}var pu=[[[10,5,6,11,3,12,-1,11,-3,10,-6,12,-9,12,-12,10,-13,5],[4,7,-5,11,-9,10,-12,7,-12,3]],[[11,6,7,10,2,12,-5,13,-10,12,-13,8,-14,4],[9,5,4,10,-4,12,-10,11,-13,8,-13,3]],[[9,6,4,13,0,16,-5,18,-9,17,-12,14,-13,9,-13,4],[7,6,0,13,-6,15,-11,13,-13,8,-13,4]],[[10,4,5,8,-1,9,-6,10,-12,10,-10,7,-13,4],[4,4,-3,9,-11,10,-10,6,-12,3]],[[-3,3,-7,7,-10,9,-14,9,-12,6,-13,2],[-5,2,-10,6,-14,7,-12,4,-12,1]],[[9,4,6,9,4,10,2,14,1,16,0,11,-3,9,-8,10,-12,9,-12,4],[4,4,-2,9,-9,12,-12,13,-10,8,-12,3]],[[9,5,3,12,-2,16,-6,18,-10,16,-13,11,-14,4],[6,6,0,14,-6,16,-10,14,-12,10,-12,4]],[[-5,5,-8,11,-11,13,-14,12,-12,8,-11,3],[-6,4,-9,8,-12,9,-11,3]],[[12,3,11,10,7,11,4,14,0,13,-5,15,-11,13,-14,10,-13,4],[7,4,1,11,-6,15,-11,16,-14,12,-12,4]],[[11,4,8,9,4,12,-3,13,-9,13,-13,12,-12,7,-14,3],[6,4,0,10,-7,11,-13,10,-12,3]],[[-4,2,-7,6,-11,7,-14,7,-11,2],[-4,2,-10,7,-14,7,-12,3]],[[11,4,8,11,4,14,-2,15,-7,15,-11,14,-13,11,-14,6,-13,3],[8,5,3,12,-3,14,-8,14,-12,12,-13,7,-13,3]]],mu=new Map;function xu(n){let e=mu.get(n);if(e)return e;let t=Ct(n),i=n>=Nt,[s,r,a,o]=i?Ir[t]:es[t],c=[0,1,2,6,9,11].includes(t),l=[0,1,2,9].includes(t)?r:o,u=t===11||t===9||t===1?i?"#ffbdf6":"#57efff":t===0?"#ffedcf":a,d=document.createElement("canvas");d.width=102,d.height=126;let f=d.getContext("2d");f.translate(51,63),f.scale(3,3);function p(x,v){f.save(),f.scale(1,v);let g=new Path2D;g.moveTo(x[0],x[1]);for(let y=2;y<x.length;y+=2)g.lineTo(x[y],x[y+1]);g.lineTo(x[x.length-2]+1.55,.55),g.lineTo(x[0]-.45,.55),g.closePath();let h=Math.max(...x.filter((y,_)=>_%2)),m=f.createLinearGradient(-2,h*.38,-2,h);m.addColorStop(0,Zt),m.addColorStop(.38,s),m.addColorStop(.81,l),m.addColorStop(1,u),f.fillStyle=m,f.fill(g),f.lineJoin="round",f.strokeStyle=Zt,f.lineWidth=1.34,f.stroke(g),f.clip(g);for(let y=-15;y<=11;y+=1.62)f.beginPath(),f.moveTo(y+6,2),f.quadraticCurveTo(y+1,h*.8,y,h+1),f.lineWidth=.38,f.strokeStyle=a+"b8",f.stroke(),f.translate(.48,0),f.strokeStyle=Zt+"55",f.stroke(),f.translate(-.48,0);if(t===11||t===9||t===8||t===2){f.fillStyle=u;for(let y=0;y<7;y++)f.fillRect(-12+y*2,h-2.4-(y-4)**2*.175,.74,.74)}c&&(f.lineWidth=2.15,f.strokeStyle=t===9?o:Zt,f.stroke(g)),f.strokeStyle=u,f.lineWidth=c?.84:1.16,f.stroke(g),v>0&&(f.fillStyle="#15165142",f.fillRect(-17,0,34,20)),f.restore()}return p(pu[t][0],-1),p(pu[t][1],1),t===10&&p([6,3,2,8,-2,10,0,7,-2,3],-1),mu.set(n,d),d}var gu=new Map;function _u(n){let e=gu.get(n);if(e)return e;let t=Ct(n),s=n>=Nt?"#59ffef":["#ffb02c","#ffce6f","#ffb031","#63e9ff","#9affff","#ffb344","#ffc72b","#47ecff","#ffab38","#ff7750","#ffde79","#57cbff"][t],r=document.createElement("canvas");r.width=r.height=20;let a=r.getContext("2d");for(let o=0;o<20;o++)for(let c=0;c<20;c++){let l=c-9.5,u=o-9.5,d=Math.hypot(l,u);if(d>9.7)continue;let f=Math.hypot(l-.75,u+.4),p=d>8.58?Zt:d>7.64?u<0?"#713854":"#fff3ce":u<-3?"#584266":u>4?"#ffeb99":s;f<6.05&&(p=u>3?"#193970":"#04122f"),f<6.2&&u>3.8&&l<1&&(p="#377db1"),Math.hypot(l+2.25,u+3.25)<2.75&&(p="#ffffff"),Math.hypot(l-3.4,u-2.6)<1.26&&(p="#92faff"),a.fillStyle=p,a.fillRect(c,o,1,1)}return gu.set(n,r),r}var{sin:Mt,cos:Pr,abs:ts}=Math;function Po(n,e,t,i,s){if(e.k>=Nt*2)return ou(n,e,t,i,s,vu);vu(n,e,t,i,s)}function vu(n,e,t,i,s){let r=Ct(e.k),a=e.k>=Nt;if(r>=12)return fu(n,e,r,a,t,i,s);let[o,c,l,u]=a?Ir[r]:es[r],[,,,,d,f]=es[r],{g:p,offset:x,bend:v,push:g}=tu(e),h=e.trunk,m=ts(h),y=h<0?-1:1,_=e.beat,M=Mt(_)*e.pulse,w=e.finBeat,T=Mt(w*.5),E=.5+.5*m,b=$=>x($)*m,S=s*e.size>.66;n.save(),n.translate(t+M*2,i+s*e.size*(T*.31*p.lift+Mt(_)*.18*g)+M*3),n.rotate(e.pitch+.024*Mt(_-.8)*g*p.flex+.59*M),n.scale(s*e.size*f,s*e.size),n.imageSmoothingEnabled=!1,n.lineJoin="round";let R=n.globalAlpha;function D($,ee,re=0){n.beginPath();for(let Ne=0;Ne<ee.length;Ne+=2)n.lineTo(ee[Ne],ee[Ne+1]);n.closePath(),n.fillStyle=$,n.fill(),re&&(n.lineWidth=re,n.strokeStyle=Zt,n.stroke())}function P($,ee,re,Ne,_e,Pe=.55){n.strokeStyle=$,n.lineWidth=Pe,n.beginPath(),n.moveTo(ee,re),n.lineTo(Ne,_e),n.stroke()}let L=2*h-15*y*E,k=m*L+(1-m)*(-9*e.tailFace),z=b(-13),N=(e.tailFace+e.tipFace)*.5,O=Qi(ts(N)*1.65,0,1),J=g*p.sweep*O;n.save(),n.globalAlpha=R*Qi(ts(N)*4-.68,0,1);let ae=Mt(_-3.6),me=k-6*e.tailFace-6*e.tipFace+N*1.55*J*ae*ae,ge=z*.94+3.05*J*ae+3.1*v*O,$e=[-1,2,1,3,5,5.5,2,-1,-1,2,6,0][r],tt=[6,7,6,6,6,8,6,4,8,7,7,6][r]*(.16+.84*O**2)*(.93+.12*v+.07*Pr(_-3.22)),ze=$=>me+N*($e*(1-ts($))*(.55+.45*O)+($e<1?3*$*$:0)+$*(ge-z)*.33),Y=$=>ge+tt*$+.66*J*(Mt(_-3.6-ts($)*.84)-ae),j=k-3.4*N,xe=z+1.43*J*Mt(_-2.91)+1.8*v*O,Ie=[k+h*1.4,z-1.82,j,xe-2.24];for(let $=-4;$<=4;$++)Ie.push(ze($/4),Y($/4));Ie.push(j,xe+2.24,k+h*1.4,z+1.82);let ve=n.createLinearGradient(k,z,me,ge);if(ve.addColorStop(0,o),ve.addColorStop(.31,u),ve.addColorStop(.72,u+"ec"),ve.addColorStop(1,l+"e6"),D(ve,Ie,.95),n.save(),n.clip(),S)for(let $=-4;$<4;$++){let ee=$/4,re=ee+.25,Ne=.8*N;P(l+"d9",ze(ee)+Ne,Y(ee),ze(re)+Ne,Y(re),.63),(r===8||r===7||r===2||r===11||a)&&(n.fillStyle=a?"#fffad1":r===11?"#73f8ff":Zt+"bc",n.fillRect(k+(ze(ee)-k)*.68-.4,z+(Y(ee)-z)*.68-.4,.86,.86))}if(S){for(let $=-3;$<=3;$++){let ee=$/4;n.beginPath(),n.moveTo(k,z+ee),n.quadraticCurveTo(j,xe+ee*1.9,ze(ee),Y(ee)),n.lineWidth=.64,n.strokeStyle=$%2?"#fffbc68f":"#24185066",n.stroke()}if([0,1,8,9].includes(r))for(let $=-4;$<4;$++){let ee=$/4,re=ee+.25;P(r===9?l:Zt,ze(ee)+N*1.35,Y(ee)*.91+ge*.09,ze(re)+N*1.35,Y(re)*.91+ge*.09,.82)}}n.restore(),n.restore(),n.save(),n.scale(y*Math.max(m,.075),1);let Ge=(r===7?1.3:.42)*Mt(w-1.2);if(n.transform(1,-b(-11)/14,.045*Mt(_-1.45)*m,1+.047*Ge+.05*v,0,b(-4)),n.drawImage(xu(e.k),-17,-21,34,42),r===6){let $=2.5*Mt(w*.73-1.6)+1.4*Mt(_-2.8)+v*3,ee=n.createLinearGradient(0,-13,0,-26);ee.addColorStop(0,u),ee.addColorStop(.46,l),ee.addColorStop(1,"#fffef3"),n.beginPath(),n.moveTo(-.6,-d+1),n.bezierCurveTo(-4,-22,-6,-27,-15,-26+$*.6),n.quadraticCurveTo(-21,-25+$,-24,-27+$),n.bezierCurveTo(-19,-22+$,-14,-25+$,-10,-21),n.quadraticCurveTo(-8,-19,-8,-10),n.closePath(),n.lineWidth=1.15,n.strokeStyle=Zt,n.stroke(),n.fillStyle=ee,n.fill(),n.beginPath(),n.moveTo(-5,-14),n.quadraticCurveTo(-6,-24,-14,-25+$*.72),n.lineWidth=.78,n.strokeStyle=u,n.stroke(),P("#ffffffdc",-3,-16,-6,-21,.57)}if(r===8)for(let $=-3;$<=3;$++){let ee=$*5.5-3+Mt(w-.4*$)*1.6,re=-22+ts($)*2+Mt(_*.4+$);D(u,[$*3-2,-6,ee,re,$*3+2,-7],1),P(l,$*3,-8,ee,re,.8);for(let Ne of[.44,.69,.85]){let _e=$*3+(ee-$*3)*Ne,Pe=-7+(re+7)*Ne;P(Ne===.69?o:l,_e-.74,Pe,_e+.74,Pe,.88)}P(Zt,($*3+ee)*.5-1,(re-7)*.5,($*3+ee)*.5+1,(re-7)*.5,1.2)}n.restore();let yt=Qi((m-.07)*2.55,0,1);if(n.save(),n.translate(2*h,0),n.scale(y*E,1),yt<1&&(n.globalAlpha=R*(1-yt**12),n.drawImage(ql(e.k,!0),-18,-15,36,30)),yt>0){n.globalAlpha=R*yt;let $=ql(e.k);if(!S)n.drawImage($,-18,-15,36,30);else{let ee=s*e.size>1.45?2:4;for(let re=0;re<24*Ln;re+=ee){let Ne=re/Ln-16;n.drawImage($,re,0,ee+1,$.height,Ne,b(Ne+.5*ee/Ln)-15,(ee+1)/Ln,30)}n.drawImage($,24*Ln,0,12*Ln,$.height,8,-15,12,30)}}n.restore();let U=h+.34*(e.face-h),it=.57+e.chomp*(1.4+Mt(_*2));D(Zt,[16*U-1.65,1.5,16*U+1.65,1.53-.1*m,16*U+1,1.6+it,16*U-1,1.5+it]),e.chomp>.25&&P("#ff9877",16*U-.8,1.7+it*.6,16*U+.8,1.7+it*.6);for(let $ of[-1,1]){let ee=Qi(1+Math.min(0,$*U)*3.3+.28,0,1);if(!ee)continue;n.globalAlpha=R;let re=$*U<0?$*(5+ts(U)*9):(r===2||r===6?5:6)*U+$*5,Ne=-d*.29;n.save(),n.translate(re,Ne);let _e=r===10?1.81:r===7?3.15:2.57;n.scale(ee*_e/2.5,(.65+.35*ee)*_e/2.5),n.drawImage(_u(e.k),-2.86,-2.86,5.72,5.72),n.restore();let Pe=e.wing,bt=[.89,1,.82,.79,1.75,.86,.9,.7,1.74,.98,.7,.95][r],Ke=5*h+$*(1-m)*5,I=w+.55*$*(1-m)+.41*$*e.turn,A=Mt(I+.22*Mt(I)),G=p.fan*(1-.36*e.effort+.46*v)*(1-Pe),q=-(8+Pe*8+1.45*G*Pr(I))*h*bt+$*(1-m)*(8+2*A)*ee,Q=1.56+A*G*1.72+Pe*8+b(-4)*.47,Z=bt*(4.1+G*Pr(I-.43)+Pe*2+1.16*v),Ae=[0,1,5,7,8,9].includes(r)?u:c,oe=r===4||r===10,ye=le=>Ke+q*(oe?1-.66*le:1-.35*le*le+.07*Mt(le*3)),be=le=>Q+Z*(oe?le*.62:le)+G*.94*(Mt(I-le*1.28)-Mt(I)),te=[Ke,.6,Ke+q*.72,Q-.47];for(let le=0;le<=5;le++)te.push(ye(le/5),be(le/5));te.push(Ke+q*.34,be(1)-.55,Ke,2.85),n.globalAlpha=R*ee*.88;let he=n.createLinearGradient(Ke,0,Ke+q,Q+Z*.68);if(he.addColorStop(0,o),he.addColorStop(.37,Ae),he.addColorStop(.81,(r===4?u:Ae)+"c0"),he.addColorStop(1,l+"da"),D(he,te,.62),S)for(let le=0;le<5;le++){let de=le/5;P(r===0?Zt:l+"ef",ye(de),be(de),ye(de+.2),be(de+.2),r===0?.65:.38)}if(S){for(let le=0;le<4;le++){let de=.1+.25*le;P(le%2?"#ffffff97":"#15254e66",Ke,1+le*.34,ye(de),be(de),r===8?.76:.33)}P("#fffccebe",Ke,.67,Ke+q*.72,Q-.39,.57)}if(r===8)for(let le=0;le<5;le++){let de=le*.25;P(le%2?l:u,Ke,1+le*.42,ye(de)+q*(.1+.09*Pr(le)),be(de)+le*.91,1.14),P(Zt,ye(de)-q*.18,be(de)*.9,ye(de)-q*.13,be(de)*.94,.94)}}if(n.globalAlpha=R,a&&S)for(let $=0;$<3;$++){let ee=.12+1.07*(.5+.5*Mt(e.clock*3+$*2))**3,re=Pr(e.clock*.66+$*2.1)*21,Ne=Mt(e.clock*.66+$*2.1)*17;n.fillStyle="#fffdba",n.fillRect(re-.45,Ne-ee,.9,2*ee),n.fillRect(re-ee,Ne-.45,2*ee,.9)}n.restore()}var Yl=n=>mt[n.spec].name+"  Lv."+n.level;function yu(n,e,t,i){let{button:s,line:r,tank:a}=i,o=e.save,c=null;function l(m){i.show(m,"work"),c=null}function u(m){let y=mt[m.spec];return m.id+" \xB7 "+Yl(m)+`
`+y.cols+"\xD7"+y.rows+" \u683C   /   \u5BB9\u91CF "+mn(m,o.rank)+(m.spec==="cylinder"?"   /   "+Yi[m.light]:"")}function d(m,y,_){let M=o.individuals.find(b=>b.uid===m),w=s("#"+m+"  "+En[M.kind]+`
`+po(M.kind)+" \xB7 "+M.score+" \u5206",_);w.className="pick",w.setAttribute("aria-pressed",String(y));let T=document.createElement("canvas");T.width=104,T.height=76;let E=new Ls(M.kind,0,0,1);return E.size=1,E.beat=0,Po(T.getContext("2d"),E,52,38,1.45),w.prepend(T),w}function f(m){let y=ji(n.record,m),{before:_,after:M,cost:w,capacity:T}=y,E=m.i;l(m.action==="upgrade"?"\u5347\u7EA7\u9884\u89C8":"\u786E\u8BA4\u53D8\u66F4");let b=mn(_,o.rank);if(r(br[M.level-1]+"   Lv."+M.level,"tierName"),r(mt[M.spec].name+"   \xB7   "+M.id+"   /   \u5BB9\u91CF "+b+" \u2192 "+T,"highlight"),m.action==="upgrade"){let L=r("","stepRow");mt[M.spec].capacity.forEach((N,O)=>{let J=document.createElement("span");J.innerText="Lv."+(O+1)+`
`+mn({...M,level:O+1},o.rank)+" \u53EA",O+1===M.level&&(J.className="next"),L.append(J)});let k=!1,z=s("\u67E5\u770B\u539F\u7F38",()=>{k=!k,t.focus(E,k?void 0:M),z.innerText=k?"\u67E5\u770B\u5347\u7EA7\u540E":"\u67E5\u770B\u539F\u7F38"})}else y.swap&&r(_.id+" "+Yl(_)+" \u5C06\u4F5C\u4E3A\u7A7A\u7F38\u5165\u5E93");m.action==="light"&&r("\u706F\u8272   "+Yi[M.light]);let S=o.coins-w,R;try{R=Nl(n.record,m)}catch(L){r(L.message,"warning")}if(r((w?w+" \u91D1":"\u514D\u8D39")+"   \xB7   \u4F59\u989D "+o.coins+(S>=0?" \u2192 "+S:""),"sum"),t.focus(E,M,R?.next.save.exhibits[E].residents),R){let L=R.next.save.exhibits[E].residents.length;r("\u5728\u5C55 "+L+" \u53EA  \xB7  \u9020\u666F\u4FDD\u7559 "+o.exhibits[E].decor.length+` \u4EF6
\u7968\u4EF7 `+e.rep.price+" \u2192 "+R.ticket+" \u91D1"+(m.action==="upgrade"?"   \xB7   \u6210\u957F +12 XP":""))}m.remove.length&&r("\u8F6C\u5165\u6682\u517B   #"+m.remove.join("\u3001#")),m.add.length&&r("\u8F6C\u5165\u5C55\u7F38   #"+m.add.join("\u3001#")),c={...m,cost:w,capacity:T,valid:!!R};let D=!1,P=s(m.action==="upgrade"?"\u786E\u8BA4\u5347\u7EA7":"\u786E\u8BA4\u53D8\u66F4",()=>{if(D||!R)return;let L=Jh(n,m);D=!0,l(m.action==="upgrade"?"\u5347\u7EA7\u6210\u529F":"\u5E03\u7F6E\u5B8C\u6210"),t.rebuild(E,m.action==="upgrade"||y.swap),r("\u2726  "+br[M.level-1]+"  \u2726","tierName prize"),r(Yl(M)+" \xB7 "+M.id,"highlight"),r("\u5BB9\u91CF "+b+" \u2192 "+T+" \u53EA","sum prize"),y.swap&&r(_.id+" \u5DF2\u5165\u5E93 \xB7 \u53EF\u514D\u8D39\u590D\u7528"),r("\u5269\u4F59 "+o.coins+" \u91D1   \xB7   \u95E8\u7968 "+L.ticket+" \u91D1"),s("\u5B8C\u6210",()=>a(E),!0),M.level<5?s("\u7EE7\u7EED\u5347\u7EA7",()=>f(Ki(n.record,E,"upgrade"))):r("\u5DF2\u8FBE\u5230\u6700\u9AD8\u7B49\u7EA7","highlight")},!0);P.disabled=!R,(y.swap||m.action==="move")&&s("\u91CD\u65B0\u6446\u653E",()=>x(m)),s("\u53D6\u6D88",()=>a(E))}function p(m){let y=ji(n.record,m),_=m.i,M=m.action==="residents",w=o.exhibits[_].uids;l(M?"\u8C03\u6574\u5C45\u6C11":"\u9009\u62E9\u6682\u517B\u4E2A\u4F53"),t.focus(_,y.after);let T=r("","highlight"),E=s("\u6838\u5BF9\u540D\u5355",()=>f(m),!0);s("\u53D6\u6D88",()=>a(_));let b=()=>{let R=w.length-m.remove.length+m.add.length;T.innerText=M?"\u5728\u5C55 "+R+" / "+y.capacity+"   \xB7   \u9009\u4E2D\u540E\u79FB\u5230\u53E6\u4E00\u4FA7":"\u8FD8\u9700\u9009\u62E9 "+(y.needed-m.remove.length)+" \u53EA\u8F6C\u5165\u6682\u517B\u7BB1",E.disabled=M?R>y.capacity||!(m.add.length+m.remove.length):m.remove.length!==y.needed};function S(R,D){for(let P of R){let L=d(P,D.includes(P),()=>{let k=D.indexOf(P);k>=0?D.splice(k,1):(M||D.length<y.needed)&&D.push(P),L.setAttribute("aria-pressed",String(D.includes(P))),b()})}}if(r("\u5728\u5C55 \xB7 \u52FE\u9009\u8F6C\u5165\u6682\u517B\u7BB1"),S(w,m.remove),M){let R=new Set(o.exhibits.flatMap(P=>P.uids)),D=o.individuals.filter(P=>!R.has(P.uid)).map(P=>P.uid);r("\u6682\u517B\u7BB1 \xB7 "+D.length+" \u53EA"),S(D,m.add)}b()}function x(m){let{after:y,needed:_,swap:M,cost:w}=ji(n.record,m),T=m.i;l("\u6446\u653E\u5C55\u7F38"),r(u(y),"highlight"),r("\u70B9\u6309\u6216\u62D6\u52A8\u5B9A\u4F4D\uFF0C\u9EC4\u8272\u4E3A\u89C2\u8D4F\u70B9\u3002");let E=r(""),b=!1;function S(D,P){if(b&&D===m.col&&P===m.row)return;b=!0,m.col=D,m.row=P;let L=Es({...o.tanks[T],col:D,row:P},y,T),k="";try{Ul(n.record,m)}catch(z){k=z.message}E.className=k?"warning":"highlight",E.innerText=k||"\u53EF\u653E\u7F6E   \xB7   \u7B2C "+(D+1)+" \u5217\uFF0C\u7B2C "+(P+1)+" \u884C",t.draw(L,!k),R.disabled=!!k,c={...m,cost:w,valid:!k,error:k}}for(let[D,P,L]of[["\u2190",-1,0],["\u2191",0,-1],["\u2193",0,1],["\u2192",1,0]])s(D,()=>S(m.col+P,m.row+L));r((w?"\u8D2D\u7F6E "+w+" \u91D1":"\u514D\u8D39")+(_&&M?"   \xB7   \u9700\u6682\u517B "+_+" \u53EA":""));let R=s(_&&M?"\u9009\u62E9\u6682\u517B":"\u4E0B\u4E00\u6B65",()=>_&&M?p(m):f(m),!0);M&&s("\u91CD\u9009",()=>v(T)),s("\u53D6\u6D88",()=>a(T)),t.place(T,S),S(m.col,m.row)}function v(m){l("\u66FF\u6362\u5C55\u7F38"),t.focus(m),r("\u5C55\u7F38\u4ED3\u5E93   \xB7   "+o.fleet.stock.length+" \u53E3","highlight"),o.fleet.stock.length||r("\u65E7\u7F38\u4F1A\u81EA\u52A8\u5165\u5E93\uFF0C\u518D\u6B21\u4F7F\u7528\u514D\u8D39\u3002");function y(_,M){let w=mt[_.spec],T=o.fleet.stock.filter(R=>R.spec===_.spec).length,E=M?w.name+"   "+w.price+` \u91D1
`+w.cols+"\xD7"+w.rows+" \u683C   Lv.1 \xB7 "+mn(_,o.rank)+" \u53EA"+(T?"   \u5E93\u5B58 "+T:""):u(_)+"  \xB7  \u514D\u8D39",b=s(E,()=>{let R=Ki(n.record,m,M?"buy":"reuse",M?_.spec:_.id);l("\u89C4\u683C\u9884\u89C8"),t.focus(m,_),r(u(ji(n.record,R).after),"highlight"),r("\u5BB9\u91CF\u4E0A\u9650   "+w.capacity[4]+" \u53EA   \xB7   "+(M?w.price+" \u91D1":"\u4ED3\u5E93\u590D\u7528\u514D\u8D39"));let D=(M?w.price:0)-o.coins;D>0&&r("\u8FD8\u5DEE "+D+" \u91D1","warning"),T&&M&&r("\u4ED3\u5E93\u5DF2\u6709 "+T+" \u53E3\u540C\u89C4\u683C\u5C55\u7F38\uFF0C\u53EF\u8FD4\u56DE\u514D\u8D39\u9009\u7528\u3002"),s("\u9009\u62E9\u4F4D\u7F6E",()=>x(R),!0).disabled=D>0,s("\u91CD\u9009",()=>v(m)),s("\u53D6\u6D88",()=>a(m))});b.className="pick";let S=document.createElement("span");S.className="mini "+_.spec,S.innerText="L"+_.level,b.prepend(S)}for(let _ of o.fleet.stock)y(_,!1);r("\u8D2D\u7F6E\u65B0\u7F38   \xB7   \u4F59\u989D "+o.coins+" \u91D1","highlight");for(let _ of yr)y({spec:_,id:"",level:1,light:0},!0);s("\u8FD4\u56DE",()=>a(m))}function g(m,y){let _={...o.fleet.active[m],level:y};l("\u4E94\u7EA7\u5916\u89C2 \xB7 "+mt[_.spec].name),t.focus(m,_),r("\u81EA\u7531\u9884\u89C8 \xB7 \u4E0D\u6D88\u8017\u91D1\u5E01","highlight");let M=["\u6696\u6728\u677F\u4E0E\u94C6\u9489\uFF0C\u7425\u73C0\u8272\u5E95\u7802","\u94F6\u8272\u5305\u89D2\u4E0E\u51B0\u84DD\u706F\u5E26","\u78A7\u7389\u5E95\u5EA7\u4E0E\u6447\u66F3\u7684\u6C34\u8349","\u60AC\u6D6E\u91D1\u8FB9\u4E0E\u53CC\u5C42\u6D41\u5149","\u68F1\u9762\u6C34\u6676\u4E0E\u6781\u5149\u6C34\u8272"];for(let w=1;w<=5;w++){let T=s("Lv."+w+"   "+br[w-1]+"  \xB7  "+mn({..._,level:w},o.rank)+` \u53EA
`+M[w-1],()=>g(m,w));T.className="pick grade g"+w,T.setAttribute("aria-pressed",String(y===w))}s("\u8FD4\u56DE\u5C55\u7F38",()=>a(m),!0)}function h(m){let y=o.fleet.active[m];r(br[y.level-1]+"   \xB7   "+mt[y.spec].cols+"\xD7"+mt[y.spec].rows+" \u683C","tierName"),s(y.level===5?"\u5DF2\u6EE1\u7EA7":"\u5347\u7EA7 \xB7 "+ho(y)+" \u91D1",()=>f(Ki(n.record,m,"upgrade")),!0).disabled=y.level===5,s("\u66FF\u6362\u5C55\u7F38",()=>v(m)),s("\u4E94\u7EA7\u9884\u89C8",()=>g(m,y.level)),s("\u79FB\u52A8",()=>x(Ki(n.record,m,"move"))),s("\u8C03\u6574\u5C45\u6C11",()=>p(Ki(n.record,m,"residents"))),y.spec==="cylinder"&&s("\u706F\u8272 \xB7 "+Yi[y.light],()=>{let _=Ki(n.record,m,"light");_.light=(y.light+1)%3,f(_)})}return{menu:h,preview:()=>c}}var Gu=0,Sc=1,Wu=2;var wc=1,Xu=2,$n=3,On=0,Bt=1,Ut=2,di=0,Di=1,ki=2,Tc=3,Ec=4,qu=5,Ui=100,Yu=101,Zu=102,Ju=103,$u=104,Ku=200,ju=201,Qu=202,ef=203,Qo=204,ea=205,tf=206,nf=207,sf=208,rf=209,of=210,af=211,lf=212,cf=213,hf=214,Ma=0,Sa=1,wa=2,as=3,Ta=4,Ea=5,Aa=6,Ca=7,Ac=0,uf=1,ff=2,pi=0,df=1,pf=2,mf=3,gf=4,xf=5,_f=6,vf=7;var Cc=300,ms=301,gs=302,Ra=303,Ia=304,Qr=306,Zs=1e3,Li=1001,ta=1002,Ht=1003,yf=1004;var eo=1005;var $t=1006,Pa=1007;var zi=1008;var Kn=1009,Rc=1010,Ic=1011,ir=1012,La=1013,Vi=1014,jn=1015,sr=1016,Da=1017,Ua=1018,rr=1020,Pc=35902,Lc=35899,Dc=1021,Uc=1022,Sn=1023,Js=1026,or=1027,Nc=1028,Na=1029,Fc=1030,Fa=1031;var Oa=1033,to=33776,no=33777,io=33778,so=33779,Ba=35840,ka=35841,za=35842,Va=35843,Ha=36196,Ga=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,Ja=37812,$a=37813,Ka=37814,ja=37815,Qa=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,rl=36492,ol=36494,al=36495,ll=36283,cl=36284,hl=36285,ul=36286;var Br=2300,na=2301,jo=2302,mc=2400,gc=2401,xc=2402;var bf=3200,Mf=3201;var Sf=0,wf=1,mi="",Ft="srgb",ls="srgb-linear",kr="linear",rt="srgb";var os=7680;var _c=519,Tf=512,Ef=513,Af=514,Oc=515,Cf=516,Rf=517,If=518,Pf=519,vc=35044;var Bc="300 es",Fn=2e3,zr=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,Fr=Math.PI/180,$s=180/Math.PI;function ar(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function kc(n,e){return(n%e+e)%e}function tp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function np(n,e,t){return n!==e?(t-n)/(e-n):0}function Or(n,e,t){return(1-t)*n+t*e}function ip(n,e,t,i){return Or(n,e,1-Math.exp(-t*i))}function sp(n,e=1){return e-Math.abs(kc(n,e*2)-e)}function rp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function op(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ap(n,e){return n+Math.floor(Math.random()*(e-n+1))}function lp(n,e){return n+Math.random()*(e-n)}function cp(n){return n*(.5-Math.random())}function hp(n){n!==void 0&&(bu=n);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function up(n){return n*Fr}function fp(n){return n*$s}function dp(n){return(n&n-1)===0&&n!==0}function pp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*d,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*x,c*p,o*l);break;case"YXY":n.set(c*p,o*u,c*x,o*l);break;case"ZYZ":n.set(c*x,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var zc={DEG2RAD:Fr,RAD2DEG:$s,generateUUID:ar,clamp:qe,euclideanModulo:kc,mapLinear:tp,inverseLerp:np,lerp:Or,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:op,randInt:ap,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:up,radToDeg:fp,isPowerOfTwo:dp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:Jt,denormalize:qs},Fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],p=r[a+1],x=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(d!==v||c!==f||l!==p||u!==x){let g=1-o,h=c*f+l*p+u*x+d*v,m=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let M=Math.sqrt(y),w=Math.atan2(M,h*m);g=Math.sin(g*w)/M,o=Math.sin(o*w)/M}let _=o*m;if(c=c*g+f*_,l=l*g+p*_,u=u*g+x*_,d=d*g+v*_,g===1-o){let M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+u*d+c*p-l*f,e[t+1]=c*x+u*f+l*d-o*p,e[t+2]=l*x+u*p+o*f-c*d,e[t+3]=u*x-o*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),f=c(i/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*p*x,this._y=l*p*d-f*u*x,this._z=l*u*x+f*p*d,this._w=l*u*d-f*p*x;break;case"YXZ":this._x=f*u*d+l*p*x,this._y=l*p*d-f*u*x,this._z=l*u*x-f*p*d,this._w=l*u*d+f*p*x;break;case"ZXY":this._x=f*u*d-l*p*x,this._y=l*p*d+f*u*x,this._z=l*u*x+f*p*d,this._w=l*u*d-f*p*x;break;case"ZYX":this._x=f*u*d-l*p*x,this._y=l*p*d+f*u*x,this._z=l*u*x-f*p*d,this._w=l*u*d+f*p*x;break;case"YZX":this._x=f*u*d+l*p*x,this._y=l*p*d+f*u*x,this._z=l*u*x-f*p*d,this._w=l*u*d-f*p*x;break;case"XZY":this._x=f*u*d-l*p*x,this._y=l*p*d-f*u*x,this._z=l*u*x+f*p*d,this._w=l*u*d+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new H,Mu=new ui,ke=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],p=i[5],x=i[8],v=s[0],g=s[3],h=s[6],m=s[1],y=s[4],_=s[7],M=s[2],w=s[5],T=s[8];return r[0]=a*v+o*m+c*M,r[3]=a*g+o*y+c*w,r[6]=a*h+o*_+c*T,r[1]=l*v+u*m+d*M,r[4]=l*g+u*y+d*w,r[7]=l*h+u*_+d*T,r[2]=f*v+p*m+x*M,r[5]=f*g+p*y+x*w,r[8]=f*h+p*_+x*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,f=o*c-u*r,p=l*r-a*c,x=t*d+i*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=d*v,e[1]=(s*l-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new ke;function Vc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lf(){let n=Vr("canvas");return n.style.display="block",n}var Su={};function Ks(n){n in Su||(Su[n]=!0,console.warn(n))}function Df(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var wu=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:e,whitePoint:i,transfer:kr,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var je=xp();function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Us,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Us===void 0&&(Us=Vr("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ci(t[i]/255)*255):t[i]=ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_p=0,js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($l(s[a].image)):r.push($l(s[a]))}else r=$l(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ia.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vp=0,Kl=new H,Kt=class n extends hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Li,s=Li,r=$t,a=zi,o=Sn,c=Kn,l=n.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ar(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Cc;Kt.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],x=c[9],v=c[2],g=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(x+g)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(p+1)/2,M=(h+1)/2,w=(u+f)/4,T=(d+v)/4,E=(x+g)/4;return y>_&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=T/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=E/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=T/r,s=E/r),this.set(i,s,r,t),this}let m=Math.sqrt((g-x)*(g-x)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(m)<.001&&(m=1),this.x=(g-x)/m,this.y=(d-v)/m,this.z=(f-u)/m,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Kt(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends sa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Hr=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),Do.subVectors(this.max,Lr),Ns.subVectors(e.a,Lr),Fs.subVectors(e.b,Lr),Os.subVectors(e.c,Lr),Ti.subVectors(Fs,Ns),Ei.subVectors(Os,Fs),ns.subVectors(Ns,Os);let t=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-ns.z,ns.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,ns.z,0,-ns.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-ns.y,ns.x,0];return!jl(t,Ns,Fs,Os,Do)||(t=[1,0,0,0,1,0,0,0,1],!jl(t,Ns,Fs,Os,Do))?!1:(Uo.crossVectors(Ti,Ei),t=[Uo.x,Uo.y,Uo.z],jl(t,Ns,Fs,Os,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new H,new H,new H,new H,new H,new H,new H,new H],Dn=new H,Lo=new Ni,Ns=new H,Fs=new H,Os=new H,Ti=new H,Ei=new H,ns=new H,Lr=new H,Do=new H,Uo=new H,is=new H;function jl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){is.fromArray(n,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),u=i.dot(is);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var yp=new Ni,Dr=new H,Ql=new H,cs=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Dr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Ql)),this.expandByPoint(Dr.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=new H,ec=new H,No=new H,Ai=new H,tc=new H,Fo=new H,nc=new H,Qs=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ec.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(No),o=Ai.dot(this.direction),c=-Ai.dot(No),l=Ai.lengthSq(),u=Math.abs(1-a*a),d,f,p,x;if(u>0)if(d=a*c-o,f=a*o-c,x=r*u,d>=0)if(f>=-x)if(f<=x){let v=1/u;d*=v,f*=v,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ec).addScaledVector(No,f),p}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let i=ri.dot(this.direction),s=ri.dot(ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,i,s,r){tc.subVectors(t,e),Fo.subVectors(i,e),nc.crossVectors(tc,Fo);let a=this.direction.dot(nc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ai.subVectors(this.origin,e);let c=o*this.direction.dot(Fo.crossVectors(Ai,Fo));if(c<0)return null;let l=o*this.direction.dot(tc.cross(Ai));if(l<0||c+l>a)return null;let u=-o*Ai.dot(nc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,s,r,a,o,c,l,u,d,f,p,x,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,d,f,p,x,v,g)}set(e,t,i,s,r,a,o,c,l,u,d,f,p,x,v,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=x,h[11]=v,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*d,x=o*u,v=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+x*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*d,x=l*u,v=l*d;t[0]=f+v*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-x,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*d,x=l*u,v=l*d;t[0]=f-v*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*d,x=o*u,v=o*d;t[0]=c*u,t[4]=x*l-p,t[8]=f*l+v,t[1]=c*d,t[5]=v*l+f,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,x=o*c,v=o*l;t[0]=c*u,t[4]=v-f*d,t[8]=x*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*d+x,t[10]=f-v*d}else if(e.order==="XZY"){let f=a*c,p=a*l,x=o*c,v=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+v,t[5]=a*u,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bp,e,Mp)}lookAt(e,t,i){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),Ci.crossVectors(i,on),Ci.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Ci.crossVectors(i,on)),Ci.normalize(),Oo.crossVectors(on,Ci),s[0]=Ci.x,s[4]=Oo.x,s[8]=on.x,s[1]=Ci.y,s[5]=Oo.y,s[9]=on.y,s[2]=Ci.z,s[6]=Oo.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],p=i[13],x=i[2],v=i[6],g=i[10],h=i[14],m=i[3],y=i[7],_=i[11],M=i[15],w=s[0],T=s[4],E=s[8],b=s[12],S=s[1],R=s[5],D=s[9],P=s[13],L=s[2],k=s[6],z=s[10],N=s[14],O=s[3],J=s[7],ae=s[11],me=s[15];return r[0]=a*w+o*S+c*L+l*O,r[4]=a*T+o*R+c*k+l*J,r[8]=a*E+o*D+c*z+l*ae,r[12]=a*b+o*P+c*N+l*me,r[1]=u*w+d*S+f*L+p*O,r[5]=u*T+d*R+f*k+p*J,r[9]=u*E+d*D+f*z+p*ae,r[13]=u*b+d*P+f*N+p*me,r[2]=x*w+v*S+g*L+h*O,r[6]=x*T+v*R+g*k+h*J,r[10]=x*E+v*D+g*z+h*ae,r[14]=x*b+v*P+g*N+h*me,r[3]=m*w+y*S+_*L+M*O,r[7]=m*T+y*R+_*k+M*J,r[11]=m*E+y*D+_*z+M*ae,r[15]=m*b+y*P+_*N+M*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],x=e[3],v=e[7],g=e[11],h=e[15];return x*(+r*c*d-s*l*d-r*o*f+i*l*f+s*o*p-i*c*p)+v*(+t*c*p-t*l*f+r*a*f-s*a*p+s*l*u-r*c*u)+g*(+t*l*d-t*o*p-r*a*d+i*a*p+r*o*u-i*l*u)+h*(-s*o*u-t*c*d+t*o*f+s*a*d-i*a*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],x=e[12],v=e[13],g=e[14],h=e[15],m=d*g*l-v*f*l+v*c*p-o*g*p-d*c*h+o*f*h,y=x*f*l-u*g*l-x*c*p+a*g*p+u*c*h-a*f*h,_=u*v*l-x*d*l+x*o*p-a*v*p-u*o*h+a*d*h,M=x*d*c-u*v*c-x*o*f+a*v*f+u*o*g-a*d*g,w=t*m+i*y+s*_+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=m*T,e[1]=(v*f*r-d*g*r-v*s*p+i*g*p+d*s*h-i*f*h)*T,e[2]=(o*g*r-v*c*r+v*s*l-i*g*l-o*s*h+i*c*h)*T,e[3]=(d*c*r-o*f*r-d*s*l+i*f*l+o*s*p-i*c*p)*T,e[4]=y*T,e[5]=(u*g*r-x*f*r+x*s*p-t*g*p-u*s*h+t*f*h)*T,e[6]=(x*c*r-a*g*r-x*s*l+t*g*l+a*s*h-t*c*h)*T,e[7]=(a*f*r-u*c*r+u*s*l-t*f*l-a*s*p+t*c*p)*T,e[8]=_*T,e[9]=(x*d*r-u*v*r-x*i*p+t*v*p+u*i*h-t*d*h)*T,e[10]=(a*v*r-x*o*r+x*i*l-t*v*l-a*i*h+t*o*h)*T,e[11]=(u*o*r-a*d*r-u*i*l+t*d*l+a*i*p-t*o*p)*T,e[12]=M*T,e[13]=(u*v*s-x*d*s+x*i*f-t*v*f-u*i*g+t*d*g)*T,e[14]=(x*o*s-a*v*s-x*i*c+t*v*c+a*i*g-t*o*g)*T,e[15]=(a*d*s-u*o*s+u*i*c-t*d*c-a*i*f+t*o*f)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,f=r*l,p=r*u,x=r*d,v=a*u,g=a*d,h=o*d,m=c*l,y=c*u,_=c*d,M=i.x,w=i.y,T=i.z;return s[0]=(1-(v+h))*M,s[1]=(p+_)*M,s[2]=(x-y)*M,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(f+h))*w,s[6]=(g+m)*w,s[7]=0,s[8]=(x+y)*T,s[9]=(g-m)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);let l=1/r,u=1/a,d=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,t.setFromRotationMatrix(Un),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Fn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),x,v;if(c)x=r/(a-r),v=a*r/(a-r);else if(o===Fn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===zr)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Fn,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),x,v;if(c)x=1/(a-r),v=a/(a-r);else if(o===Fn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===zr)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new H,Un=new St,bp=new H(0,0,0),Mp=new H(1,1,1),Ci=new H,Oo=new H,on=new H,Eu=new St,Au=new ui,Jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sp=0,Cu=new H,ks=new ui,oi=new St,Bo=new H,Ur=new H,wp=new H,Tp=new ui,Ru=new H(1,0,0),Iu=new H(0,1,0),Pu=new H(0,0,1),Lu={type:"added"},Ep={type:"removed"},zs={type:"childadded",child:null},ic={type:"childremoved",child:null},cn=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Jn,i=new ui,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new ke}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(Ru,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Pu,e)}translateOnAxis(e,t){return Cu.copy(e).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ru,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bo.copy(e):Bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Ur,Bo,this.up):oi.lookAt(Bo,Ur,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(oi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lu),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),ic.child=e,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lu),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};cn.DEFAULT_UP=new H(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new H,ai=new H,sc=new H,li=new H,Vs=new H,Hs=new H,Du=new H,rc=new H,oc=new H,ac=new H,lc=new ht,cc=new ht,hc=new ht,Pi=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Nn.subVectors(s,t),ai.subVectors(i,t),sc.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(ai),c=Nn.dot(sc),l=ai.dot(ai),u=ai.dot(sc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*u)*f,x=(a*u-o*c)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,i),hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(hc,r.z),a}static isFrontFacing(e,t,i,s){return Nn.subVectors(i,t),ai.subVectors(e,t),Nn.cross(ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Nn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Hs.subVectors(r,i),rc.subVectors(e,i);let c=Vs.dot(rc),l=Hs.dot(rc);if(c<=0&&l<=0)return t.copy(i);oc.subVectors(e,s);let u=Vs.dot(oc),d=Hs.dot(oc);if(u>=0&&d<=u)return t.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Vs,a);ac.subVectors(e,r);let p=Vs.dot(ac),x=Hs.dot(ac);if(x>=0&&p<=x)return t.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(Hs,o);let g=u*x-p*d;if(g<=0&&d-u>=0&&p-x>=0)return Du.subVectors(r,s),o=(d-u)/(d-u+(p-x)),t.copy(s).addScaledVector(Du,o);let h=1/(g+v+f);return a=v*h,o=f*h,t.copy(i).addScaledVector(Vs,a).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ko={h:0,s:0,l:0};function uc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=je.workingColorSpace){if(e=kc(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=uc(a,r,e+1/3),this.g=uc(a,r,e),this.b=uc(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=Uf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return je.workingToColorSpace(zt.copy(this),e),Math.round(qe(zt.r*255,0,255))*65536+Math.round(qe(zt.g*255,0,255))*256+Math.round(qe(zt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(zt.copy(this),t);let i=zt.r,s=zt.g,r=zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Ft){je.workingToColorSpace(zt.copy(this),e);let t=zt.r,i=zt.g,s=zt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(ko);let i=Or(Ri.h,ko.h,t),s=Or(Ri.s,ko.s,t),r=Or(Ri.l,ko.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Ye;Ye.NAMES=Uf;var Ap=0,Fi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Di,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=ea,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(i.blending=this.blending),this.side!==On&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qo&&(i.blendSrc=this.blendSrc),this.blendDst!==ea&&(i.blendDst=this.blendDst),this.blendEquation!==Ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_c&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hn=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new H,zo=new Fe,Cp=0,ln=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vc&&(e.usage=this.usage),e}};var Gr=class extends ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wr=class extends ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},Rp=0,vn=new St,fc=new cn,Gs=new H,an=new Ni,Nr=new Ni,Dt=new H,Ot=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vc(e)?Wr:Gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(an.min,Nr.min),an.expandByPoint(Dt),Dt.addVectors(an.max,Nr.max),an.expandByPoint(Dt)):(an.expandByPoint(Nr.min),an.expandByPoint(Nr.max))}an.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Dt.fromBufferAttribute(o,l),c&&(Gs.fromBufferAttribute(e,l),Dt.add(Gs)),s=Math.max(s,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<i.count;E++)o[E]=new H,c[E]=new H;let l=new H,u=new H,d=new H,f=new Fe,p=new Fe,x=new Fe,v=new H,g=new H;function h(E,b,S){l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,b),x.fromBufferAttribute(r,S),u.sub(l),d.sub(l),p.sub(f),x.sub(f);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),o[E].add(v),o[b].add(v),o[S].add(v),c[E].add(g),c[b].add(g),c[S].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let E=0,b=m.length;E<b;++E){let S=m[E],R=S.start,D=S.count;for(let P=R,L=R+D;P<L;P+=3)h(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new H,_=new H,M=new H,w=new H;function T(E){M.fromBufferAttribute(s,E),w.copy(M);let b=o[E];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),_.crossVectors(w,b);let R=_.dot(c[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,b=m.length;E<b;++E){let S=m[E],R=S.start,D=S.count;for(let P=R,L=R+D;P<L;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,u=new H,d=new H;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),p=0,x=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*u;for(let h=0;h<u;h++)f[x++]=l[p++]}return new ln(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new St,ss=new Qs,Vo=new cs,Nu=new H,Ho=new H,Go=new H,Wo=new H,dc=new H,Xo=new H,Fu=new H,qo=new H,Je=class extends cn{constructor(e=new Ot,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(dc.fromBufferAttribute(d,e),a?Xo.addScaledVector(dc,u):Xo.addScaledVector(dc.sub(t),u))}t.add(Xo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(Vo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Vo,Nu)===null||ss.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let g=f[x],h=a[g.materialIndex],m=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=m,M=y;_<M;_+=3){let w=o.getX(_),T=o.getX(_+1),E=o.getX(_+2);s=Yo(this,h,e,i,l,u,d,w,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=x,h=v;g<h;g+=3){let m=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=Yo(this,a,e,i,l,u,d,m,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let g=f[x],h=a[g.materialIndex],m=Math.max(g.start,p.start),y=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let _=m,M=y;_<M;_+=3){let w=_,T=_+1,E=_+2;s=Yo(this,h,e,i,l,u,d,w,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=x,h=v;g<h;g+=3){let m=g,y=g+1,_=g+2;s=Yo(this,a,e,i,l,u,d,m,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ip(n,e,t,i,s,r,a,o){let c;if(e.side===Bt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===On,o),c===null)return null;qo.copy(o),qo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(qo);return l<t.near||l>t.far?null:{distance:l,point:qo.clone(),object:n}}function Yo(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ho),n.getVertexPosition(c,Go),n.getVertexPosition(l,Wo);let u=Ip(n,e,t,i,Ho,Go,Wo,Fu);if(u){let d=new H;Pi.getBarycoord(Fu,Ho,Go,Wo,d),s&&(u.uv=Pi.getInterpolatedAttribute(s,o,c,l,d,new Fe)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,o,c,l,d,new Fe)),a&&(u.normal=Pi.getInterpolatedAttribute(a,o,c,l,d,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new H,materialIndex:0};Pi.getNormal(Ho,Go,Wo,f.normal),u.face=f,u.barycoord=d}return u}var Mn=class n extends Ot{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,p=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function x(v,g,h,m,y,_,M,w,T,E,b){let S=_/T,R=M/E,D=_/2,P=M/2,L=w/2,k=T+1,z=E+1,N=0,O=0,J=new H;for(let ae=0;ae<z;ae++){let me=ae*R-P;for(let ge=0;ge<k;ge++){let $e=ge*S-D;J[v]=$e*m,J[g]=me*y,J[h]=L,l.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[h]=w>0?1:-1,u.push(J.x,J.y,J.z),d.push(ge/T),d.push(1-ae/E),N+=1}}for(let ae=0;ae<E;ae++)for(let me=0;me<T;me++){let ge=f+me+k*ae,$e=f+me+k*(ae+1),tt=f+(me+1)+k*(ae+1),ze=f+(me+1)+k*ae;c.push(ge,$e,ze),c.push($e,tt,ze),O+=6}o.addGroup(p,O,b),p+=O,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wt(n){let e={};for(let t=0;t<n.length;t++){let i=xs(n[t]);for(let s in i)e[s]=i[s]}return e}function Pp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Nf={clone:xs,merge:Wt},Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xr=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new H,Ou=new Fe,Bu=new Fe,tn=class extends Xr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,Bu),t.subVectors(Bu,Ou)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ws=-90,Xs=1,oa=class extends cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new tn(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let a=new tn(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let o=new tn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let c=new tn(Ws,Xs,e,t);c.layers=this.layers,this.add(c);let l=new tn(Ws,Xs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},qr=class extends Kt{constructor(e=[],t=ms,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},aa=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mn(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:di});r.uniforms.tEquirect.value=t;let a=new Je(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=$t),new oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Vt=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),h=this._getHandJoint(l,v);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Yr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var hs=class extends Kt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Ht,u=Ht,d,f){super(null,a,o,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pc=new H,Np=new H,Fp=new ke,yn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pc.subVectors(i,t).cross(Np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(pc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fp.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new cs,Op=new Fe(.5,.5),Zo=new H,Zr=class{constructor(e=new yn,t=new yn,i=new yn,s=new yn,r=new yn,a=new yn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],x=r[8],v=r[9],g=r[10],h=r[11],m=r[12],y=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-a,p-u,h-x,M-m).normalize(),s[1].setComponents(l+a,p+u,h+x,M+m).normalize(),s[2].setComponents(l+o,p+d,h+v,M+y).normalize(),s[3].setComponents(l-o,p-d,h-v,M-y).normalize(),i)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,p-f,h-g,M-_).normalize();else if(s[4].setComponents(l-c,p-f,h-g,M-_).normalize(),t===Fn)s[5].setComponents(l+c,p+f,h+g,M+_).normalize();else if(t===zr)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=Op.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Zo.x=s.normal.x>0?e.max.x:e.min.x,Zo.y=s.normal.y>0?e.max.y:e.min.y,Zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var la=class extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ku=new St,yc=new Qs,Jo=new cs,$o=new H,fi=class extends cn{constructor(e=new Ot,t=new la){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;ku.copy(s).invert(),yc.copy(e.ray).applyMatrix4(ku);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=f,v=p;x<v;x++){let g=l.getX(x);$o.fromBufferAttribute(d,g),zu($o,g,c,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,v=p;x<v;x++)$o.fromBufferAttribute(d,x),zu($o,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zu(n,e,t,i,s,r,a){let o=yc.distanceSqToPoint(n);if(o<t){let c=new H;yc.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var us=class extends Kt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jr=class extends Kt{constructor(e,t,i=Vi,s,r,a,o=Ht,c=Ht,l,u=Js,d=1){if(u!==Js&&u!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$r=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var fs=class n extends Ot{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],p=[],x=0,v=[],g=i/2,h=0;m(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(p,2));function m(){let _=new H,M=new H,w=0,T=(t-e)/i;for(let E=0;E<=r;E++){let b=[],S=E/r,R=S*(t-e)+e;for(let D=0;D<=s;D++){let P=D/s,L=P*c+o,k=Math.sin(L),z=Math.cos(L);M.x=R*k,M.y=-S*i+g,M.z=R*z,d.push(M.x,M.y,M.z),_.set(k,T,z).normalize(),f.push(_.x,_.y,_.z),p.push(P,1-S),b.push(x++)}v.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let S=v[b][E],R=v[b+1][E],D=v[b+1][E+1],P=v[b][E+1];(e>0||b!==0)&&(u.push(S,R,P),w+=3),(t>0||b!==r-1)&&(u.push(R,D,P),w+=3)}l.addGroup(h,w,0),h+=w}function y(_){let M=x,w=new Fe,T=new H,E=0,b=_===!0?e:t,S=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*S,0),f.push(0,S,0),p.push(.5,.5),x++;let R=x;for(let D=0;D<=s;D++){let L=D/s*c+o,k=Math.cos(L),z=Math.sin(L);T.x=b*z,T.y=g*S,T.z=b*k,d.push(T.x,T.y,T.z),f.push(0,S,0),w.x=k*.5+.5,w.y=z*.5*S+.5,p.push(w.x,w.y),x++}for(let D=0;D<s;D++){let P=M+D,L=R+D;_===!0?u.push(L,L+1,P):u.push(L+1,L,P),E+=3}l.addGroup(h,E,_===!0?1:2),h+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ca=class n extends Ot{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let y=new H,_=new H,M=new H;for(let w=0;w<t.length;w+=3)p(t[w+0],y),p(t[w+1],_),p(t[w+2],M),c(y,_,M,m)}function c(m,y,_,M){let w=M+1,T=[];for(let E=0;E<=w;E++){T[E]=[];let b=m.clone().lerp(_,E/w),S=y.clone().lerp(_,E/w),R=w-E;for(let D=0;D<=R;D++)D===0&&E===w?T[E][D]=b:T[E][D]=b.clone().lerp(S,D/R)}for(let E=0;E<w;E++)for(let b=0;b<2*(w-E)-1;b++){let S=Math.floor(b/2);b%2===0?(f(T[E][S+1]),f(T[E+1][S]),f(T[E][S])):(f(T[E][S+1]),f(T[E+1][S+1]),f(T[E+1][S]))}}function l(m){let y=new H;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(m),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let m=new H;for(let y=0;y<r.length;y+=3){m.x=r[y+0],m.y=r[y+1],m.z=r[y+2];let _=g(m)/2/Math.PI+.5,M=h(m)/Math.PI+.5;a.push(_,1-M)}x(),d()}function d(){for(let m=0;m<a.length;m+=6){let y=a[m+0],_=a[m+2],M=a[m+4],w=Math.max(y,_,M),T=Math.min(y,_,M);w>.9&&T<.1&&(y<.2&&(a[m+0]+=1),_<.2&&(a[m+2]+=1),M<.2&&(a[m+4]+=1))}}function f(m){r.push(m.x,m.y,m.z)}function p(m,y){let _=m*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function x(){let m=new H,y=new H,_=new H,M=new H,w=new Fe,T=new Fe,E=new Fe;for(let b=0,S=0;b<r.length;b+=9,S+=6){m.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),w.set(a[S+0],a[S+1]),T.set(a[S+2],a[S+3]),E.set(a[S+4],a[S+5]),M.copy(m).add(y).add(_).divideScalar(3);let R=g(M);v(w,S+0,m,R),v(T,S+2,y,R),v(E,S+4,_,R)}}function v(m,y,_,M){M<0&&m.x===1&&(a[y]=m.x-1),_.x===0&&_.z===0&&(a[y]=M/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function h(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Kr=class n extends ca{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Gt=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=e/o,f=t/c,p=[],x=[],v=[],g=[];for(let h=0;h<u;h++){let m=h*f-a;for(let y=0;y<l;y++){let _=y*d-r;x.push(_,-m,0),v.push(0,0,1),g.push(y/o),g.push(1-h/c)}}for(let h=0;h<c;h++)for(let m=0;m<o;m++){let y=m+l*h,_=m+l*(h+1),M=m+1+l*(h+1),w=m+1+l*h;p.push(y,_,w),p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new xt(x,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ha=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ua=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ko(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ds=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fa=class extends ds{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gc:r=e,o=2*t-i;break;case xc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case gc:a=e,c=2*i-t;break;case xc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),v=x*x,g=v*x,h=-f*g+2*f*v-f*x,m=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*x+1,y=(-1-p)*g+(1.5+p)*v+.5*x,_=p*g-p*v;for(let M=0;M!==o;++M)r[M]=h*a[u+M]+m*a[l+M]+y*a[c+M]+_*a[d+M];return r}},da=class extends ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},pa=class extends ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ko(t,this.TimeBufferType),this.values=Ko(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ko(e.times,Array),values:Ko(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Br:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Bp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,f=d-i,p=d+i;for(let x=0;x!==i;++x){let v=t[d+x];if(v!==t[f+x]||v!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=na;var Oi=class extends un{constructor(e,t,i){super(e,t,i)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Br;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends un{constructor(e,t,i,s){super(e,t,i,s)}};ma.prototype.ValueTypeName="color";var ga=class extends un{constructor(e,t,i,s){super(e,t,i,s)}};ga.prototype.ValueTypeName="number";var xa=class extends ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)ui.slerpFlat(r,0,a,l-o,a,l,c);return r}},jr=class extends un{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends un{constructor(e,t,i){super(e,t,i)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Br;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends un{constructor(e,t,i,s){super(e,t,i,s)}};_a.prototype.ValueTypeName="vector";var va=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],x=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ff=new va,ya=class{constructor(e){this.manager=e!==void 0?e:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends Xr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ba=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Gc="\\[\\]\\.:\\/",kp=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",zp="[^"+Gc.replace("\\.","")+"]",Vp=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Hp=/(WCOD+)?/.source.replace("WCOD",zp),Gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Xp=new RegExp("^"+Vp+Hp+Gp+Wp+"$"),qp=["material","materials","bones","map"],bc=class{constructor(e,t,i){let s=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kp,"")}static parseTrackName(e){let t=Xp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=bc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);var Vu=new St,ps=class{constructor(e,t,i=0,s=1/0){this.ray=new Qs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vu),this}intersectObject(e,t=!0,i=[]){return Mc(e,this,i,t),i.sort(Hu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Mc(e[s],this,i,t);return i.sort(Hu),i}};function Hu(n,e){return n.distance-e.distance}function Mc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Mc(r[a],e,t,!0)}}function Xc(n,e,t,i){let s=Yp(i);switch(t){case Dc:return n*e;case Nc:return n*e/s.components*s.byteLength;case Na:return n*e/s.components*s.byteLength;case Fc:return n*e*2/s.components*s.byteLength;case Fa:return n*e*2/s.components*s.byteLength;case Uc:return n*e*3/s.components*s.byteLength;case Sn:return n*e*4/s.components*s.byteLength;case Oa:return n*e*4/s.components*s.byteLength;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case io:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ka:case Va:return Math.max(n,16)*Math.max(e,8)/4;case Ba:case za:return Math.max(n,8)*Math.max(e,8)/2;case Ha:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $a:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ja:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rl:case ol:case al:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ll:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hl:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yp(n){switch(n){case Kn:case Rc:return{byteLength:1,components:1};case ir:case Ic:case sr:return{byteLength:2,components:1};case Da:case Ua:return{byteLength:2,components:4};case Vi:case La:case jn:return{byteLength:4,components:1};case Pc:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function od(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jp(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<d.length;p++){let x=d[f],v=d[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let v=d[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,vm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Hm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,r0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,U0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,W0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ng=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ig=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,pg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_g=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ag=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:$p,alphahash_pars_fragment:Kp,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:em,alphatest_pars_fragment:tm,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:am,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:_m,common:vm,cube_uv_reflection_fragment:ym,defaultnormal_vertex:bm,displacementmap_pars_vertex:Mm,displacementmap_vertex:Sm,emissivemap_fragment:wm,emissivemap_pars_fragment:Tm,colorspace_fragment:Em,colorspace_pars_fragment:Am,envmap_fragment:Cm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Im,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Hm,envmap_vertex:Lm,fog_vertex:Dm,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:Bm,lights_lambert_fragment:km,lights_lambert_pars_fragment:zm,lights_pars_begin:Vm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:Zm,lights_fragment_begin:Jm,lights_fragment_maps:$m,lights_fragment_end:Km,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:t0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:f0,normal_fragment_begin:d0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:x0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:M0,opaque_fragment:S0,packing:w0,premultiplied_alpha_fragment:T0,project_vertex:E0,dithering_fragment:A0,dithering_pars_fragment:C0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:k0,specularmap_pars_fragment:z0,tonemapping_fragment:V0,tonemapping_pars_fragment:H0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:Z0,background_vert:J0,background_frag:$0,backgroundCube_vert:K0,backgroundCube_frag:j0,cube_vert:Q0,cube_frag:eg,depth_vert:tg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:_g,meshphysical_vert:vg,meshphysical_frag:yg,meshtoon_vert:bg,meshtoon_frag:Mg,points_vert:Sg,points_frag:wg,shadow_vert:Tg,shadow_frag:Eg,sprite_vert:Ag,sprite_frag:Cg},ue={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Qn={basic:{uniforms:Wt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Wt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Wt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Wt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Wt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Wt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Wt([ue.points,ue.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Wt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Wt([ue.common,ue.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Wt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Wt([ue.sprite,ue.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Wt([ue.common,ue.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Wt([ue.lights,ue.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Qn.physical={uniforms:Wt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var fl={r:0,b:0,g:0},_s=new Jn,Rg=new St;function Ig(n,e,t,i,s,r,a){let o=new Ye(0),c=r===!0?0:1,l,u,d=null,f=0,p=null;function x(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1,M=x(y);M===null?h(o,c):M&&M.isColor&&(h(M,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){let M=x(_);M&&(M.isCubeTexture||M.mapping===Qr)?(u===void 0&&(u=new Je(new Mn(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:xs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),_s.copy(_.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(_s)),u.material.toneMapped=je.getTransfer(M.colorSpace)!==rt,(d!==M||f!==M.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=M,f=M.version,p=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Je(new Gt(2,2),new lt({name:"BackgroundMaterial",uniforms:xs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=je.getTransfer(M.colorSpace)!==rt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=M,f=M.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,_){y.getRGB(fl,Hc(n)),i.buffers.color.setClear(fl.r,fl.g,fl.b,_,a)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),c=_,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(o,c)},render:v,addToRenderList:g,dispose:m}}function Pg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(S,R,D,P,L){let k=!1,z=d(P,D,R);r!==z&&(r=z,l(r.object)),k=p(S,P,D,L),k&&x(S,P,D,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(S,R,D,P),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function d(S,R,D){let P=D.wireframe===!0,L=i[S.id];L===void 0&&(L={},i[S.id]=L);let k=L[R.id];k===void 0&&(k={},L[R.id]=k);let z=k[P];return z===void 0&&(z=f(c()),k[P]=z),z}function f(S){let R=[],D=[],P=[];for(let L=0;L<t;L++)R[L]=0,D[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:P,object:S,attributes:{},index:null}}function p(S,R,D,P){let L=r.attributes,k=R.attributes,z=0,N=D.getAttributes();for(let O in N)if(N[O].location>=0){let ae=L[O],me=k[O];if(me===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),ae===void 0||ae.attribute!==me||me&&ae.data!==me.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function x(S,R,D,P){let L={},k=R.attributes,z=0,N=D.getAttributes();for(let O in N)if(N[O].location>=0){let ae=k[O];ae===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor));let me={};me.attribute=ae,ae&&ae.data&&(me.data=ae.data),L[O]=me,z++}r.attributes=L,r.attributesNum=z,r.index=P}function v(){let S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function g(S){h(S,0)}function h(S,R){let D=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;D[S]=1,P[S]===0&&(n.enableVertexAttribArray(S),P[S]=1),L[S]!==R&&(n.vertexAttribDivisor(S,R),L[S]=R)}function m(){let S=r.newAttributes,R=r.enabledAttributes;for(let D=0,P=R.length;D<P;D++)R[D]!==S[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function y(S,R,D,P,L,k,z){z===!0?n.vertexAttribIPointer(S,R,D,L,k):n.vertexAttribPointer(S,R,D,P,L,k)}function _(S,R,D,P){v();let L=P.attributes,k=D.getAttributes(),z=R.defaultAttributeValues;for(let N in k){let O=k[N];if(O.location>=0){let J=L[N];if(J===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),J!==void 0){let ae=J.normalized,me=J.itemSize,ge=e.get(J);if(ge===void 0)continue;let $e=ge.buffer,tt=ge.type,ze=ge.bytesPerElement,Y=tt===n.INT||tt===n.UNSIGNED_INT||J.gpuType===La;if(J.isInterleavedBufferAttribute){let j=J.data,xe=j.stride,Ie=J.offset;if(j.isInstancedInterleavedBuffer){for(let ve=0;ve<O.locationSize;ve++)h(O.location+ve,j.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ve=0;ve<O.locationSize;ve++)g(O.location+ve);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let ve=0;ve<O.locationSize;ve++)y(O.location+ve,me/O.locationSize,tt,ae,xe*ze,(Ie+me/O.locationSize*ve)*ze,Y)}else{if(J.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)h(O.location+j,J.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let j=0;j<O.locationSize;j++)g(O.location+j);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let j=0;j<O.locationSize;j++)y(O.location+j,me/O.locationSize,tt,ae,me*ze,me/O.locationSize*j*ze,Y)}}else if(z!==void 0){let ae=z[N];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(O.location,ae);break;case 3:n.vertexAttrib3fv(O.location,ae);break;case 4:n.vertexAttrib4fv(O.location,ae);break;default:n.vertexAttrib1fv(O.location,ae)}}}}m()}function M(){E();for(let S in i){let R=i[S];for(let D in R){let P=R[D];for(let L in P)u(P[L].object),delete P[L];delete R[D]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let D in R){let P=R[D];for(let L in P)u(P[L].object),delete P[L];delete R[D]}delete i[S.id]}function T(S){for(let R in i){let D=i[R];if(D[S.id]===void 0)continue;let P=D[S.id];for(let L in P)u(P[L].object),delete P[L];delete D[S.id]}}function E(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:m}}function Lg(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x];t.update(p,i,1)}function c(l,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)a(l[x],u[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,d);let x=0;for(let v=0;v<d;v++)x+=u[v]*f[v];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Dg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Sn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let E=T===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Kn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==jn&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=x>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:w}}function Ug(n){let e=this,t=null,i=0,s=!1,r=!1,a=new yn,o=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let x=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,h=n.get(d);if(!s||x===null||x.length===0||r&&!g)r?u(null):l();else{let m=r?0:i,y=m*4,_=h.clippingState||null;c.value=_,_=u(x,f,y,p);for(let M=0;M!==y;++M)_[M]=t[M];h.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,x){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,x!==!0||g===null){let h=p+v*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<h)&&(g=new Float32Array(h));for(let y=0,_=p;y!==v;++y,_+=4)a.copy(d[y]).applyMatrix4(m,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Ng(n){let e=new WeakMap;function t(a,o){return o===Ra?a.mapping=ms:o===Ia&&(a.mapping=gs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ra||o===Ia)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new aa(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var cr=4,Of=[.125,.215,.35,.446,.526,.582],bs=20,qc=new nr,Bf=new Ye,Yc=null,Zc=0,Jc=0,$c=!1,ys=(1+Math.sqrt(5))/2,lr=1/ys,kf=[new H(-ys,lr,0),new H(ys,lr,0),new H(-lr,0,ys),new H(lr,0,ys),new H(0,ys,-lr),new H(0,ys,lr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Fg=new H,ml=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Fg}=r;Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yc,Zc,Jc),this._renderer.xr.enabled=$c,e.scissorTest=!1,dl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:sr,format:Sn,colorSpace:ls,depthBuffer:!1},s=zf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Bg(r,e,t)}return s}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,i,s,r){let c=new tn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Bf),d.toneMapping=pi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let v=new hn({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new Je(new Mn,v),h=!1,m=e.background;m?m.isColor&&(v.color.copy(m),e.background=null,h=!0):(v.color.copy(Bf),h=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let M=this._cubeSize;dl(s,_*M,y>2?M:0,M,M),d.setRenderTarget(s),h&&d.render(g,c),d.render(e,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ms||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;dl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,qc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kf[(s-r-1)%kf.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Je(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*bs-1),v=r/x,g=isFinite(r)?1+Math.floor(u*v):bs;g>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bs}`);let h=[],m=0;for(let T=0;T<bs;++T){let E=T/v,b=Math.exp(-E*E/2);h.push(b),T===0?m+=b:T<g&&(m+=2*b)}for(let T=0;T<h.length;T++)h[T]=h[T]/m;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=x,f.mipInt.value=y-i;let _=this._sizeLods[s],M=3*_*(s>y-cr?s-y+cr:0),w=4*(this._cubeSize-_);dl(t,M,w,3*_,2*_),c.setRenderTarget(t),c.render(d,qc)}};function Og(n){let e=[],t=[],i=[],s=n,r=n-cr+1+Of.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-cr?c=Of[a-n+cr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,x=6,v=3,g=2,h=1,m=new Float32Array(v*x*p),y=new Float32Array(g*x*p),_=new Float32Array(h*x*p);for(let w=0;w<p;w++){let T=w%3*2/3-1,E=w>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];m.set(b,v*x*w),y.set(f,g*x*w);let S=[w,w,w,w,w,w];_.set(S,h*x*w)}let M=new Ot;M.setAttribute("position",new ln(m,v)),M.setAttribute("uv",new ln(y,g)),M.setAttribute("faceIndex",new ln(_,h)),e.push(M),s>cr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function zf(n,e,t){let i=new bn(n,e,t);return i.texture.mapping=Qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function dl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Bg(n,e,t){let i=new Float32Array(bs),s=new H(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Vf(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Hf(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function oh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function kg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ra||c===Ia,u=c===ms||c===gs;if(l||u){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ml(n)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new ml(n)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function zg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ks("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Vg(n,e,t,i){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,x=d.attributes.position,v=0;if(p!==null){let m=p.array;v=p.version;for(let y=0,_=m.length;y<_;y+=3){let M=m[y+0],w=m[y+1],T=m[y+2];f.push(M,w,w,T,T,M)}}else if(x!==void 0){let m=x.array;v=x.version;for(let y=0,_=m.length/3-1;y<_;y+=3){let M=y+0,w=y+1,T=y+2;f.push(M,w,w,T,T,M)}}else return;let g=new(Vc(f)?Wr:Gr)(f,1);g.version=v;let h=r.get(d);h&&e.remove(h),r.set(d,g)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Hg(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){n.drawElements(i,p,r,f*a),t.update(p,i,1)}function l(f,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,f*a,x),t.update(p,i,x))}function u(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,x);let g=0;for(let h=0;h<x;h++)g+=p[h];t.update(g,i,1)}function d(f,p,x,v){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<f.length;h++)l(f[h]/a,p[h],v[h]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,x);let h=0;for(let m=0;m<x;m++)h+=p[m]*v[m];t.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Gg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Wg(n,e,t){let i=new WeakMap,s=new ht;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let b=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],y=0;p===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*M*4*d),T=new Hr(w,_,M,d);T.type=jn,T.needsUpdate=!0;let E=y*4;for(let S=0;S<d;S++){let R=g[S],D=h[S],P=m[S],L=_*M*4*S;for(let k=0;k<R.count;k++){let z=k*E;p===!0&&(s.fromBufferAttribute(R,k),w[L+z+0]=s.x,w[L+z+1]=s.y,w[L+z+2]=s.z,w[L+z+3]=0),x===!0&&(s.fromBufferAttribute(D,k),w[L+z+4]=s.x,w[L+z+5]=s.y,w[L+z+6]=s.z,w[L+z+7]=0),v===!0&&(s.fromBufferAttribute(P,k),w[L+z+8]=s.x,w[L+z+9]=s.y,w[L+z+10]=s.z,w[L+z+11]=P.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new Fe(_,M)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Xg(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var ad=new Kt,Gf=new Jr(1,1),ld=new Hr,cd=new ra,hd=new qr,Wf=[],Xf=[],qf=new Float32Array(16),Yf=new Float32Array(9),Zf=new Float32Array(4);function ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xl(n,e){let t=Xf[e];t===void 0&&(t=new Int32Array(e),Xf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function Zg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function Jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function $g(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;Zf.set(i),n.uniformMatrix2fv(this.addr,!1,Zf),Lt(t,i)}}function Kg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;Yf.set(i),n.uniformMatrix3fv(this.addr,!1,Yf),Lt(t,i)}}function jg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;qf.set(i),n.uniformMatrix4fv(this.addr,!1,qf),Lt(t,i)}}function Qg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function ax(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Gf.compareFunction=Oc,r=Gf):r=ad,t.setTexture2D(e||r,s)}function lx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cd,s)}function cx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||hd,s)}function hx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ld,s)}function ux(n){switch(n){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return $g;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}function fx(n,e){n.uniform1fv(this.addr,e)}function dx(n,e){let t=ur(e,this.size,2);n.uniform2fv(this.addr,t)}function px(n,e){let t=ur(e,this.size,3);n.uniform3fv(this.addr,t)}function mx(n,e){let t=ur(e,this.size,4);n.uniform4fv(this.addr,t)}function gx(n,e){let t=ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xx(n,e){let t=ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _x(n,e){let t=ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function vx(n,e){n.uniform1iv(this.addr,e)}function yx(n,e){n.uniform2iv(this.addr,e)}function bx(n,e){n.uniform3iv(this.addr,e)}function Mx(n,e){n.uniform4iv(this.addr,e)}function Sx(n,e){n.uniform1uiv(this.addr,e)}function wx(n,e){n.uniform2uiv(this.addr,e)}function Tx(n,e){n.uniform3uiv(this.addr,e)}function Ex(n,e){n.uniform4uiv(this.addr,e)}function Ax(n,e,t){let i=this.cache,s=e.length,r=xl(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ad,r[a])}function Cx(n,e,t){let i=this.cache,s=e.length,r=xl(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cd,r[a])}function Rx(n,e,t){let i=this.cache,s=e.length,r=xl(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||hd,r[a])}function Ix(n,e,t){let i=this.cache,s=e.length,r=xl(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ld,r[a])}function Px(n){switch(n){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return _x;case 5124:case 35670:return vx;case 35667:case 35671:return yx;case 35668:case 35672:return bx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return wx;case 36295:return Tx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Ix}}var jc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ux(t.type)}},Qc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Px(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Jf(n,e){n.seq.push(e),n.map[e.id]=e}function Lx(n,e,t){let i=n.name,s=i.length;for(Kc.lastIndex=0;;){let r=Kc.exec(i),a=Kc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Jf(t,l===void 0?new jc(o,n,e):new Qc(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new eh(o),Jf(t,d)),t=d}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Lx(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function $f(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Dx=37297,Ux=0;function Nx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Kf=new ke;function Fx(n){je._getMatrix(Kf,je.workingColorSpace,n);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case kr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Nx(n.getShaderSource(e),o)}else return r}function Ox(n,e){let t=Fx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bx(n,e){let t;switch(e){case df:t="Linear";break;case pf:t="Reinhard";break;case mf:t="Cineon";break;case gf:t="ACESFilmic";break;case _f:t="AgX";break;case vf:t="Neutral";break;case xf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new H;function kx(){je.getLuminanceCoefficients(pl);let n=pl.x.toFixed(4),e=pl.y.toFixed(4),t=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Vx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Hx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ro(n){return n!==""}function Qf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ed(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(n){return n.replace(Gx,Xx)}var Wx=new Map;function Xx(n,e){let t=He[e];if(t===void 0){let i=Wx.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return th(t)}var qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(n){return n.replace(qx,Yx)}function Yx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function Jx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ms:case gs:e="ENVMAP_TYPE_CUBE";break;case Qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $x(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===gs&&(e="ENVMAP_MODE_REFRACTION"),e}function Kx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ac:e="ENVMAP_BLENDING_MULTIPLY";break;case uf:e="ENVMAP_BLENDING_MIX";break;case ff:e="ENVMAP_BLENDING_ADD";break}return e}function jx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Qx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Zx(t),l=Jx(t),u=$x(t),d=Kx(t),f=jx(t),p=zx(t),x=Vx(r),v=s.createProgram(),g,h,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ro).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ro).join(`
`),h.length>0&&(h+=`
`)):(g=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),h=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?He.tonemapping_pars_fragment:"",t.toneMapping!==pi?Bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Ox("linearToOutputTexel",t.outputColorSpace),kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=th(a),a=Qf(a,t),a=ed(a,t),o=th(o),o=Qf(o,t),o=ed(o,t),a=td(a),o=td(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=m+g+a,_=m+h+o,M=$f(s,s.VERTEX_SHADER,y),w=$f(s,s.FRAGMENT_SHADER,_);s.attachShader(v,M),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(w)||"",k=D.trim(),z=P.trim(),N=L.trim(),O=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,M,w);else{let ae=jf(s,M,"vertex"),me=jf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+ae+`
`+me)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||N==="")&&(J=!1);J&&(R.diagnostics={runnable:O,programLog:k,vertexShader:{log:z,prefix:g},fragmentShader:{log:N,prefix:h}})}s.deleteShader(M),s.deleteShader(w),E=new hr(s,v),b=Hx(s,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Dx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ux++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}var e1=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ih(e),t.set(e,i)),i}},ih=class{constructor(e){this.id=e1++,this.code=e,this.usedTimes=0}};function t1(n,e,t,i,s,r,a){let o=new er,c=new nh,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,R,D,P){let L=D.fog,k=P.geometry,z=b.isMeshStandardMaterial?D.environment:null,N=(b.isMeshStandardMaterial?t:e).get(b.envMap||z),O=N&&N.mapping===Qr?N.image.height:null,J=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ae=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,me=ae!==void 0?ae.length:0,ge=0;k.morphAttributes.position!==void 0&&(ge=1),k.morphAttributes.normal!==void 0&&(ge=2),k.morphAttributes.color!==void 0&&(ge=3);let $e,tt,ze,Y;if(J){let nt=Qn[J];$e=nt.vertexShader,tt=nt.fragmentShader}else $e=b.vertexShader,tt=b.fragmentShader,c.update(b),ze=c.getVertexShaderID(b),Y=c.getFragmentShaderID(b);let j=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Ie=P.isInstancedMesh===!0,ve=P.isBatchedMesh===!0,Ge=!!b.map,yt=!!b.matcap,U=!!N,it=!!b.aoMap,$=!!b.lightMap,ee=!!b.bumpMap,re=!!b.normalMap,Ne=!!b.displacementMap,_e=!!b.emissiveMap,Pe=!!b.metalnessMap,bt=!!b.roughnessMap,Ke=b.anisotropy>0,I=b.clearcoat>0,A=b.dispersion>0,G=b.iridescence>0,q=b.sheen>0,Q=b.transmission>0,Z=Ke&&!!b.anisotropyMap,Ae=I&&!!b.clearcoatMap,oe=I&&!!b.clearcoatNormalMap,ye=I&&!!b.clearcoatRoughnessMap,be=G&&!!b.iridescenceMap,te=G&&!!b.iridescenceThicknessMap,he=q&&!!b.sheenColorMap,le=q&&!!b.sheenRoughnessMap,de=!!b.specularMap,fe=!!b.specularColorMap,Ve=!!b.specularIntensityMap,F=Q&&!!b.transmissionMap,se=Q&&!!b.thicknessMap,ce=!!b.gradientMap,Se=!!b.alphaMap,ne=b.alphaTest>0,K=!!b.alphaHash,Te=!!b.extensions,Oe=pi;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Oe=n.toneMapping);let ct={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:$e,fragmentShader:tt,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ve,batchingColor:ve&&P._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&P.instanceColor!==null,instancingMorph:Ie&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ls,alphaToCoverage:!!b.alphaToCoverage,map:Ge,matcap:yt,envMap:U,envMapMode:U&&N.mapping,envMapCubeUVHeight:O,aoMap:it,lightMap:$,bumpMap:ee,normalMap:re,displacementMap:f&&Ne,emissiveMap:_e,normalMapObjectSpace:re&&b.normalMapType===wf,normalMapTangentSpace:re&&b.normalMapType===Sf,metalnessMap:Pe,roughnessMap:bt,anisotropy:Ke,anisotropyMap:Z,clearcoat:I,clearcoatMap:Ae,clearcoatNormalMap:oe,clearcoatRoughnessMap:ye,dispersion:A,iridescence:G,iridescenceMap:be,iridescenceThicknessMap:te,sheen:q,sheenColorMap:he,sheenRoughnessMap:le,specularMap:de,specularColorMap:fe,specularIntensityMap:Ve,transmission:Q,transmissionMap:F,thicknessMap:se,gradientMap:ce,opaque:b.transparent===!1&&b.blending===Di&&b.alphaToCoverage===!1,alphaMap:Se,alphaTest:ne,alphaHash:K,combine:b.combine,mapUv:Ge&&v(b.map.channel),aoMapUv:it&&v(b.aoMap.channel),lightMapUv:$&&v(b.lightMap.channel),bumpMapUv:ee&&v(b.bumpMap.channel),normalMapUv:re&&v(b.normalMap.channel),displacementMapUv:Ne&&v(b.displacementMap.channel),emissiveMapUv:_e&&v(b.emissiveMap.channel),metalnessMapUv:Pe&&v(b.metalnessMap.channel),roughnessMapUv:bt&&v(b.roughnessMap.channel),anisotropyMapUv:Z&&v(b.anisotropyMap.channel),clearcoatMapUv:Ae&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:he&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:le&&v(b.sheenRoughnessMap.channel),specularMapUv:de&&v(b.specularMap.channel),specularColorMapUv:fe&&v(b.specularColorMap.channel),specularIntensityMapUv:Ve&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:se&&v(b.thicknessMap.channel),alphaMapUv:Se&&v(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||Ke),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Ge||Se),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:P.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ge,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Ge&&b.map.isVideoTexture===!0&&je.getTransfer(b.map.colorSpace)===rt,decodeVideoTextureEmissive:_e&&b.emissiveMap.isVideoTexture===!0&&je.getTransfer(b.emissiveMap.colorSpace)===rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ut,flipSided:b.side===Bt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Te&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&b.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function h(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(m(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let S=x[b.type],R;if(S){let D=Qn[S];R=Nf.clone(D.uniforms)}else R=b.uniforms;return R}function M(b,S){let R;for(let D=0,P=u.length;D<P;D++){let L=u[D];if(L.cacheKey===S){R=L,++R.usedTimes;break}}return R===void 0&&(R=new Qx(n,S,b,r),u.push(R)),R}function w(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function T(b){c.remove(b)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:_,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:E}}function n1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function i1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function id(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,f,p,x,v,g){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:x,renderOrder:d.renderOrder,z:v,group:g},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=x,h.renderOrder=d.renderOrder,h.z=v,h.group=g),e++,h}function o(d,f,p,x,v,g){let h=a(d,f,p,x,v,g);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):t.push(h)}function c(d,f,p,x,v,g){let h=a(d,f,p,x,v,g);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||i1),i.length>1&&i.sort(f||id),s.length>1&&s.sort(f||id)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function s1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new sd,n.set(i,[a])):s>=r.length?(a=new sd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function r1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ye};break;case"SpotLight":t={position:new H,direction:new H,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function o1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var a1=0;function l1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function c1(n){let e=new r1,t=o1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let s=new H,r=new St,a=new St;function o(l){let u=0,d=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,x=0,v=0,g=0,h=0,m=0,y=0,_=0,M=0,w=0,T=0;l.sort(l1);for(let b=0,S=l.length;b<S;b++){let R=l[b],D=R.color,P=R.intensity,L=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*P,d+=D.g*P,f+=D.b*P;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],P);T++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let N=R.shadow,O=t.get(R);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=R.shadow.matrix,m++}i.directional[p]=z,p++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(D).multiplyScalar(P),z.distance=L,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[v]=z;let N=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,N.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[v]=N.matrix,R.castShadow){let O=t.get(R);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=k,_++}v++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(D).multiplyScalar(P),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=z,g++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let N=R.shadow,O=t.get(R);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,O.shadowCameraNear=N.camera.near,O.shadowCameraFar=N.camera.far,i.pointShadow[x]=O,i.pointShadowMap[x]=k,i.pointShadowMatrix[x]=R.shadow.matrix,y++}i.point[x]=z,x++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(P),z.groundColor.copy(R.groundColor).multiplyScalar(P),i.hemi[h]=z,h++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==p||E.pointLength!==x||E.spotLength!==v||E.rectAreaLength!==g||E.hemiLength!==h||E.numDirectionalShadows!==m||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=x,i.hemi.length=h,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,E.directionalLength=p,E.pointLength=x,E.spotLength=v,E.rectAreaLength=g,E.hemiLength=h,E.numDirectionalShadows=m,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=T,i.version=a1++)}function c(l,u){let d=0,f=0,p=0,x=0,v=0,g=u.matrixWorldInverse;for(let h=0,m=l.length;h<m;h++){let y=l[h];if(y.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function rd(n){let e=new c1(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function h1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rd(n),e.set(s,[o])):r>=a.length?(o=new rd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var u1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function d1(n,e,t){let i=new Zr,s=new Fe,r=new Fe,a=new ht,o=new ha({depthPacking:Mf}),c=new ua,l={},u=t.maxTextureSize,d={[On]:Bt,[Bt]:On,[Ut]:Ut},f=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:u1,fragmentShader:f1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ot;x.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wc;let h=this.type;this.render=function(w,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(di),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=h!==$n&&this.type===$n,L=h===$n&&this.type!==$n;for(let k=0,z=w.length;k<z;k++){let N=w[k],O=N.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let J=O.getFrameExtents();if(s.multiply(J),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,O.mapSize.y=r.y)),O.map===null||P===!0||L===!0){let me=this.type!==$n?{minFilter:Ht,magFilter:Ht}:{};O.map!==null&&O.map.dispose(),O.map=new bn(s.x,s.y,me),O.map.texture.name=N.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let ae=O.getViewportCount();for(let me=0;me<ae;me++){let ge=O.getViewport(me);a.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),D.viewport(a),O.updateMatrices(N,me),i=O.getFrustum(),_(T,E,O.camera,N,this.type)}O.isPointLightShadow!==!0&&this.type===$n&&m(O,E),O.needsUpdate=!1}h=this.type,g.needsUpdate=!1,n.setRenderTarget(b,S,R)};function m(w,T){let E=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,E,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,E,p,v,null)}function y(w,T,E,b){let S=null,R=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)S=R;else if(S=E.isPointLight===!0?c:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=S.uuid,P=T.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let k=L[P];k===void 0&&(k=S.clone(),L[P]=k,T.addEventListener("dispose",M)),S=k}if(S.visible=T.visible,S.wireframe=T.wireframe,b===$n?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:d[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=n.properties.get(S);D.light=E}return S}function _(w,T,E,b,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===$n)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let P=e.update(w),L=w.material;if(Array.isArray(L)){let k=P.groups;for(let z=0,N=k.length;z<N;z++){let O=k[z],J=L[O.materialIndex];if(J&&J.visible){let ae=y(w,J,b,S);w.onBeforeShadow(n,w,T,E,P,ae,O),n.renderBufferDirect(E,null,P,ae,w,O),w.onAfterShadow(n,w,T,E,P,ae,O)}}}else if(L.visible){let k=y(w,L,b,S);w.onBeforeShadow(n,w,T,E,P,k,null),n.renderBufferDirect(E,null,P,k,w,null),w.onAfterShadow(n,w,T,E,P,k,null)}}let D=w.children;for(let P=0,L=D.length;P<L;P++)_(D[P],T,E,b,S)}function M(w){w.target.removeEventListener("dispose",M);for(let E in l){let b=l[E],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var p1={[Ma]:Sa,[wa]:Aa,[Ta]:Ca,[as]:Ea,[Sa]:Ma,[Aa]:wa,[Ca]:Ta,[Ea]:as};function m1(n,e){function t(){let F=!1,se=new ht,ce=null,Se=new ht(0,0,0,0);return{setMask:function(ne){ce!==ne&&!F&&(n.colorMask(ne,ne,ne,ne),ce=ne)},setLocked:function(ne){F=ne},setClear:function(ne,K,Te,Oe,ct){ct===!0&&(ne*=Oe,K*=Oe,Te*=Oe),se.set(ne,K,Te,Oe),Se.equals(se)===!1&&(n.clearColor(ne,K,Te,Oe),Se.copy(se))},reset:function(){F=!1,ce=null,Se.set(-1,0,0,0)}}}function i(){let F=!1,se=!1,ce=null,Se=null,ne=null;return{setReversed:function(K){if(se!==K){let Te=e.get("EXT_clip_control");K?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),se=K;let Oe=ne;ne=null,this.setClear(Oe)}},getReversed:function(){return se},setTest:function(K){K?j(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(K){ce!==K&&!F&&(n.depthMask(K),ce=K)},setFunc:function(K){if(se&&(K=p1[K]),Se!==K){switch(K){case Ma:n.depthFunc(n.NEVER);break;case Sa:n.depthFunc(n.ALWAYS);break;case wa:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case Ta:n.depthFunc(n.EQUAL);break;case Ea:n.depthFunc(n.GEQUAL);break;case Aa:n.depthFunc(n.GREATER);break;case Ca:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=K}},setLocked:function(K){F=K},setClear:function(K){ne!==K&&(se&&(K=1-K),n.clearDepth(K),ne=K)},reset:function(){F=!1,ce=null,Se=null,ne=null,se=!1}}}function s(){let F=!1,se=null,ce=null,Se=null,ne=null,K=null,Te=null,Oe=null,ct=null;return{setTest:function(nt){F||(nt?j(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(nt){se!==nt&&!F&&(n.stencilMask(nt),se=nt)},setFunc:function(nt,ei,Wn){(ce!==nt||Se!==ei||ne!==Wn)&&(n.stencilFunc(nt,ei,Wn),ce=nt,Se=ei,ne=Wn)},setOp:function(nt,ei,Wn){(K!==nt||Te!==ei||Oe!==Wn)&&(n.stencilOp(nt,ei,Wn),K=nt,Te=ei,Oe=Wn)},setLocked:function(nt){F=nt},setClear:function(nt){ct!==nt&&(n.clearStencil(nt),ct=nt)},reset:function(){F=!1,se=null,ce=null,Se=null,ne=null,K=null,Te=null,Oe=null,ct=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],x=null,v=!1,g=null,h=null,m=null,y=null,_=null,M=null,w=null,T=new Ye(0,0,0),E=0,b=!1,S=null,R=null,D=null,P=null,L=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,N=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=N>=2);let J=null,ae={},me=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),$e=new ht().fromArray(me),tt=new ht().fromArray(ge);function ze(F,se,ce,Se){let ne=new Uint8Array(4),K=n.createTexture();n.bindTexture(F,K),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<ce;Te++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(se+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return K}let Y={};Y[n.TEXTURE_2D]=ze(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=ze(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=ze(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=ze(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(as),ee(!1),re(Sc),j(n.CULL_FACE),it(di);function j(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function xe(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ie(F,se){return d[F]!==se?(n.bindFramebuffer(F,se),d[F]=se,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=se),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=se),!0):!1}function ve(F,se){let ce=p,Se=!1;if(F){ce=f.get(se),ce===void 0&&(ce=[],f.set(se,ce));let ne=F.textures;if(ce.length!==ne.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let K=0,Te=ne.length;K<Te;K++)ce[K]=n.COLOR_ATTACHMENT0+K;ce.length=ne.length,Se=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ce)}function Ge(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let yt={[Ui]:n.FUNC_ADD,[Yu]:n.FUNC_SUBTRACT,[Zu]:n.FUNC_REVERSE_SUBTRACT};yt[Ju]=n.MIN,yt[$u]=n.MAX;let U={[Ku]:n.ZERO,[ju]:n.ONE,[Qu]:n.SRC_COLOR,[Qo]:n.SRC_ALPHA,[of]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[tf]:n.DST_ALPHA,[ef]:n.ONE_MINUS_SRC_COLOR,[ea]:n.ONE_MINUS_SRC_ALPHA,[rf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[af]:n.CONSTANT_COLOR,[lf]:n.ONE_MINUS_CONSTANT_COLOR,[cf]:n.CONSTANT_ALPHA,[hf]:n.ONE_MINUS_CONSTANT_ALPHA};function it(F,se,ce,Se,ne,K,Te,Oe,ct,nt){if(F===di){v===!0&&(xe(n.BLEND),v=!1);return}if(v===!1&&(j(n.BLEND),v=!0),F!==qu){if(F!==g||nt!==b){if((h!==Ui||_!==Ui)&&(n.blendEquation(n.FUNC_ADD),h=Ui,_=Ui),nt)switch(F){case Di:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ki:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Di:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}m=null,y=null,M=null,w=null,T.set(0,0,0),E=0,g=F,b=nt}return}ne=ne||se,K=K||ce,Te=Te||Se,(se!==h||ne!==_)&&(n.blendEquationSeparate(yt[se],yt[ne]),h=se,_=ne),(ce!==m||Se!==y||K!==M||Te!==w)&&(n.blendFuncSeparate(U[ce],U[Se],U[K],U[Te]),m=ce,y=Se,M=K,w=Te),(Oe.equals(T)===!1||ct!==E)&&(n.blendColor(Oe.r,Oe.g,Oe.b,ct),T.copy(Oe),E=ct),g=F,b=!1}function $(F,se){F.side===Ut?xe(n.CULL_FACE):j(n.CULL_FACE);let ce=F.side===Bt;se&&(ce=!ce),ee(ce),F.blending===Di&&F.transparent===!1?it(di):it(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Se=F.stencilWrite;o.setTest(Se),Se&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_e(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function re(F){F!==Gu?(j(n.CULL_FACE),F!==R&&(F===Sc?n.cullFace(n.BACK):F===Wu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),R=F}function Ne(F){F!==D&&(z&&n.lineWidth(F),D=F)}function _e(F,se,ce){F?(j(n.POLYGON_OFFSET_FILL),(P!==se||L!==ce)&&(n.polygonOffset(se,ce),P=se,L=ce)):xe(n.POLYGON_OFFSET_FILL)}function Pe(F){F?j(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function bt(F){F===void 0&&(F=n.TEXTURE0+k-1),J!==F&&(n.activeTexture(F),J=F)}function Ke(F,se,ce){ce===void 0&&(J===null?ce=n.TEXTURE0+k-1:ce=J);let Se=ae[ce];Se===void 0&&(Se={type:void 0,texture:void 0},ae[ce]=Se),(Se.type!==F||Se.texture!==se)&&(J!==ce&&(n.activeTexture(ce),J=ce),n.bindTexture(F,se||Y[F]),Se.type=F,Se.texture=se)}function I(){let F=ae[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(F){$e.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),$e.copy(F))}function le(F){tt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),tt.copy(F))}function de(F,se){let ce=l.get(se);ce===void 0&&(ce=new WeakMap,l.set(se,ce));let Se=ce.get(F);Se===void 0&&(Se=n.getUniformBlockIndex(se,F.name),ce.set(F,Se))}function fe(F,se){let Se=l.get(se).get(F);c.get(se)!==Se&&(n.uniformBlockBinding(se,Se,F.__bindingPointIndex),c.set(se,Se))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},J=null,ae={},d={},f=new WeakMap,p=[],x=null,v=!1,g=null,h=null,m=null,y=null,_=null,M=null,w=null,T=new Ye(0,0,0),E=0,b=!1,S=null,R=null,D=null,P=null,L=null,$e.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:xe,bindFramebuffer:Ie,drawBuffers:ve,useProgram:Ge,setBlending:it,setMaterial:$,setFlipSided:ee,setCullFace:re,setLineWidth:Ne,setPolygonOffset:_e,setScissorTest:Pe,activeTexture:bt,bindTexture:Ke,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:G,texImage2D:be,texImage3D:te,updateUBOMapping:de,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:ye,texSubImage2D:q,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ae,scissor:he,viewport:le,reset:Ve}}function g1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,A){return p?new OffscreenCanvas(I,A):Vr("canvas")}function v(I,A,G){let q=1,Q=Ke(I);if((Q.width>G||Q.height>G)&&(q=G/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(q*Q.width),Ae=Math.floor(q*Q.height);d===void 0&&(d=x(Z,Ae));let oe=A?x(Z,Ae):d;return oe.width=Z,oe.height=Ae,oe.getContext("2d").drawImage(I,0,0,Z,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Ae+")."),oe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function g(I){return I.generateMipmaps}function h(I){n.generateMipmap(I)}function m(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,A,G,q,Q=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=A;if(A===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),A===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),A===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),A===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),A===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),A===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),A===n.RGBA){let Ae=Q?kr:je.getTransfer(q);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=Ae===rt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(I,A){let G;return I?A===null||A===Vi||A===rr?G=n.DEPTH24_STENCIL8:A===jn?G=n.DEPTH32F_STENCIL8:A===ir&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vi||A===rr?G=n.DEPTH_COMPONENT24:A===jn?G=n.DEPTH_COMPONENT32F:A===ir&&(G=n.DEPTH_COMPONENT16),G}function M(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==$t?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&u.delete(A)}function T(I){let A=I.target;A.removeEventListener("dispose",T),S(A)}function E(I){let A=i.get(I);if(A.__webglInit===void 0)return;let G=I.source,q=f.get(G);if(q){let Q=q[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(I),Object.keys(q).length===0&&f.delete(G)}i.remove(I)}function b(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let G=I.source,q=f.get(G);delete q[A.__cacheKey],a.memory.textures--}function S(I){let A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(A.__webglFramebuffer[q]))for(let Q=0;Q<A.__webglFramebuffer[q].length;Q++)n.deleteFramebuffer(A.__webglFramebuffer[q][Q]);else n.deleteFramebuffer(A.__webglFramebuffer[q]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[q])}else{if(Array.isArray(A.__webglFramebuffer))for(let q=0;q<A.__webglFramebuffer.length;q++)n.deleteFramebuffer(A.__webglFramebuffer[q]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let q=0;q<A.__webglColorRenderbuffer.length;q++)A.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[q]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=I.textures;for(let q=0,Q=G.length;q<Q;q++){let Z=i.get(G[q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(G[q])}i.remove(I)}let R=0;function D(){R=0}function P(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function L(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function k(I,A){let G=i.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,I,A);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function z(I,A){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Y(G,I,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function N(I,A){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Y(G,I,A);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function O(I,A){let G=i.get(I);if(I.version>0&&G.__version!==I.version){j(G,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let J={[Zs]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[ta]:n.MIRRORED_REPEAT},ae={[Ht]:n.NEAREST,[yf]:n.NEAREST_MIPMAP_NEAREST,[eo]:n.NEAREST_MIPMAP_LINEAR,[$t]:n.LINEAR,[Pa]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},me={[Tf]:n.NEVER,[Pf]:n.ALWAYS,[Ef]:n.LESS,[Oc]:n.LEQUAL,[Af]:n.EQUAL,[If]:n.GEQUAL,[Cf]:n.GREATER,[Rf]:n.NOTEQUAL};function ge(I,A){if(A.type===jn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===$t||A.magFilter===Pa||A.magFilter===eo||A.magFilter===zi||A.minFilter===$t||A.minFilter===Pa||A.minFilter===eo||A.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,J[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,J[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,J[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ae[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,me[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ht||A.minFilter!==eo&&A.minFilter!==zi||A.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function $e(I,A){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let q=A.source,Q=f.get(q);Q===void 0&&(Q={},f.set(q,Q));let Z=L(A);if(Z!==I.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[Z].usedTimes++;let Ae=Q[I.__cacheKey];Ae!==void 0&&(Q[I.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(A)),I.__cacheKey=Z,I.__webglTexture=Q[Z].texture}return G}function tt(I,A,G){return Math.floor(Math.floor(I/G)/A)}function ze(I,A,G,q){let Z=I.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,G,q,A.data);else{Z.sort((te,he)=>te.start-he.start);let Ae=0;for(let te=1;te<Z.length;te++){let he=Z[Ae],le=Z[te],de=he.start+he.count,fe=tt(le.start,A.width,4),Ve=tt(he.start,A.width,4);le.start<=de+1&&fe===Ve&&tt(le.start+le.count-1,A.width,4)===fe?he.count=Math.max(he.count,le.start+le.count-he.start):(++Ae,Z[Ae]=le)}Z.length=Ae+1;let oe=n.getParameter(n.UNPACK_ROW_LENGTH),ye=n.getParameter(n.UNPACK_SKIP_PIXELS),be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let te=0,he=Z.length;te<he;te++){let le=Z[te],de=Math.floor(le.start/4),fe=Math.ceil(le.count/4),Ve=de%A.width,F=Math.floor(de/A.width),se=fe,ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Ve,F,se,ce,G,q,A.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function Y(I,A,G){let q=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(q=n.TEXTURE_3D);let Q=$e(I,A),Z=A.source;t.bindTexture(q,I.__webglTexture,n.TEXTURE0+G);let Ae=i.get(Z);if(Z.version!==Ae.__version||Q===!0){t.activeTexture(n.TEXTURE0+G);let oe=je.getPrimaries(je.workingColorSpace),ye=A.colorSpace===mi?null:je.getPrimaries(A.colorSpace),be=A.colorSpace===mi||oe===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let te=v(A.image,!1,s.maxTextureSize);te=bt(A,te);let he=r.convert(A.format,A.colorSpace),le=r.convert(A.type),de=y(A.internalFormat,he,le,A.colorSpace,A.isVideoTexture);ge(q,A);let fe,Ve=A.mipmaps,F=A.isVideoTexture!==!0,se=Ae.__version===void 0||Q===!0,ce=Z.dataReady,Se=M(A,te);if(A.isDepthTexture)de=_(A.format===or,A.type),se&&(F?t.texStorage2D(n.TEXTURE_2D,1,de,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,de,te.width,te.height,0,he,le,null));else if(A.isDataTexture)if(Ve.length>0){F&&se&&t.texStorage2D(n.TEXTURE_2D,Se,de,Ve[0].width,Ve[0].height);for(let ne=0,K=Ve.length;ne<K;ne++)fe=Ve[ne],F?ce&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,he,le,fe.data):t.texImage2D(n.TEXTURE_2D,ne,de,fe.width,fe.height,0,he,le,fe.data);A.generateMipmaps=!1}else F?(se&&t.texStorage2D(n.TEXTURE_2D,Se,de,te.width,te.height),ce&&ze(A,te,he,le)):t.texImage2D(n.TEXTURE_2D,0,de,te.width,te.height,0,he,le,te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){F&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,de,Ve[0].width,Ve[0].height,te.depth);for(let ne=0,K=Ve.length;ne<K;ne++)if(fe=Ve[ne],A.format!==Sn)if(he!==null)if(F){if(ce)if(A.layerUpdates.size>0){let Te=Xc(fe.width,fe.height,A.format,A.type);for(let Oe of A.layerUpdates){let ct=fe.data.subarray(Oe*Te/fe.data.BYTES_PER_ELEMENT,(Oe+1)*Te/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,Oe,fe.width,fe.height,1,he,ct)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,te.depth,he,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,de,fe.width,fe.height,te.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,te.depth,he,le,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,de,fe.width,fe.height,te.depth,0,he,le,fe.data)}else{F&&se&&t.texStorage2D(n.TEXTURE_2D,Se,de,Ve[0].width,Ve[0].height);for(let ne=0,K=Ve.length;ne<K;ne++)fe=Ve[ne],A.format!==Sn?he!==null?F?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,he,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ce&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,he,le,fe.data):t.texImage2D(n.TEXTURE_2D,ne,de,fe.width,fe.height,0,he,le,fe.data)}else if(A.isDataArrayTexture)if(F){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,de,te.width,te.height,te.depth),ce)if(A.layerUpdates.size>0){let ne=Xc(te.width,te.height,A.format,A.type);for(let K of A.layerUpdates){let Te=te.data.subarray(K*ne/te.data.BYTES_PER_ELEMENT,(K+1)*ne/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,te.width,te.height,1,he,le,Te)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,le,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,de,te.width,te.height,te.depth,0,he,le,te.data);else if(A.isData3DTexture)F?(se&&t.texStorage3D(n.TEXTURE_3D,Se,de,te.width,te.height,te.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,le,te.data)):t.texImage3D(n.TEXTURE_3D,0,de,te.width,te.height,te.depth,0,he,le,te.data);else if(A.isFramebufferTexture){if(se)if(F)t.texStorage2D(n.TEXTURE_2D,Se,de,te.width,te.height);else{let ne=te.width,K=te.height;for(let Te=0;Te<Se;Te++)t.texImage2D(n.TEXTURE_2D,Te,de,ne,K,0,he,le,null),ne>>=1,K>>=1}}else if(Ve.length>0){if(F&&se){let ne=Ke(Ve[0]);t.texStorage2D(n.TEXTURE_2D,Se,de,ne.width,ne.height)}for(let ne=0,K=Ve.length;ne<K;ne++)fe=Ve[ne],F?ce&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,he,le,fe):t.texImage2D(n.TEXTURE_2D,ne,de,he,le,fe);A.generateMipmaps=!1}else if(F){if(se){let ne=Ke(te);t.texStorage2D(n.TEXTURE_2D,Se,de,ne.width,ne.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,le,te)}else t.texImage2D(n.TEXTURE_2D,0,de,he,le,te);g(A)&&h(q),Ae.__version=Z.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function j(I,A,G){if(A.image.length!==6)return;let q=$e(I,A),Q=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let Z=i.get(Q);if(Q.version!==Z.__version||q===!0){t.activeTexture(n.TEXTURE0+G);let Ae=je.getPrimaries(je.workingColorSpace),oe=A.colorSpace===mi?null:je.getPrimaries(A.colorSpace),ye=A.colorSpace===mi||Ae===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let be=A.isCompressedTexture||A.image[0].isCompressedTexture,te=A.image[0]&&A.image[0].isDataTexture,he=[];for(let K=0;K<6;K++)!be&&!te?he[K]=v(A.image[K],!0,s.maxCubemapSize):he[K]=te?A.image[K].image:A.image[K],he[K]=bt(A,he[K]);let le=he[0],de=r.convert(A.format,A.colorSpace),fe=r.convert(A.type),Ve=y(A.internalFormat,de,fe,A.colorSpace),F=A.isVideoTexture!==!0,se=Z.__version===void 0||q===!0,ce=Q.dataReady,Se=M(A,le);ge(n.TEXTURE_CUBE_MAP,A);let ne;if(be){F&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ve,le.width,le.height);for(let K=0;K<6;K++){ne=he[K].mipmaps;for(let Te=0;Te<ne.length;Te++){let Oe=ne[Te];A.format!==Sn?de!==null?F?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,0,0,Oe.width,Oe.height,de,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,Ve,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,0,0,Oe.width,Oe.height,de,fe,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,Ve,Oe.width,Oe.height,0,de,fe,Oe.data)}}}else{if(ne=A.mipmaps,F&&se){ne.length>0&&Se++;let K=Ke(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ve,K.width,K.height)}for(let K=0;K<6;K++)if(te){F?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,he[K].width,he[K].height,de,fe,he[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,he[K].width,he[K].height,0,de,fe,he[K].data);for(let Te=0;Te<ne.length;Te++){let ct=ne[Te].image[K].image;F?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,0,0,ct.width,ct.height,de,fe,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,Ve,ct.width,ct.height,0,de,fe,ct.data)}}else{F?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,de,fe,he[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,de,fe,he[K]);for(let Te=0;Te<ne.length;Te++){let Oe=ne[Te];F?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,0,0,de,fe,Oe.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,Ve,de,fe,Oe.image[K])}}}g(A)&&h(n.TEXTURE_CUBE_MAP),Z.__version=Q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function xe(I,A,G,q,Q,Z){let Ae=r.convert(G.format,G.colorSpace),oe=r.convert(G.type),ye=y(G.internalFormat,Ae,oe,G.colorSpace),be=i.get(A),te=i.get(G);if(te.__renderTarget=A,!be.__hasExternalTextures){let he=Math.max(1,A.width>>Z),le=Math.max(1,A.height>>Z);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,ye,he,le,A.depth,0,Ae,oe,null):t.texImage2D(Q,Z,ye,he,le,0,Ae,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),_e(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,Q,te.__webglTexture,0,Ne(A)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,Q,te.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(I,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let q=A.depthTexture,Q=q&&q.isDepthTexture?q.type:null,Z=_(A.stencilBuffer,Q),Ae=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=Ne(A);_e(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,Z,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Z,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Z,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,I)}else{let q=A.textures;for(let Q=0;Q<q.length;Q++){let Z=q[Q],Ae=r.convert(Z.format,Z.colorSpace),oe=r.convert(Z.type),ye=y(Z.internalFormat,Ae,oe,Z.colorSpace),be=Ne(A);G&&_e(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,ye,A.width,A.height):_e(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,ye,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ye,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(A.depthTexture);q.__renderTarget=A,(!q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let Q=q.__webglTexture,Z=Ne(A);if(A.depthTexture.format===Js)_e(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(A.depthTexture.format===or)_e(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ge(I){let A=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),q){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=q}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let q=I.texture.mipmaps;q&&q.length>0?ve(A.__webglFramebuffer[0],I):ve(A.__webglFramebuffer,I)}else if(G){A.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[q]),A.__webglDepthbuffer[q]===void 0)A.__webglDepthbuffer[q]=n.createRenderbuffer(),Ie(A.__webglDepthbuffer[q],I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ie(A.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(I,A,G){let q=i.get(I);A!==void 0&&xe(q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ge(I)}function U(I){let A=I.texture,G=i.get(I),q=i.get(A);I.addEventListener("dispose",T);let Q=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Ae=Q.length>1;if(Ae||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=A.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[oe]=[];for(let ye=0;ye<A.mipmaps.length;ye++)G.__webglFramebuffer[oe][ye]=n.createFramebuffer()}else G.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)G.__webglFramebuffer[oe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let oe=0,ye=Q.length;oe<ye;oe++){let be=i.get(Q[oe]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&_e(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let ye=Q[oe];G.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[oe]);let be=r.convert(ye.format,ye.colorSpace),te=r.convert(ye.type),he=y(ye.internalFormat,be,te,ye.colorSpace,I.isXRRenderTarget===!0),le=Ne(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,he,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,G.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),ge(n.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps&&A.mipmaps.length>0)for(let ye=0;ye<A.mipmaps.length;ye++)xe(G.__webglFramebuffer[oe][ye],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye);else xe(G.__webglFramebuffer[oe],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(A)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let oe=0,ye=Q.length;oe<ye;oe++){let be=Q[oe],te=i.get(be),he=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),ge(he,be),xe(G.__webglFramebuffer,I,be,n.COLOR_ATTACHMENT0+oe,he,0),g(be)&&h(he)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,q.__webglTexture),ge(oe,A),A.mipmaps&&A.mipmaps.length>0)for(let ye=0;ye<A.mipmaps.length;ye++)xe(G.__webglFramebuffer[ye],I,A,n.COLOR_ATTACHMENT0,oe,ye);else xe(G.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,oe,0);g(A)&&h(oe),t.unbindTexture()}I.depthBuffer&&Ge(I)}function it(I){let A=I.textures;for(let G=0,q=A.length;G<q;G++){let Q=A[G];if(g(Q)){let Z=m(I),Ae=i.get(Q).__webglTexture;t.bindTexture(Z,Ae),h(Z),t.unbindTexture()}}}let $=[],ee=[];function re(I){if(I.samples>0){if(_e(I)===!1){let A=I.textures,G=I.width,q=I.height,Q=n.COLOR_BUFFER_BIT,Z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(I),oe=A.length>1;if(oe)for(let be=0;be<A.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let ye=I.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let be=0;be<A.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let te=i.get(A[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,G,q,0,0,G,q,Q,n.NEAREST),c===!0&&($.length=0,ee.length=0,$.push(n.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.resolveDepthBuffer===!1&&($.push(Z),ee.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<A.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[be]);let te=i.get(A[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ne(I){return Math.min(s.maxSamples,I.samples)}function _e(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pe(I){let A=a.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function bt(I,A){let G=I.colorSpace,q=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==ls&&G!==mi&&(je.getTransfer(G)===rt?(q!==Sn||Q!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=N,this.setTextureCube=O,this.rebindTextures=yt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=_e}function x1(n,e){function t(i,s=mi){let r,a=je.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===Da)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rc)return n.BYTE;if(i===Ic)return n.SHORT;if(i===ir)return n.UNSIGNED_SHORT;if(i===La)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===sr)return n.HALF_FLOAT;if(i===Dc)return n.ALPHA;if(i===Uc)return n.RGB;if(i===Sn)return n.RGBA;if(i===Js)return n.DEPTH_COMPONENT;if(i===or)return n.DEPTH_STENCIL;if(i===Nc)return n.RED;if(i===Na)return n.RED_INTEGER;if(i===Fc)return n.RG;if(i===Fa)return n.RG_INTEGER;if(i===Oa)return n.RGBA_INTEGER;if(i===to||i===no||i===io||i===so)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ba||i===ka||i===za||i===Va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ha||i===Ga||i===Wa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ha||i===Ga)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xa||i===qa||i===Ya||i===Za||i===Ja||i===$a||i===Ka||i===ja||i===Qa||i===el||i===tl||i===nl||i===il||i===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ya)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ja)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$a)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ka)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ja)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rl||i===ol||i===al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===rl)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===cl||i===hl||i===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var _1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new lt({vertexShader:_1,fragmentShader:v1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends hi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,x=null,v=typeof XRWebGLBinding<"u",g=new sh,h={},m=t.getContextAttributes(),y=null,_=null,M=[],w=[],T=new Fe,E=null,b=new tn;b.viewport=new ht;let S=new tn;S.viewport=new ht;let R=[b,S],D=new ba,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=M[Y];return j===void 0&&(j=new tr,M[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=M[Y];return j===void 0&&(j=new tr,M[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=M[Y];return j===void 0&&(j=new tr,M[Y]=j),j.getHandSpace()};function k(Y){let j=w.indexOf(Y.inputSource);if(j===-1)return;let xe=M[j];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,l||a),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",N);for(let Y=0;Y<M.length;Y++){let j=w[Y];j!==null&&(w[Y]=null,M[Y].disconnect(j))}P=null,L=null,g.reset();for(let Y in h)delete h[Y];e.setRenderTarget(y),p=null,f=null,d=null,s=null,_=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ie=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?or:Js,Ie=m.stencil?rr:Vi);let Ge={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new bn(f.textureWidth,f.textureHeight,{format:Sn,type:Kn,depthTexture:new Jr(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new bn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(Y){for(let j=0;j<Y.removed.length;j++){let xe=Y.removed[j],Ie=w.indexOf(xe);Ie>=0&&(w[Ie]=null,M[Ie].disconnect(xe))}for(let j=0;j<Y.added.length;j++){let xe=Y.added[j],Ie=w.indexOf(xe);if(Ie===-1){for(let Ge=0;Ge<M.length;Ge++)if(Ge>=w.length){w.push(xe),Ie=Ge;break}else if(w[Ge]===null){w[Ge]=xe,Ie=Ge;break}if(Ie===-1)break}let ve=M[Ie];ve&&ve.connect(xe)}}let O=new H,J=new H;function ae(Y,j,xe){O.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(xe.matrixWorld);let Ie=O.distanceTo(J),ve=j.projectionMatrix.elements,Ge=xe.projectionMatrix.elements,yt=ve[14]/(ve[10]-1),U=ve[14]/(ve[10]+1),it=(ve[9]+1)/ve[5],$=(ve[9]-1)/ve[5],ee=(ve[8]-1)/ve[0],re=(Ge[8]+1)/Ge[0],Ne=yt*ee,_e=yt*re,Pe=Ie/(-ee+re),bt=Pe*-ee;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(bt),Y.translateZ(Pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ve[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ke=yt+Pe,I=U+Pe,A=Ne-bt,G=_e+(Ie-bt),q=it*U/I*Ke,Q=$*U/I*Ke;Y.projectionMatrix.makePerspective(A,G,q,Q,Ke,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function me(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,xe=Y.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),D.near=S.near=b.near=j,D.far=S.far=b.far=xe,(P!==D.near||L!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,L=D.far),D.layers.mask=Y.layers.mask|6,b.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let Ie=Y.parent,ve=D.cameras;me(D,Ie);for(let Ge=0;Ge<ve.length;Ge++)me(ve[Ge],Ie);ve.length===2?ae(D,b,S):D.projectionMatrix.copy(b.projectionMatrix),ge(Y,D,Ie)};function ge(Y,j,xe){xe===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=$s*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return h[Y]};let $e=null;function tt(Y,j){if(u=j.getViewerPose(l||a),x=j,u!==null){let xe=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ie=!1;xe.length!==D.cameras.length&&(D.cameras.length=0,Ie=!0);for(let U=0;U<xe.length;U++){let it=xe[U],$=null;if(p!==null)$=p.getViewport(it);else{let re=d.getViewSubImage(f,it);$=re.viewport,U===0&&(e.setRenderTargetTextures(_,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(_))}let ee=R[U];ee===void 0&&(ee=new tn,ee.layers.enable(U),ee.viewport=new ht,R[U]=ee),ee.matrix.fromArray(it.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(it.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set($.x,$.y,$.width,$.height),U===0&&(D.matrix.copy(ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ie===!0&&D.cameras.push(ee)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let U=d.getDepthInformation(xe[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let U=0;U<xe.length;U++){let it=xe[U].camera;if(it){let $=h[it];$||($=new $r,h[it]=$);let ee=d.getCameraImage(it);$.sourceTexture=ee}}}}for(let xe=0;xe<M.length;xe++){let Ie=w[xe],ve=M[xe];Ie!==null&&ve!==void 0&&ve.update(Ie,j,l||a)}$e&&$e(Y,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),x=null}let ze=new od;ze.setAnimationLoop(tt),this.setAnimationLoop=function(Y){$e=Y},this.dispose=function(){}}},vs=new Jn,y1=new St;function b1(n,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,Hc(n)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,m,y,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(g,h):h.isMeshToonMaterial?(r(g,h),d(g,h)):h.isMeshPhongMaterial?(r(g,h),u(g,h)):h.isMeshStandardMaterial?(r(g,h),f(g,h),h.isMeshPhysicalMaterial&&p(g,h,_)):h.isMeshMatcapMaterial?(r(g,h),x(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),v(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(a(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?c(g,h,m,y):h.isSpriteMaterial?l(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Bt&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Bt&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let m=e.get(h),y=m.envMap,_=m.envMapRotation;y&&(g.envMap.value=y,vs.copy(_),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.envMapRotation.value.setFromMatrix4(y1.makeRotationFromEuler(vs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function a(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function c(g,h,m,y){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=y*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function l(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function d(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function f(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,m){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Bt&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,h){h.matcap&&(g.matcap.value=h.matcap)}function v(g,h){let m=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function M1(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(m,y){let _=y.program;i.uniformBlockBinding(m,_)}function l(m,y){let _=s[m.id];_===void 0&&(x(m),_=u(m),s[m.id]=_,m.addEventListener("dispose",g));let M=y.program;i.updateUBOMapping(m,M);let w=e.render.frame;r[m.id]!==w&&(f(m),r[m.id]=w)}function u(m){let y=d();m.__bindingPointIndex=y;let _=n.createBuffer(),M=m.__size,w=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function d(){for(let m=0;m<o;m++)if(a.indexOf(m)===-1)return a.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(m){let y=s[m.id],_=m.uniforms,M=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,T=_.length;w<T;w++){let E=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,S=E.length;b<S;b++){let R=E[b];if(p(R,w,b,M)===!0){let D=R.__offset,P=Array.isArray(R.value)?R.value:[R.value],L=0;for(let k=0;k<P.length;k++){let z=P[k],N=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,D+L,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,L),L+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(m,y,_,M){let w=m.value,T=y+"_"+_;if(M[T]===void 0)return typeof w=="number"||typeof w=="boolean"?M[T]=w:M[T]=w.clone(),!0;{let E=M[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return M[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function x(m){let y=m.uniforms,_=0,M=16;for(let T=0,E=y.length;T<E;T++){let b=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,R=b.length;S<R;S++){let D=b[S],P=Array.isArray(D.value)?D.value:[D.value];for(let L=0,k=P.length;L<k;L++){let z=P[L],N=v(z),O=_%M,J=O%N.boundary,ae=O+J;_+=J,ae!==0&&M-ae<N.storage&&(_+=M-ae),D.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=N.storage}}}let w=_%M;return w>0&&(_+=M-w),m.__size=_,m.__cache={},this}function v(m){let y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=48,y.storage=48):m.isMatrix4?(y.boundary=64,y.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),y}function g(m){let y=m.target;y.removeEventListener("dispose",g);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let m in s)n.deleteBuffer(s[m]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}var gl=class{constructor(e={}){let{canvas:t=Lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),v=new Int32Array(4),g=null,h=null,m=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Ft;let w=0,T=0,E=null,b=-1,S=null,R=new ht,D=new ht,P=null,L=new Ye(0),k=0,z=t.width,N=t.height,O=1,J=null,ae=null,me=new ht(0,0,z,N),ge=new ht(0,0,z,N),$e=!1,tt=new Zr,ze=!1,Y=!1,j=new St,xe=new H,Ie=new ht,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function yt(){return E===null?O:1}let U=i;function it(C,B){return t.getContext(C,B)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ne,!1),U===null){let B="webgl2";if(U=it(B,C),U===null)throw it(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let $,ee,re,Ne,_e,Pe,bt,Ke,I,A,G,q,Q,Z,Ae,oe,ye,be,te,he,le,de,fe,Ve;function F(){$=new zg(U),$.init(),de=new x1(U,$),ee=new Dg(U,$,e,de),re=new m1(U,$),ee.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),Ne=new Gg(U),_e=new n1,Pe=new g1(U,$,re,_e,ee,de,Ne),bt=new Ng(_),Ke=new kg(_),I=new Jp(U),fe=new Pg(U,I),A=new Vg(U,I,Ne,fe),G=new Xg(U,A,I,Ne),te=new Wg(U,ee,Pe),oe=new Ug(_e),q=new t1(_,bt,Ke,$,ee,fe,oe),Q=new b1(_,_e),Z=new s1,Ae=new h1($),be=new Ig(_,bt,Ke,re,G,p,c),ye=new d1(_,G,ee),Ve=new M1(U,Ne,ee,re),he=new Lg(U,$,Ne),le=new Hg(U,$,Ne),Ne.programs=q.programs,_.capabilities=ee,_.extensions=$,_.properties=_e,_.renderLists=Z,_.shadowMap=ye,_.state=re,_.info=Ne}F();let se=new rh(_,U);this.xr=se,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=$.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(z,N,!1))},this.getSize=function(C){return C.set(z,N)},this.setSize=function(C,B,W=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,N=B,t.width=Math.floor(C*O),t.height=Math.floor(B*O),W===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(z*O,N*O).floor()},this.setDrawingBufferSize=function(C,B,W){z=C,N=B,O=W,t.width=Math.floor(C*W),t.height=Math.floor(B*W),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(me)},this.setViewport=function(C,B,W,X){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,B,W,X),re.viewport(R.copy(me).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(ge)},this.setScissor=function(C,B,W,X){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,B,W,X),re.scissor(D.copy(ge).multiplyScalar(O).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(C){re.setScissorTest($e=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,W=!0){let X=0;if(C){let V=!1;if(E!==null){let ie=E.texture.format;V=ie===Oa||ie===Fa||ie===Na}if(V){let ie=E.texture.type,pe=ie===Kn||ie===Vi||ie===ir||ie===rr||ie===Da||ie===Ua,we=be.getClearColor(),Me=be.getClearAlpha(),De=we.r,Ue=we.g,Ce=we.b;pe?(x[0]=De,x[1]=Ue,x[2]=Ce,x[3]=Me,U.clearBufferuiv(U.COLOR,0,x)):(v[0]=De,v[1]=Ue,v[2]=Ce,v[3]=Me,U.clearBufferiv(U.COLOR,0,v))}else X|=U.COLOR_BUFFER_BIT}B&&(X|=U.DEPTH_BUFFER_BIT),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),be.dispose(),Z.dispose(),Ae.dispose(),_e.dispose(),bt.dispose(),Ke.dispose(),G.dispose(),fe.dispose(),Ve.dispose(),q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Wn),se.removeEventListener("sessionend",bh),Xi.stop()};function ce(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=Ne.autoReset,B=ye.enabled,W=ye.autoUpdate,X=ye.needsUpdate,V=ye.type;F(),Ne.autoReset=C,ye.enabled=B,ye.autoUpdate=W,ye.needsUpdate=X,ye.type=V}function ne(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function K(C){let B=C.target;B.removeEventListener("dispose",K),Te(B)}function Te(C){Oe(C),_e.remove(C)}function Oe(C){let B=_e.get(C).programs;B!==void 0&&(B.forEach(function(W){q.releaseProgram(W)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,W,X,V,ie){B===null&&(B=ve);let pe=V.isMesh&&V.matrixWorld.determinant()<0,we=Rd(C,B,W,X,V);re.setMaterial(X,pe);let Me=W.index,De=1;if(X.wireframe===!0){if(Me=A.getWireframeAttribute(W),Me===void 0)return;De=2}let Ue=W.drawRange,Ce=W.attributes.position,We=Ue.start*De,ot=(Ue.start+Ue.count)*De;ie!==null&&(We=Math.max(We,ie.start*De),ot=Math.min(ot,(ie.start+ie.count)*De)),Me!==null?(We=Math.max(We,0),ot=Math.min(ot,Me.count)):Ce!=null&&(We=Math.max(We,0),ot=Math.min(ot,Ce.count));let vt=ot-We;if(vt<0||vt===1/0)return;fe.setup(V,X,we,W,Me);let ut,at=he;if(Me!==null&&(ut=I.get(Me),at=le,at.setIndex(ut)),V.isMesh)X.wireframe===!0?(re.setLineWidth(X.wireframeLinewidth*yt()),at.setMode(U.LINES)):at.setMode(U.TRIANGLES);else if(V.isLine){let Re=X.linewidth;Re===void 0&&(Re=1),re.setLineWidth(Re*yt()),V.isLineSegments?at.setMode(U.LINES):V.isLineLoop?at.setMode(U.LINE_LOOP):at.setMode(U.LINE_STRIP)}else V.isPoints?at.setMode(U.POINTS):V.isSprite&&at.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if($.get("WEBGL_multi_draw"))at.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Re=V._multiDrawStarts,dt=V._multiDrawCounts,et=V._multiDrawCount,sn=Me?I.get(Me).bytesPerElement:1,Ts=_e.get(X).currentProgram.getUniforms();for(let rn=0;rn<et;rn++)Ts.setValue(U,"_gl_DrawID",rn),at.render(Re[rn]/sn,dt[rn])}else if(V.isInstancedMesh)at.renderInstances(We,vt,V.count);else if(W.isInstancedBufferGeometry){let Re=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,dt=Math.min(W.instanceCount,Re);at.renderInstances(We,vt,dt)}else at.render(We,vt)};function ct(C,B,W){C.transparent===!0&&C.side===Ut&&C.forceSinglePass===!1?(C.side=Bt,C.needsUpdate=!0,co(C,B,W),C.side=On,C.needsUpdate=!0,co(C,B,W),C.side=Ut):co(C,B,W)}this.compile=function(C,B,W=null){W===null&&(W=C),h=Ae.get(W),h.init(B),y.push(h),W.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),C!==W&&C.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights();let X=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ie=V.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){let we=ie[pe];ct(we,W,V),X.add(we)}else ct(ie,W,V),X.add(ie)}),h=y.pop(),X},this.compileAsync=function(C,B,W=null){let X=this.compile(C,B,W);return new Promise(V=>{function ie(){if(X.forEach(function(pe){_e.get(pe).currentProgram.isReady()&&X.delete(pe)}),X.size===0){V(C);return}setTimeout(ie,10)}$.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let nt=null;function ei(C){nt&&nt(C)}function Wn(){Xi.stop()}function bh(){Xi.start()}let Xi=new od;Xi.setAnimationLoop(ei),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(C){nt=C,se.setAnimationLoop(C),C===null?Xi.stop():Xi.start()},se.addEventListener("sessionstart",Wn),se.addEventListener("sessionend",bh),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,B,E),h=Ae.get(C,y.length),h.init(B),y.push(h),j.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),tt.setFromProjectionMatrix(j,Fn,B.reversedDepth),Y=this.localClippingEnabled,ze=oe.init(this.clippingPlanes,Y),g=Z.get(C,m.length),g.init(),m.push(g),se.enabled===!0&&se.isPresenting===!0){let ie=_.xr.getDepthSensingMesh();ie!==null&&Al(ie,B,-1/0,_.sortObjects)}Al(C,B,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(J,ae),Ge=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ge&&be.addToRenderList(g,C),this.info.render.frame++,ze===!0&&oe.beginShadows();let W=h.state.shadowsArray;ye.render(W,C,B),ze===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,V=g.transmissive;if(h.setupLights(),B.isArrayCamera){let ie=B.cameras;if(V.length>0)for(let pe=0,we=ie.length;pe<we;pe++){let Me=ie[pe];Sh(X,V,C,Me)}Ge&&be.render(C);for(let pe=0,we=ie.length;pe<we;pe++){let Me=ie[pe];Mh(g,C,Me,Me.viewport)}}else V.length>0&&Sh(X,V,C,B),Ge&&be.render(C),Mh(g,C,B);E!==null&&T===0&&(Pe.updateMultisampleRenderTarget(E),Pe.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(_,C,B),fe.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(h=y[y.length-1],ze===!0&&oe.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Al(C,B,W,X){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||tt.intersectsSprite(C)){X&&Ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(j);let pe=G.update(C),we=C.material;we.visible&&g.push(C,pe,we,W,Ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||tt.intersectsObject(C))){let pe=G.update(C),we=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ie.copy(C.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ie.copy(pe.boundingSphere.center)),Ie.applyMatrix4(C.matrixWorld).applyMatrix4(j)),Array.isArray(we)){let Me=pe.groups;for(let De=0,Ue=Me.length;De<Ue;De++){let Ce=Me[De],We=we[Ce.materialIndex];We&&We.visible&&g.push(C,pe,We,W,Ie.z,Ce)}}else we.visible&&g.push(C,pe,we,W,Ie.z,null)}}let ie=C.children;for(let pe=0,we=ie.length;pe<we;pe++)Al(ie[pe],B,W,X)}function Mh(C,B,W,X){let V=C.opaque,ie=C.transmissive,pe=C.transparent;h.setupLightsView(W),ze===!0&&oe.setGlobalState(_.clippingPlanes,W),X&&re.viewport(R.copy(X)),V.length>0&&lo(V,B,W),ie.length>0&&lo(ie,B,W),pe.length>0&&lo(pe,B,W),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Sh(C,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[X.id]===void 0&&(h.state.transmissionRenderTarget[X.id]=new bn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?sr:Kn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let ie=h.state.transmissionRenderTarget[X.id],pe=X.viewport||R;ie.setSize(pe.z*_.transmissionResolutionScale,pe.w*_.transmissionResolutionScale);let we=_.getRenderTarget(),Me=_.getActiveCubeFace(),De=_.getActiveMipmapLevel();_.setRenderTarget(ie),_.getClearColor(L),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),Ge&&be.render(W);let Ue=_.toneMapping;_.toneMapping=pi;let Ce=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),h.setupLightsView(X),ze===!0&&oe.setGlobalState(_.clippingPlanes,X),lo(C,W,X),Pe.updateMultisampleRenderTarget(ie),Pe.updateRenderTargetMipmap(ie),$.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ot=0,vt=B.length;ot<vt;ot++){let ut=B[ot],at=ut.object,Re=ut.geometry,dt=ut.material,et=ut.group;if(dt.side===Ut&&at.layers.test(X.layers)){let sn=dt.side;dt.side=Bt,dt.needsUpdate=!0,wh(at,W,X,Re,dt,et),dt.side=sn,dt.needsUpdate=!0,We=!0}}We===!0&&(Pe.updateMultisampleRenderTarget(ie),Pe.updateRenderTargetMipmap(ie))}_.setRenderTarget(we,Me,De),_.setClearColor(L,k),Ce!==void 0&&(X.viewport=Ce),_.toneMapping=Ue}function lo(C,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ie=C.length;V<ie;V++){let pe=C[V],we=pe.object,Me=pe.geometry,De=pe.group,Ue=pe.material;Ue.allowOverride===!0&&X!==null&&(Ue=X),we.layers.test(W.layers)&&wh(we,B,W,Me,Ue,De)}}function wh(C,B,W,X,V,ie){C.onBeforeRender(_,B,W,X,V,ie),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(_,B,W,X,C,ie),V.transparent===!0&&V.side===Ut&&V.forceSinglePass===!1?(V.side=Bt,V.needsUpdate=!0,_.renderBufferDirect(W,B,X,V,C,ie),V.side=On,V.needsUpdate=!0,_.renderBufferDirect(W,B,X,V,C,ie),V.side=Ut):_.renderBufferDirect(W,B,X,V,C,ie),C.onAfterRender(_,B,W,X,V,ie)}function co(C,B,W){B.isScene!==!0&&(B=ve);let X=_e.get(C),V=h.state.lights,ie=h.state.shadowsArray,pe=V.state.version,we=q.getParameters(C,V.state,ie,B,W),Me=q.getProgramCacheKey(we),De=X.programs;X.environment=C.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(C.isMeshStandardMaterial?Ke:bt).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,De===void 0&&(C.addEventListener("dispose",K),De=new Map,X.programs=De);let Ue=De.get(Me);if(Ue!==void 0){if(X.currentProgram===Ue&&X.lightsStateVersion===pe)return Eh(C,we),Ue}else we.uniforms=q.getUniforms(C),C.onBeforeCompile(we,_),Ue=q.acquireProgram(we,Me),De.set(Me,Ue),X.uniforms=we.uniforms;let Ce=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ce.clippingPlanes=oe.uniform),Eh(C,we),X.needsLights=Pd(C),X.lightsStateVersion=pe,X.needsLights&&(Ce.ambientLightColor.value=V.state.ambient,Ce.lightProbe.value=V.state.probe,Ce.directionalLights.value=V.state.directional,Ce.directionalLightShadows.value=V.state.directionalShadow,Ce.spotLights.value=V.state.spot,Ce.spotLightShadows.value=V.state.spotShadow,Ce.rectAreaLights.value=V.state.rectArea,Ce.ltc_1.value=V.state.rectAreaLTC1,Ce.ltc_2.value=V.state.rectAreaLTC2,Ce.pointLights.value=V.state.point,Ce.pointLightShadows.value=V.state.pointShadow,Ce.hemisphereLights.value=V.state.hemi,Ce.directionalShadowMap.value=V.state.directionalShadowMap,Ce.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ce.spotShadowMap.value=V.state.spotShadowMap,Ce.spotLightMatrix.value=V.state.spotLightMatrix,Ce.spotLightMap.value=V.state.spotLightMap,Ce.pointShadowMap.value=V.state.pointShadowMap,Ce.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=Ue,X.uniformsList=null,Ue}function Th(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=hr.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Eh(C,B){let W=_e.get(C);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Rd(C,B,W,X,V){B.isScene!==!0&&(B=ve),Pe.resetTextureUnits();let ie=B.fog,pe=X.isMeshStandardMaterial?B.environment:null,we=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ls,Me=(X.isMeshStandardMaterial?Ke:bt).get(X.envMap||pe),De=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ue=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!W.morphAttributes.position,We=!!W.morphAttributes.normal,ot=!!W.morphAttributes.color,vt=pi;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(vt=_.toneMapping);let ut=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,at=ut!==void 0?ut.length:0,Re=_e.get(X),dt=h.state.lights;if(ze===!0&&(Y===!0||C!==S)){let qt=C===S&&X.id===b;oe.setState(X,C,qt)}let et=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==dt.state.version||Re.outputColorSpace!==we||V.isBatchedMesh&&Re.batching===!1||!V.isBatchedMesh&&Re.batching===!0||V.isBatchedMesh&&Re.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Re.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Re.instancing===!1||!V.isInstancedMesh&&Re.instancing===!0||V.isSkinnedMesh&&Re.skinning===!1||!V.isSkinnedMesh&&Re.skinning===!0||V.isInstancedMesh&&Re.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Re.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Re.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Re.instancingMorph===!1&&V.morphTexture!==null||Re.envMap!==Me||X.fog===!0&&Re.fog!==ie||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==oe.numPlanes||Re.numIntersection!==oe.numIntersection)||Re.vertexAlphas!==De||Re.vertexTangents!==Ue||Re.morphTargets!==Ce||Re.morphNormals!==We||Re.morphColors!==ot||Re.toneMapping!==vt||Re.morphTargetsCount!==at)&&(et=!0):(et=!0,Re.__version=X.version);let sn=Re.currentProgram;et===!0&&(sn=co(X,B,V));let Ts=!1,rn=!1,vr=!1,pt=sn.getUniforms(),dn=Re.uniforms;if(re.useProgram(sn.program)&&(Ts=!0,rn=!0,vr=!0),X.id!==b&&(b=X.id,rn=!0),Ts||S!==C){re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),pt.setValue(U,"projectionMatrix",C.projectionMatrix),pt.setValue(U,"viewMatrix",C.matrixWorldInverse);let en=pt.map.cameraPosition;en!==void 0&&en.setValue(U,xe.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&pt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,rn=!0,vr=!0)}if(V.isSkinnedMesh){pt.setOptional(U,V,"bindMatrix"),pt.setOptional(U,V,"bindMatrixInverse");let qt=V.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),pt.setValue(U,"boneTexture",qt.boneTexture,Pe))}V.isBatchedMesh&&(pt.setOptional(U,V,"batchingTexture"),pt.setValue(U,"batchingTexture",V._matricesTexture,Pe),pt.setOptional(U,V,"batchingIdTexture"),pt.setValue(U,"batchingIdTexture",V._indirectTexture,Pe),pt.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&pt.setValue(U,"batchingColorTexture",V._colorsTexture,Pe));let pn=W.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&te.update(V,W,sn),(rn||Re.receiveShadow!==V.receiveShadow)&&(Re.receiveShadow=V.receiveShadow,pt.setValue(U,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(dn.envMap.value=Me,dn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(dn.envMapIntensity.value=B.environmentIntensity),rn&&(pt.setValue(U,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&Id(dn,vr),ie&&X.fog===!0&&Q.refreshFogUniforms(dn,ie),Q.refreshMaterialUniforms(dn,X,O,N,h.state.transmissionRenderTarget[C.id]),hr.upload(U,Th(Re),dn,Pe)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(hr.upload(U,Th(Re),dn,Pe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pt.setValue(U,"center",V.center),pt.setValue(U,"modelViewMatrix",V.modelViewMatrix),pt.setValue(U,"normalMatrix",V.normalMatrix),pt.setValue(U,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let qt=X.uniformsGroups;for(let en=0,Cl=qt.length;en<Cl;en++){let qi=qt[en];Ve.update(qi,sn),Ve.bind(qi,sn)}}return sn}function Id(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Pd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,B,W){let X=_e.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),_e.get(C.texture).__webglTexture=B,_e.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let W=_e.get(C);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let Ld=U.createFramebuffer();this.setRenderTarget=function(C,B=0,W=0){E=C,w=B,T=W;let X=!0,V=null,ie=!1,pe=!1;if(C){let Me=_e.get(C);if(Me.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(Me.__webglFramebuffer===void 0)Pe.setupRenderTarget(C);else if(Me.__hasExternalTextures)Pe.rebindTextures(C,_e.get(C.texture).__webglTexture,_e.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ce=C.depthTexture;if(Me.__boundDepthTexture!==Ce){if(Ce!==null&&_e.has(Ce)&&(C.width!==Ce.image.width||C.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(C)}}let De=C.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(pe=!0);let Ue=_e.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ue[B])?V=Ue[B][W]:V=Ue[B],ie=!0):C.samples>0&&Pe.useMultisampledRTT(C)===!1?V=_e.get(C).__webglMultisampledFramebuffer:Array.isArray(Ue)?V=Ue[W]:V=Ue,R.copy(C.viewport),D.copy(C.scissor),P=C.scissorTest}else R.copy(me).multiplyScalar(O).floor(),D.copy(ge).multiplyScalar(O).floor(),P=$e;if(W!==0&&(V=Ld),re.bindFramebuffer(U.FRAMEBUFFER,V)&&X&&re.drawBuffers(C,V),re.viewport(R),re.scissor(D),re.setScissorTest(P),ie){let Me=_e.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,W)}else if(pe){let Me=B;for(let De=0;De<C.textures.length;De++){let Ue=_e.get(C.textures[De]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+De,Ue.__webglTexture,W,Me)}}else if(C!==null&&W!==0){let Me=_e.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Me.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(C,B,W,X,V,ie,pe,we=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){re.bindFramebuffer(U.FRAMEBUFFER,Me);try{let De=C.textures[we],Ue=De.format,Ce=De.type;if(!ee.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-X&&W>=0&&W<=C.height-V&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we),U.readPixels(B,W,X,V,de.convert(Ue),de.convert(Ce),ie))}finally{let De=E!==null?_e.get(E).__webglFramebuffer:null;re.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(C,B,W,X,V,ie,pe,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me)if(B>=0&&B<=C.width-X&&W>=0&&W<=C.height-V){re.bindFramebuffer(U.FRAMEBUFFER,Me);let De=C.textures[we],Ue=De.format,Ce=De.type;if(!ee.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,We),U.bufferData(U.PIXEL_PACK_BUFFER,ie.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we),U.readPixels(B,W,X,V,de.convert(Ue),de.convert(Ce),0);let ot=E!==null?_e.get(E).__webglFramebuffer:null;re.bindFramebuffer(U.FRAMEBUFFER,ot);let vt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Df(U,vt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,We),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ie),U.deleteBuffer(We),U.deleteSync(vt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,W=0){let X=Math.pow(2,-W),V=Math.floor(C.image.width*X),ie=Math.floor(C.image.height*X),pe=B!==null?B.x:0,we=B!==null?B.y:0;Pe.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,pe,we,V,ie),re.unbindTexture()};let Dd=U.createFramebuffer(),Ud=U.createFramebuffer();this.copyTextureToTexture=function(C,B,W=null,X=null,V=0,ie=null){ie===null&&(V!==0?(Ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=V,V=0):ie=0);let pe,we,Me,De,Ue,Ce,We,ot,vt,ut=C.isCompressedTexture?C.mipmaps[ie]:C.image;if(W!==null)pe=W.max.x-W.min.x,we=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,De=W.min.x,Ue=W.min.y,Ce=W.isBox3?W.min.z:0;else{let pn=Math.pow(2,-V);pe=Math.floor(ut.width*pn),we=Math.floor(ut.height*pn),C.isDataArrayTexture?Me=ut.depth:C.isData3DTexture?Me=Math.floor(ut.depth*pn):Me=1,De=0,Ue=0,Ce=0}X!==null?(We=X.x,ot=X.y,vt=X.z):(We=0,ot=0,vt=0);let at=de.convert(B.format),Re=de.convert(B.type),dt;B.isData3DTexture?(Pe.setTexture3D(B,0),dt=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Pe.setTexture2DArray(B,0),dt=U.TEXTURE_2D_ARRAY):(Pe.setTexture2D(B,0),dt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let et=U.getParameter(U.UNPACK_ROW_LENGTH),sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ts=U.getParameter(U.UNPACK_SKIP_PIXELS),rn=U.getParameter(U.UNPACK_SKIP_ROWS),vr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ut.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,De),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ce);let pt=C.isDataArrayTexture||C.isData3DTexture,dn=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let pn=_e.get(C),qt=_e.get(B),en=_e.get(pn.__renderTarget),Cl=_e.get(qt.__renderTarget);re.bindFramebuffer(U.READ_FRAMEBUFFER,en.__webglFramebuffer),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,Cl.__webglFramebuffer);for(let qi=0;qi<Me;qi++)pt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_e.get(C).__webglTexture,V,Ce+qi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_e.get(B).__webglTexture,ie,vt+qi)),U.blitFramebuffer(De,Ue,pe,we,We,ot,pe,we,U.DEPTH_BUFFER_BIT,U.NEAREST);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||_e.has(C)){let pn=_e.get(C),qt=_e.get(B);re.bindFramebuffer(U.READ_FRAMEBUFFER,Dd),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ud);for(let en=0;en<Me;en++)pt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pn.__webglTexture,V,Ce+en):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pn.__webglTexture,V),dn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.__webglTexture,ie,vt+en):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qt.__webglTexture,ie),V!==0?U.blitFramebuffer(De,Ue,pe,we,We,ot,pe,we,U.COLOR_BUFFER_BIT,U.NEAREST):dn?U.copyTexSubImage3D(dt,ie,We,ot,vt+en,De,Ue,pe,we):U.copyTexSubImage2D(dt,ie,We,ot,De,Ue,pe,we);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else dn?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(dt,ie,We,ot,vt,pe,we,Me,at,Re,ut.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(dt,ie,We,ot,vt,pe,we,Me,at,ut.data):U.texSubImage3D(dt,ie,We,ot,vt,pe,we,Me,at,Re,ut):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ie,We,ot,pe,we,at,Re,ut.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ie,We,ot,ut.width,ut.height,at,ut.data):U.texSubImage2D(U.TEXTURE_2D,ie,We,ot,pe,we,at,Re,ut);U.pixelStorei(U.UNPACK_ROW_LENGTH,et),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ts),U.pixelStorei(U.UNPACK_SKIP_ROWS,rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,vr),ie===0&&B.generateMipmaps&&U.generateMipmap(dt),re.unbindTexture()},this.initRenderTarget=function(C){_e.get(C).__webglFramebuffer===void 0&&Pe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Pe.setTextureCube(C,0):C.isData3DTexture?Pe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Pe.setTexture2DArray(C,0):Pe.setTexture2D(C,0),re.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,re.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var{sin:Ee,cos:Be,PI:Bn,pow:FS,sqrt:OS,abs:S1,max:BS,min:kS}=Math,Qe=Bn*2,nn=(n,e,t)=>n+(e-n)*t;function ah(n,e,t){return[16,8,0].reduce((i,s)=>i+(Math.round(nn(n>>s&255,e>>s&255,t))<<s),0)}function xi(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function oo(n,e,t){return[nn(n[0],e[0],t),nn(n[1],e[1],t),nn(n[2],e[2],t)]}var gi=class{p=[];rgb=[];attr=[];indices=[];grid(e,t,i){let s=this.p.length/3;for(let r=0;r<=t;r++)for(let a=0;a<=e;a++){let[o,c,l=0,u=0]=i(a/e,r/t);if(this.p.push(...o),this.rgb.push((c>>16)/255,(c>>8&255)/255,(c&255)/255),this.attr.push(l,u),a&&r){let d=s+r*(e+1)+a;this.indices.push(d-e-2,d-e-1,d,d-e-2,d,d-1)}}}oval(e,t,i,s=12,r=0,a=0){this.grid(s,Math.ceil(s*.55),(o,c)=>{let l=(c-.5)*Bn;return[[e[0]+t[0]*Be(l)*Be(o*Qe),e[1]+t[1]*Ee(l),e[2]+t[2]*Be(l)*Ee(o*Qe)],i,r,a]})}tube(e,t,i,s,r,a=r,o=7,c=0){let l=new H(...t).sub(new H(...e)).normalize(),u=new H(0,0,1);S1(l.z)>.9&&u.set(0,1,0),u.cross(l).normalize();let d=u.clone().cross(l);this.grid(o,1,(f,p)=>{let x=oo(e,t,p),v=u.clone().multiplyScalar(Be(f*Qe)).addScaledVector(d,Ee(f*Qe)).multiplyScalar(nn(i,s,p));return[[x[0]+v.x,x[1]+v.y,x[2]+v.z],p?a:r,c]})}finish(){let e=new Ot;for(let[t,i,s]of[["position",this.p,3],["tint",this.rgb,3],["detail",this.attr,2]])e.setAttribute(t,new xt(i,s));return e.setIndex(this.indices),e.computeVertexNormals(),e}};var _l=n=>n===0?2:n===1?3:n===24?4:n===33?5:0;function ud(n,e,t){for(let i of t){let s=Math.min(.94,i.size*.45),r=Math.max(.32,.47*s),a=Math.max(-.5,Math.min(.5,i.x-.5)),o=e.x+a*(e.w-2*r),c=e.z+Math.max(-.45,Math.min(.45,(i.y-.71)*2.6))*(e.d-2*r)*(e.focus===5?Math.sqrt(1-4*a*a):1);if(i.kind%3===2){n.oval([o,.88,c],[s*.45,s*.39,s*.34],i.kind===2?4421518:10784390,9,2);continue}for(let l=-2;l<=2;l++){let u=[o+l*.16*s,.86+s*(1-.15*Math.abs(l)),c+.066*Be(l)];i.kind%3===0?(n.tube([o,.86,c],u,.04,.019,i.kind===0?16734058:16226598,16764302,6,2),n.tube([o+l*.08*s,.86+s*.35,c],[u[0]+.08,u[1]-.07,c],.027,.014,16746624,16772243,5,2)):n.grid(1,6,(d,f)=>[[o+(u[0]-o)*f+Ee(f*4+l)*.05+.125*(d-.5)*Ee(f*Math.PI),.85+(u[1]-.85)*f,c+.05*l],i.kind===1?3205794:5814639,2,.058*f])}}}function fd(n){let e=new Map;return(t,i,s,r,a)=>{let o=e.get(s);if(!o){let d=document.createElement("canvas");d.width=144,d.height=114;let f=d.getContext("2d"),p=new Ls(s,0,0,1);p.size=1;let x=new us(d);x.colorSpace=Ft,x.magFilter=Ht,x.minFilter=$t,x.generateMipmaps=!1,e.set(s,x),o=x;let v=-1;n.push(g=>{let h=Math.floor(g*15);h!==v&&(v=h,p.clock=g,p.beat=g*4,p.finBeat=g*6,p.pulse=.76,f.clearRect(0,0,144,114),f.save(),Po(f,p,72,57,1.93),f.restore(),x.needsUpdate=!0)})}let c=new Je(new Gt,new hn({map:o,transparent:!0,depthWrite:!1,side:Ut}));c.onBeforeRender=(d,f,p)=>{c.quaternion.copy(p.quaternion),c.updateMatrixWorld()},c.renderOrder=2,c.layers.set(1),t.add(c);let l=As(s%48),u=ti(s%48);return n.push(d=>{let f=r*2.41+d*(u?.29:.63),p=l?(r+.5)/a*2-1:Ee(f);c.position.set(i.x+p*(i.w*.5-.51),u?1.053:.92+i.h*(.22+.54*((r+.5)/a))+.078*Ee(f*2),i.z+.27*Be(f)),c.scale.set(l?1.04:1.15*Math.tanh(6*Be(f)),.89,1)}),c}}var jt=n=>document.getElementById(n);function dd(n,e,t,i){let s=e.save,r=e.state,a=jt("panel"),o=jt("content"),c=document.querySelector("main"),{focus:l,solo:u}=t,d=yu(n,e,t,{show:g,line:m,button:y,tank:b}),f=s.wing??0,p="",x=-1,v="";function g(P,L){c.classList.remove("hide"),(p==="tank"||p==="work")&&L!=="tank"&&L!=="work"&&(u(x,-1),l(null)),p=L,a.hidden=!1,jt("title").textContent=P,o.replaceChildren(),o.scrollTop=0}function h(){(p==="tank"||p==="work")&&(u(x,-1),l(null)),p="",a.hidden=!0,o.replaceChildren()}function m(P,L=""){let k=document.createElement("div");return k.className=L,k.innerText=P,o.append(k),k}function y(P,L,k=!1){let z=document.createElement("button");return z.innerText=P,z.className=k?"gold":"",z.onclick=()=>{try{L()}catch(N){_(String(N))}},o.append(z),z}function _(P){let L=m(P,"warning");o.prepend(L),o.scrollTop=0}function M(P){n.write(P)?location.reload():_(n.error)}function w(P,L=[]){g("\u786E\u8BA4\u9986\u85CF\u526F\u672C","confirm");let k=P.save,z=k.exhibits.reduce((N,O)=>N+O.residents.length,0);m("Lv."+k.rank+"   \xB7   "+k.coins+" \u91D1\u5E01","highlight"),m(k.tanks.length+" \u53E3\u5C55\u7F38   /   "+z+" \u53EA\u5728\u5C55   /   "+(k.individuals.length-z)+" \u53EA\u6682\u517B"),m("\u5C06\u66FF\u6362\u5F53\u524D 3D \u8FDB\u5EA6\u5E76\u4FDD\u7559\u4E0A\u6B21\u5FEB\u7167\u3002\u539F\u7248\u4E0D\u53D7\u5F71\u54CD\uFF0C\u4E24\u8FB9\u8FDB\u5EA6\u72EC\u7ACB\u3002"),y("\u786E\u8BA4\u8F7D\u5165",()=>M(P),!0),y("\u53D6\u6D88",h),L.length&&m(L.join(`
`))}function T(P){if(P&&JSON.parse(P)?.format)w(Sr(P));else{let L=qh(P);w(L.record,L.notes)}}function E(){g("\u6211\u7684\u6C34\u65CF\u9986","library"),m((e.sample?"\u793A\u4F8B\u9986":"\u72EC\u7ACB\u9986\u85CF")+"   \xB7   "+s.tanks.length+" \u7F38   \xB7   "+s.individuals.length+" \u53EA","highlight"),y("\u8BFB\u53D6\u539F\u7248\u526F\u672C",()=>T(Yh()),!0),y("\u5BFC\u5165 JSON",()=>jt("file").click()),m("\u53EA\u8BFB\u5BFC\u5165\uFF0C\u786E\u8BA4\u524D\u53EF\u9884\u89C8\u3002\u4E24\u7248\u8FDB\u5EA6\u72EC\u7ACB\u3002\u82E5\u672A\u627E\u5230\u540C\u6E90\u5B58\u6863\uFF0C\u8BF7\u7528\u539F\u6D4F\u89C8\u5668\u6253\u5F00\u539F\u7248\u5730\u5740\u5E76\u5728\u672B\u5C3E\u52A0 #export-3d\u3002");let P=document.createElement("a");P.href="../index.html#export-3d",P.target="_blank",P.rel="noopener",P.innerText="\u6253\u5F00\u539F\u7248\u53EA\u8BFB\u5BFC\u51FA\u9875 \u2197",o.append(P),m("3D \u5B58\u6863","highlight"),y("\u5BFC\u51FA\u8FDB\u5EA6",()=>Zh(n.record)),y("\u6062\u590D\u5907\u4EFD",()=>w(n.backup())),y(e.sample?"\u7EE7\u7EED\u6211\u7684\u9986":"\u4F53\u9A8C\u793A\u4F8B\u9986",()=>M(n.alternate())),n.error&&(_(n.error),y("\u91CD\u8BD5\u4FDD\u5B58",()=>{n.write()?h():_(n.error)})),m("\u5C55\u5385\u4E0E\u9986\u85CF","highlight");for(let z=0;z<An(s.rank);z++){let N=z;y(mo[N].name,()=>{if(N===f)return E();n.switchWing(N)?location.reload():_(n.error)},z===f)}for(let z of e.floor.tanks)y(s.tankIds[z.index]+"  \xB7  "+s.exhibits[z.index].residents.length+" \u53EA",()=>b(z.index));let L=new Set(s.exhibits.flatMap(z=>z.uids)),k=s.individuals.filter(z=>!L.has(z.uid));m("\u6682\u517B\u7BB1   \xB7   "+k.length+" \u53EA","highlight");for(let z of k)m("#"+z.uid+"  "+En[z.kind]+"  "+z.score+" \u5206")}function b(P){if(P<0){g("\u9CB8\u9CA8\u5168\u666F\u7F38","feature"),m("\u516C\u5171\u5C55\u666F \xB7 \u4E0D\u5360\u7528\u9986\u85CF\u540D\u989D"),y("\u6F5C\u5165\u73CA\u745A\u6D45\u6E7E",()=>i(1),!0);return}x=P,g(s.tankIds[P]+"   "+mt[s.fleet.active[P].spec].name+"   Lv."+s.tanks[P].level,"tank"),l(P),u(P,-1),d.menu(P);let L=s.exhibits[P];m("\u5C45\u6C11 "+L.residents.length+" / "+mn(s.fleet.active[P],s.rank)+"     \u9020\u666F "+L.decor.length+" \u4EF6","highlight"),L.residents.length||m("\u8FD9\u53E3\u5C55\u7F38\u6682\u65F6\u6CA1\u6709\u5C45\u6C11\u3002"),L.residents.length&&m("\u70B9\u9009\u4E2A\u4F53\u72EC\u8D4F\uFF0C\u518D\u70B9\u4E00\u6B21\u6062\u590D\u7FA4\u6E38"),L.residents.forEach((k,z)=>{let N=document.createElement("button");N.className="resident",o.append(N),N.innerText=En[k]+"   #"+L.uids[z]+`
`+po(k)+"  \xB7  "+L.scores[z]+" \u5206"+(_l(k)?"":"  \xB7  \u50CF\u7D20\u9884\u89C8"),N.setAttribute("aria-pressed","false"),N.onclick=()=>{let O=N.getAttribute("aria-pressed")!=="true";o.querySelectorAll(".resident").forEach(J=>J.setAttribute("aria-pressed","false")),N.setAttribute("aria-pressed",String(O)),u(P,O?z:-1)},N.style.borderLeftColor=Oh[Mr(k)]}),e.sample&&y("\u6F5C\u5165\u73CA\u745A\u6D45\u6E7E",()=>i(P===0?2:5),!0),y("\u8FD4\u56DE\u5C55\u5385",h,!0),y("\u5168\u90E8\u5C55\u7F38",E)}function S(){g("\u4ECA\u65E5\u8425\u4E1A","report");let P=r.daily,L=e.rep;m(r.day+"   \xB7   \u5168\u9986\u95E8\u7968","highlight"),m("\u5165\u9986 "+P.sold+" \u4EBA   \xB7   \u6536\u5165 "+P.revenue+" \u91D1","sum"),m("\u57FA\u7840 "+P.base+"   +   \u4EBA\u6C14 "+P.premium+"   +   \u88C5\u4FEE "+P.decor),m("\u62CD\u7167 "+P.photos+" \u6B21    \u4F11\u606F "+P.rests+" \u6B21    \u79BB\u9986 "+P.departed+" \u4EBA"),m("\u5F53\u524D\u7968\u4EF7 "+L.price+" \u91D1 / \u4EBA","highlight"),m("\u57FA\u7840 "+L.base+"   +   \u4EBA\u6C14 "+L.premium+"   +   \u88C5\u4FEE "+L.decor.fee),m("\u4EBA\u6C14 "+L.value+" / 100   \xB7   \u6392\u961F "+r.people.filter($i).length+" \u4EBA"),m("\u5C55\u7F38\u6210\u957F "+s.fleet.upgradeXP+" XP   \xB7   \u4ED3\u5E93 "+s.fleet.stock.length+" \u53E3","highlight"),m("\u4EC5\u7ED3\u7B97\u5F53\u524D\u5C55\u5385\u5728\u7EBF\u95E8\u7968\u3002\u67E5\u770B\u62A5\u8868\u65F6\u6682\u505C\u8425\u4E1A\u3002"),y("\u8FD4\u56DE\u8425\u4E1A",h,!0)}jt("close").onclick=h,jt("library").onclick=E,jt("report").onclick=S,jt("warning").onclick=E;let R=0;o.addEventListener("touchstart",P=>{R=P.touches[0].clientX}),o.addEventListener("touchmove",P=>{if(innerWidth<innerHeight){let L=P.touches[0].clientX;o.scrollTop+=L-R,R=L}});let D=jt("file");return D.onchange=async()=>{let P=D.files?.[0];if(D.value="",!!P)try{if(P.size>8*1024*1024)throw Error("\u6587\u4EF6\u8FC7\u5927");T(await P.text())}catch(L){_(String(L))}},jt("name").textContent=(e.sample?"\u793A\u4F8B\u9986":mo[f].name)+" Lv."+s.rank,{close:h,tank:b,preview:()=>p==="work"?d.preview():null,get selected(){return p==="tank"?x:null},get open(){return!!p},get frozen(){return!!p&&p!=="tank"},update(){let P=s.coins+" \u91D1  \xB7  "+e.count+" \u4EBA\u5728\u9986";v!==P&&(v=P,jt("stats").textContent=P),jt("warning").hidden=!n.error,jt("gain").style.opacity=String(Math.min(1,r.flash*3)),jt("gain").style.transform="translateY("+(-1.5+r.flash)+"em)",r.flash>0&&(jt("gain").textContent="\u95E8\u7968 +"+r.amount)}}}function w1(){let e=new Uint8Array(262144),t=xi(427),i=Array.from({length:64},()=>[t()*.8+.1,t()*.8+.1]);for(let r=0;r<256*256;r++){let a=r%256/256,o=Math.floor(r/256)/256,c=8*a+.28*Ee(Qe*o*2+Ee(a*Qe*3))+.08*Be(o*Qe*7),l=8*o+.24*Be(a*Qe*2)+.18*Ee(Qe*(a*4+o*3)),u=99,d=99;for(let f=Math.floor(l)-1;f<=Math.floor(l)+1;f++)for(let p=Math.floor(c)-1;p<=Math.floor(c)+1;p++){let x=i[(f+16)%8*8+(p+16)%8],v=(p+x[0]-c)**2+(f+x[1]-l)**2;v<u?(d=u,u=v):v<d&&(d=v)}e[r*4]=255*Math.exp(-16*(d-u)),e[r*4+1]=128+55*Ee(Bn*6*a+Be(o*Qe*4))+53*Be(Qe*(a*4+o*2)),e[r*4+2]=128+70*Ee(Bn*8*o+Ee(a*Qe*5))+42*Ee(Qe*(o*8+a*7)),e[r*4+3]=t()*255}let s=new hs(e,256,256);return s.wrapS=s.wrapT=Zs,s.minFilter=s.magFilter=$t,s.needsUpdate=!0,s}var kn={clock:{value:0},waves:{value:w1()},aspect:{value:1.78},sun:{value:1},shadows:{value:Array.from({length:5},()=>new ht)}},T1=`
uniform float clock,aspect,sun;
uniform sampler2D waves;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 deep(vec3 p){
 float h=clamp(.46+p.y*.084,0.,1.);
 return mix(vec3(.024,.14,.29),vec3(.04,.69,.81),h*h*.7+.3*h);
}
float ripple(vec2 p){
 vec2 u=p*.148;
 vec3 a=texture2D(waves,u+vec2(.016,.018)*clock).rgb;
 vec3 b=texture2D(waves,u.yx*1.17+.075*a.gb-vec2(.012,.02)*clock).rgb;
 return a.r*.38+b.r*.52+1.15*a.r*b.r;
}
`;var fr=T1;var _t=1652054,Ms=1667970,wt=15841377,Qt=16772030,_i=8519674,Vn={value:1},zn=class extends gi{box(e,t,i,s,r,a,o,c=0){let l=[s,r,a];for(let u=0;u<3;u++)for(let d of[-1,1])this.grid(1,1,(f,p)=>{let x=[e,t,i],v=(u+1)%3,g=(u+2)%3;return x[u]+=d*l[u]/2,x[v]+=(f-.5)*l[v],x[g]+=(p-.5)*l[g],[x,o,c]})}drum(e,t,i,s,r,a,o=0,c=40){this.tube([e,t-r/2,i],[e,t+r/2,i],s,s,a,a,c,o),this.grid(c,1,(l,u)=>[[e+s*u*Be(Qe*l),t+r/2,i+s*u*Ee(Qe*l)],a,o])}},Ss=new lt({uniforms:{...kn,day:Vn},side:Ut,vertexShader:`
attribute vec3 tint;attribute vec2 detail;
varying vec3 col;
uniform float day,clock;
void main(){
vec3 p=position;p.x+=detail.y*sin(clock*1.4+p.z*3.+p.y);
vec3 N=normalize(mat3(modelMatrix)*normal);
vec3 P=(modelMatrix*vec4(p,1.)).xyz;
vec3 V=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
if(dot(N,V)<0.)N=-N;
float lit=max(dot(N,vec3(-.47,.81,.35)),0.);
vec3 skylight=mix(vec3(.48,.54,.82),vec3(.84,.90,1.),day);
col=tint*(skylight*(.74+.42*lit)+vec3(.17,.09,.02)*day*lit);
float pool=exp(-abs(P.z+2.9)*.65)+exp(-abs(abs(P.x)-6.9)*.7-abs(P.z-2.)*.36);
col+=vec3(.03,.19,.23)*pool*(1.-.62*day);
if(detail.x==1.)col=tint;
if(detail.x==2.)col=tint*(.76+.24*lit)+vec3(.01,.09,.12)*(1.+sin(P.x*6.+clock));
if(detail.x==9.)col=tint*(.83+.17*sin(P.x*4.+P.z*3.-clock*2.))+vec3(.28)*pow(max(0.,cos(P.x*3.+P.z-clock*1.6)),10.);
if(detail.x==3.)col+=vec3(.38,.32,.2)*pow(1.-abs(dot(N,V)),3.)+vec3(.17,.1,.04);
gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:"varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}"});function dr(n){return new Je(n.finish(),Ss)}var E1=new lt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.015,.045,.12,.62*pow(max(0.,1.-dot(q,q)),2.));}"}),A1=new Gt;function ws(n,e,t,i){let s=new Je(A1,E1);return s.rotation.x=-Math.PI/2,s.position.set(n,.012,e),s.scale.set(t,i,1),s.renderOrder=-2,s.layers.set(1),s}var lh=[15750469,5495242,16756277,16222381,7180799,16774105,9655477],C1=[3744570,6568497,16297810,2105656,11161649];function ch(n){let e=new zn,t=lh[n%7],i=[16761751,16767662,12481618,16758145][n%4],s=C1[n%5],r=n%2?_t:4611201,a=1643820,o=e.box.bind(e);o(0,.727,0,.44,.517,.32,t),o(0,.98,0,.24,.115,.24,i),o(0,.58,0,.46,.059,.335,n%2?Qt:_t),n%3===0&&o(0,.532,0,.52,.164,.398,t),o(0,1.267,0,.562,.523,.498,i),o(0,1.52,-.026,.62,.183,.571,s),o(0,1.307,-.197,.59,.36,.22,s);for(let u of[-1,1]){o(u*.119,1.235,.255,.059,.093,.028,a),o(u*.13,1.26,.274,.022,.026,.012,Qt),o(u*.178,1.158,.252,.088,.039,.011,16025714),o(u*.287,1.35,0,.067,.225,.45,s),o(u*.284,1.206,-.025,.076,.12,.116,i);let d=u===1?4:5,f=u===1?6:7;o(u*.124,.308,0,.175,.428,.212,r,d),o(u*.124,.094,.039,.199,.161,.309,n%2?7222336:a,d),o(u*.124,.042,.039,.204,.069,.315,Qt,d),o(u*.289,.848,0,.147,.212,.257,t,f),o(u*.286,.666,.024,.139,.203,.171,i,f),o(u*.154,.832,.172,.052,.267,.031,_t)}o(0,.765,-.207,.361,.383,.183,_t),o(0,.721,-.304,.302,.18,.037,lh[(n+2)%7]),o(0,.82,-.332,.086,.056,.025,Qt);for(let u=0;u<4;u++)o(.077*u-.172,1.444-u%2*.04,.24,.094,.152,.069,s);n%3===0?(o(0,1.601,0,.661,.162,.602,lh[(n+2)%7]),o(0,1.544,.295,.633,.064,.298,Qt),o(0,1.705,0,.113,.052,.117,Qt)):n%3===1?(o(0,1.32,-.331,.26,.28,.226,t),o(0,1.12,-.422,.28,.431,.21,s)):o(.161,1.62,0,.239,.111,.398,s),o(0,.67,.232,.29,.156,.125,a,8),o(0,.67,.31,.122,.114,.059,9627115,8);let c=Ss.clone();c.uniforms={...Ss.uniforms,motion:{value:new ht}},c.vertexShader=`uniform vec4 motion;
`+Ss.vertexShader.replace("vec3 N=",`
 float swing=motion.x,raise=motion.y;
 if(detail.x>=4.&&detail.x<8.){
 bool arm=detail.x>=6.;
 float s=mod(detail.x,2.)>.5?-1.:1.;
 float a=arm?mix(s*swing*.71,-1.91,max(0.,raise)):-s*swing;
 float pivot=arm?.93:.51;
 p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.yz-vec2(pivot,0.))+vec2(pivot,0.);
 if(arm){p.x*=1.-max(0.,raise)*.38;if(s>0.&&raise<0.)p.z-=raise*.39;}
 else {
 p.y+=.08*abs(swing);
 p.z+=motion.w*min(.31,(.52-position.y)*1.33);
 p.y+=motion.w*.15*(1.-smoothstep(.08,.46,position.y));
 }
 }
 if(detail.x==8.)p.yz+=max(0.,raise)*vec2(.446,.177);
 if(p.y>.99&&detail.x<4.)p.y+=motion.z*p.z;
 vec3 N=`);let l=new Je(e.finish(),c);return l.scale.setScalar(n%5===2?.69:.9+.048*(n%4)),l}var vl=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function R1(n,e){let t=ch(n),i=ws(0,0,1.35,.99),s=new Je(new Kr(.16),new hn({color:16776424}));return t.add(s),s.position.set(0,1.16,.51),e.add(t,i),{body:t,foot:i,flash:s}}function pd(n,e){let t=new Map;return{update(i){let s=new Set(e.state.people.map(r=>r.id));for(let[r,{body:a,foot:o,flash:c}]of t)s.has(r)||(n.remove(a,o),a.geometry.dispose(),a.material.dispose(),c.geometry.dispose(),c.material.dispose(),t.delete(r));for(let r of e.state.people){t.has(r.id)||t.set(r.id,R1(r.id,n));let{body:a,foot:o,flash:c}=t.get(r.id),l=r.age,u=r.phase==="rest"?vl((l-.17)*1.7)*vl((4.2-l)*1.7):0,d=r.phase==="photo"?vl(l*2.6)*vl((1.5-l)*2.4):0,f=r.phase==="pay"?Math.sin(Math.min(Bn,l*3.35)):0,p=r.target?.seat,x=r.distance*8.6/a.scale.x,v=nn(r.x+r.sideX,p?.x??r.x,u),g=nn(r.z+r.sideZ,p?.z??r.z,u),h=.043*r.pace*Ee(x)**2+.009*Ee(i*3+r.id);a.position.set(v,.018+h+u*(.56-.51*a.scale.x),g),o.position.set(v,.014,g),a.rotation.y=r.angle,a.rotation.z=.031*r.pace*Be(x),a.material.uniforms.motion.value.set(.63*r.pace*Ee(x),d-f,.046*Ee(i*2+r.id)+.26*(r.look??0),u),c.visible=d>.9&&Math.abs(l-.68)<.094,c.scale.setScalar(Math.max(0,1-Math.abs(l-.68)*10))}}}}function md(n,e,t){let s=t+1.43;n.add(ws(-3.02,s,3.5,2.42)),e.box(-3.02,.39,s,1.77,.8,1.46,Ms);for(let u of[.12,.73])e.box(-3.02,u,s,1.87,.083,1.54,wt,3);e.box(-3.02,.84,s,1.98,.14,1.57,Qt);for(let u of[-1,1])e.box(-3.02-.8,1.52,s+.63*u,.096,1.66,.096,wt,3),e.box(-3.02+.74,1.52,s+.63*u,.081,1.66,.081,_t);for(let u=-4;u<=4;u++){let d=u%2?Qt:15948102;e.box(-3.02+u*.24,2.25,s,.243,.157,1.94,d),e.box(-3.02+u*.24,2.12,s+.91,.243,.21,.118,d)}let r=ch(5);r.position.set(-3.02,.35,s),r.rotation.y=1.21,n.add(r),e.box(-3.02,.42,s+.78,1.19,.36,.04,_t);let a=document.createElement("canvas");a.width=192,a.height=54;let o=a.getContext("2d");o.font="bold 46px Microsoft YaHei,sans-serif",o.textAlign="center",o.fillStyle="#ffe596",o.fillText("\u552E \u7968 \u5904",96,44);let c=new us(a);c.colorSpace=Ft;let l=new Je(new Gt(1.16,.33),new hn({map:c,transparent:!0}));l.position.set(-3.02,.435,s+.81),n.add(l);for(let u=0;u<4;u++){let d=-1.46+.94*u;e.drum(d,.024,s,.246,.024,_t,0,8),e.drum(d,.041,s,.201,.011,wt,3,8)}for(let u=0;u<2;u++){let d=u?3.58:2.16;for(let f of[-1,1])e.box(d+f*.12,.036,t+2.32,.2,.044,.15,u?16750953:_i,1);e.box(d,.036,t+2.32+(u?.15:-.15),.16,.044,.167,u?16750953:_i,1)}}function gd(n,e,t,i){let{extra:s,front:r,items:a}=t,o=xi(331),c=new zn;c.box(0,-.39,0,23.1,.76,16.1,_t),c.box(0,-.17,0,23.18,.09,16.18,wt,3);let l=dr(c);l.scale.z=1+s/16,l.position.z=s/2,l.layers.set(1),n.add(l);function u(x,v,g){n.add(ws(x,v,g*3.8,g*3.6)),e.drum(x,.36,v,g,.72,Qt,0,10),e.drum(x,.69,v,g+.045,.13,wt,3,10),e.drum(x,.77,v,g*.85,.05,_t,0,10),e.drum(x,.15,v,g+.02,.16,Ms,0,10);for(let h=0;h<24;h++){let m=h*2.4,y=g*(.69+o()*1.31),_=g*(1.1+o()*1.84);e.grid(2,10,(M,w)=>{let T=(M-.5)*g*.73*Ee(w*3.14);return[[x+y*w*Be(m)-T*Ee(m),.78+_*Ee(w*2.09)+.06*(M===.5?1:0),v+y*w*Ee(m)+T*Be(m)],M===0?681819:h%2?3520377:9689455,0,.041*w]})}}function d(x,v,g){e.drum(x,.12,v,.3,.24,_t,0,8),e.drum(x,g/2,v,.082,g,wt,3,8);for(let y of[-1,1])e.drum(x,g+.29*y,v,.26,.095,_t,0,8);e.drum(x,g,v,.215,.53,16768915,1,8),e.oval([x,g+.38,v],[.13,.14,.13],wt,8,3);for(let y=0;y<4;y++)e.box(x+.16*Be(y*1.57+.78),g,v+.16*Ee(y*1.57+.78),.033,.54,.033,wt,3);let h=new lt({transparent:!0,depthWrite:!1,blending:ki,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(p*3.6,0.,0.));}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(1.,.52,.14,.48*exp(-dot(p,p)*21.));}"}),m=new Je(new Gt,h);m.position.set(x,g,v),m.renderOrder=6,n.add(m)}for(let x of[-1,1]){for(let v=-3;v<4+Math.floor(s/2.3);v++){let g=v*2.3;e.box(11.26*x,.3,g,.32,.6,2.3,Ms),e.box(11.26*x,.62,g,.42,.08,2.3,wt,3),e.box(11.26*x,.51,g,.45,.044,1.7,_i,1)}for(let v of[-6.7,-3.22]){e.box(8.07*x,3.17,v,.87,6.34,.84,_t);for(let g of[-1,1])e.box(8.07*x,3.17,v+.43*g,.46,5.78,.04,Ms),e.box(8.07*x,3.17,v+.47*g,.11,5.63,.05,16768913,1),e.box(8.07*x+.43*g,3.17,v,.06,5.9,.42,wt,3);for(let g of[.22,.57,5.98,6.25])e.box(8.07*x,g,v,1.09,.15,1.1,wt,3);e.drum(8.07*x,6.42,v,.49,.18,_t,0,8),e.oval([8.07*x,6.55,v],[.28,.29,.28],Qt,10,1)}u(9.55*x,-3.7,.73),u(8.76*x,-2.96,.51),u(x*9.82,r+1.45,.77),d(4.99*x,r+1.5,2.24),u(8.48*x,r+1.37,.48)}for(let x of t.seats){let{x:v,z:g}=x.seat,h=x.angle===0?-1:1;n.add(ws(v,g,3,1.2));for(let m=0;m<4;m++)e.box(v,.53,g+(m-1.5)*.15,2.11,.1,.136,m%2?14251586:16759661);for(let m=0;m<3;m++)e.box(v,.73+m*.16,g+.29*h,2.11,.134,.085,15178068);for(let m of[-1,1])e.box(v+m*.92,.53,g+.26*h,.1,1.06,.106,_t),e.box(v+m*.92,.25,g-.23*h,.11,.5,.12,_t),e.box(v+m*.92,.64,g,.1,.1,.61,wt,3)}for(let x of a){let v=qn(x.col),g=Tn(x.row);x.kind<3&&u(v,g,.295),x.kind>=6&&d(v,g,1.86)}md(n,e,r);let f=new zn;f.box(0,3.02,-7.64,22.75,6.04,.34,_t);for(let x=-11;x<=11;x++)f.box(x,3.1,-7.46,.87,6.12,.1,Ms),f.box(x,6.34,-7.63,.86,.36,.5,2516102),f.box(x,6.32,-7.35,.43,.09,.09,_i,1);f.box(0,6.57,-7.63,23,.12,.57,wt,3);let p=dr(f);return n.add(dr(e),p),p}var xd=1056062,I1=13533749,P1=[16760945,8510463,5504973,16768378,11993087];function _d(n,e){let{x:t,z:i,w:s,d:r,h:a,asset:o}=e,c=o.level,l=o.spec==="cylinder",u=a+.72,d=[8733735,3365241,479836,1515341,5330863][c-1],f=[15111756,12245227,15520664,wt,16771503][c-1],p=l?[15838463,6617087,16766340][o.light]:P1[c-1];function x(m,y,_,M,w=0){l?n.drum(t,m,i,s/2+_,y,M,w,56):n.box(t,m,i,s+_*2,y,r+_*2,M,w)}function v(m,y,_,M,w=0){if(l){let T=s/2+_;n.tube([t,m-y/2,i],[t,m+y/2,i],T,T,M,M,56,w),n.grid(56,1,(E,b)=>[[t+(T-.094*b)*Be(E*Qe),m+y/2,i+(T-.094*b)*Ee(E*Qe)],M,w])}else for(let T of[-1,1])n.box(t,m,i+T*(r/2+_-.047),s+_*2,y,.094,M,w),n.box(t+T*(s/2+_-.047),m,i,.094,y,r+2*_-.18,M,w)}function g(m,y,_,M,w){n.tube([m,y-M,_],[m,y,_],.001,M*.71,w,p,5,3),n.tube([m,y,_],[m,y+M,_],M*.71,.001,p,16777215,5,3)}if(x(.065,.13,.108,c===1?4597303:xd),x(.16,.071,.08,f,3),x(.386,.39,c===4?-.094:.018,d),x(.61,.1,.082,c===1?5383729:xd),x(.688,.061,.111,f,3),x(.76,.083,.025,c===1?11821880:p,c===1?0:9),x(.823,.063,-.018,[10055766,3635097,4241820,3559570,6847181][c-1],2),v(u,.12,.067,d),c===1){for(let m=0;m<3;m++)v(.266+m*.123,.1,.036,[11559217,10045476,13398845][m]);v(u+.087,.062,.085,f)}else v(u-.074,.042,.055,p,9),v(u+.08,.05,.095,f,3),x(.227,.048,.061,p,9);let h=l?16:Math.ceil(s/.64);for(let m=0;m<h;m++)for(let y of l?[1]:[-1,1]){let _=m*Qe/h,M=l?Ee(_):0,w=l?Be(_):y,T=t+(l?M*(s/2+.04):s*((m+.5)/h-.5)),E=i+w*(r/2+.04);if(c===1){n.box(T,.385,E,.045,.36,.045,6502435);for(let b of[.265,.51])n.oval([T,b,E],[.036,.034,.036],f,6,3);l||n.box(T+.075,.36,E,.16,.015,.02,8206884)}else if(c===2)n.oval([T,.415,E],[.055,.054,.055],f,8,3);else if(c===3)for(let b=-1;b<=1;b++)n.oval([T+.083*b,.398-Math.abs(b)*.04,E],[.045,b?.065:.106,.045],b?4831628:p,7,3);else g(T,.405,E,.122,c===4?I1:7762175),c===5&&(g(T,u+.16,E,m%2?.11:.19,8881661),l||n.box(T,.273,E,.24,.024,.033,p,9))}c>=3&&(v(u+.155,.057,.055,c===3?2266753:d),v(.556,.031,.086,f,3),c===3&&v(.877,.055,-.004,8454114,9)),c>=4&&(v(u+.213,.063,.084,f,3),v(u+.3,.037,.038,p,9),v(.316,.041,.053,f,3),c===5&&v(.495,.034,.063,16756735,9));for(let m=0;m<4;m++){let y=m%2?1:-1,_=m<2?1:-1,M=l?.707:1,w=t+y*(s/2-.018)*M,T=i+_*(r/2-.018)*M;c<=3&&n.box(w,.72+a/2,T,c===1?.104:.061,a,c===1?.104:.061,c===1?6698024:f,3);for(let E of[0,1]){let b=E?u-.086:.91;n.box(w,b,T,.154,.207,.154,f,3),c>=3&&n.box(w,b,T,.168,.069,.168,p,9),c>=4&&(n.box(w,b,T,.22,.083,.22,f,3),g(w,b+(E?-.19:.19),T,c===5?.235:.147,d))}c===5&&g(w,u+.34,T,.235,12028415)}for(let m=0;m<s*5;m++){let y=(m+.5)/Math.ceil(s*5)-.5,_=t+y*(s-.36),M=i-r*.32*(l?Math.sqrt(1-4*y*y):1);if(n.oval([_,.85,M],[.153,.038+.032*(1+Ee(m*4)),.139],m%2?11465420:7321e3,6,2),c>=3)for(let w=0;w<3;w++){let T=.15+.25*(1+Ee(m*4+w))*(.5+Math.abs(y));n.grid(1,5,(E,b)=>[[_+(w-1)*.086*b+(E-.5)*.072*Ee(b*3.14),.85+b*T,M+.05*w],b>.6?p:1551504,2,.04*b])}}}var vi=1054769,L1=16774858;function hh(n,e,t,i=0){n.grid((e.length-1)*3,30,(s,r)=>{let a=s*(e.length-1),o=Math.min(e.length-2,Math.floor(a)),c=e[o],l=e[o+1],u=a-o;return[[nn(c[0],l[0],u),nn(c[1],l[1],u)+nn(c[2],l[2],u)*Ee(r*Qe),nn(c[3],l[3],u)*Be(r*Qe)],i,t]})}function wn(n,e,t,i,s,r,a=0,o=0){n.grid((i.length-1)*6,9,(c,l)=>{let u=oo(e,t,c),d=c*(i.length-1),f=Math.min(i.length-2,Math.floor(d)),p=oo(i[f],i[f+1],d-f),x=oo(u,p,l);return x[2]+=.012*Ee(l*Bn)*Be(c*Qe*6),[x,l>.91?r:ah(s,r,.12+.18*Be(c*Qe*9)*l+.17*l),o,a*l]})}function uh(n,e,t,i,s,r){for(let a of[-1,1]){for(let[o,c]of[1,.88,.63].entries())n.oval([e,t,a*(i+o*s*.13)],[s*c,s*c,s*.48],[vi,r,331809][o],14,6);n.oval([e+s*.21,t+s*.28,a*(i+s*.75)],[s*.22,s*.22,s*.09],16777215,8,6)}}function vd(n){let e=new gi,t=n===2,i=t?16742422:2644205;hh(e,[[.81,-.063,.022,.026],[.731,.015,.146,.094],[.57,.057,.255,.161],[.36,.041,.351,.217],[.04,.012,.407,.233],[-.24,.013,.389,.205],[-.45,.007,.287,.137],[-.68,0,.116,.065],[-.79,0,.091,.032]],n),wn(e,[-.68,.08,0],[-.68,-.08,0],t?[[-.98,.256,0],[-1.12,.214,0],[-1.166,.08,0],[-1.166,-.12,0],[-1.08,-.24,0],[-.96,-.245,0]]:[[-1.19,.317,0],[-1.056,.13,0],[-1.017,0,0],[-1.066,-.14,0],[-1.205,-.31,0]],t?i:16768035,vi),wn(e,[.46,.21,0],[-.65,.07,0],[[.34,.398,0],[.2,.505,0],[-.09,.53,0],[-.24,t?.4:.51,0],[-.4,.456,0],[-.53,.37,0],[-.66,.11,0]],i,vi),wn(e,[-.03,-.28,0],[-.65,-.075,0],[[-.16,-.39,0],[-.4,-.412,0],[-.548,-.36,0],[-.63,-.08,0]],i,vi);for(let s of[-1,1])wn(e,[.25,.007,s*.216],[.19,-.14,s*.203],[[.048,-.011,s*.395],[-.112,-.09,s*.456],[-.153,-.197,s*.45],[-.074,-.277,s*.408],[.07,-.247,s*.326]],t?16750867:16768582,vi,1),wn(e,[.29,-.245,s*.094],[.13,-.25,s*.105],[[.178,-.421,s*.173],[.043,-.473,s*.185],[-.012,-.318,s*.112]],i,vi,.42),e.tube([.819,-.062,0],[.744,-.096,s*.079],.012,.008,vi),e.tube([.744,-.096,s*.079],[.678,-.085,s*.129],.009,.005,vi),e.oval([.783,-.088,0],[.033,.022,.063],t?16356422:2386900,12);return uh(e,.538,.099,.166,.103,t?16758571:13692415),e.finish()}function D1(){let n=new gi;hh(n,[[.846,-.044,.042,.196],[.826,-.012,.088,.242],[.738,-.005,.142,.302],[.54,0,.183,.303],[.282,.01,.195,.256],[.04,.014,.18,.211],[-.255,.018,.147,.154],[-.57,.015,.091,.085],[-.841,.012,.046,.037],[-.936,0,.027,.019]],1),n.oval([.843,-.047,0],[.015,.023,.199],465201,28),n.oval([.84,-.073,0],[.016,.009,.182],13754847,20);for(let e of[-1,1])wn(n,[.29,-.038,e*.18],[-.056,-.109,e*.101],[[.175,-.153,e*.402],[-.12,-.296,e*.642],[-.197,-.319,e*.66],[-.119,-.182,e*.421],[-.14,-.097,e*.122]],2642289,12313304,.22,8),wn(n,[-.4,-.046,e*.088],[-.56,-.037,e*.065],[[-.61,-.127,e*.203],[-.646,-.103,e*.162],[-.579,-.054,e*.091]],2642289,9746115);return uh(n,.736,.001,.299,.021,11917258),wn(n,[.12,.149,0],[-.28,.104,0],[[-.045,.285,0],[-.206,.388,0],[-.254,.387,0],[-.193,.24,0],[-.309,.115,0]],2376802,8636116,0,8),wn(n,[-.489,.078,0],[-.69,.048,0],[[-.661,.173,0],[-.658,.096,0],[-.721,.05,0]],2376802,7050141),wn(n,[-.85,.041,0],[-.849,-.034,0],[[-1.164,.462,0],[-1.177,.38,0],[-1.048,.08,0],[-1.033,-.009,0],[-1.155,-.286,0],[-1.147,-.326,0]],2442084,10207959,0,8),n.finish()}function U1(){let n=new gi;for(let e of[-1,1])n.grid(26,30,(t,i)=>{let s=i*1.37,r=.51-.21*i-.51*i*i,a=-.606+.38*i+.013*i*i;return[[nn(r,a,t),.092*Ee(t*Bn)*(1-i)+.032*i,s*e],0,4]}),n.oval([.49,.01,e*.235],[.109,.066,.085],2380153),wn(n,[.39,0,e*.26],[.46,-.054,e*.113],[[.68,.04,e*.28],[.779,.021,e*.302],[.692,-.042,e*.161]],12379881,2177890);uh(n,.525,.036,.305,.028,L1),hh(n,[[.534,-.01,.025,.17],[.423,-.004,.08,.268],[.09,.001,.135,.356],[-.32,.012,.105,.261],[-.59,0,.029,.057]],4),n.oval([.529,-.021,0],[.018,.025,.148],vi);for(let e=0;e<16;e++)n.tube([-.57-.065*e,0,0],[-.635-.065*e,0,0],.02-e*.001,.019-e*.001,1586513);return wn(n,[-.283,.073,0],[-.51,.04,0],[[-.47,.22,0],[-.447,.079,0],[-.53,.032,0]],2310756,9887207),n.finish()}function N1(){let n=new gi;n.grid(64,18,(e,t)=>{let i=e*Qe,s=t*Bn*.56,r=.664*Ee(s)*(1+.024*Be(i*16));return[[r*Be(i),.24+.63*Be(s)+.03*Ee(i*16)*t,r*Ee(i)],0,5]});for(let e=0;e<19;e++){let t=e*2.4,i=e<5?.16:.54,s=e<5?1.12:.97+.55*(Ee(e*3.8)*.5+.5);n.grid(5,25,(r,a)=>{let o=t+.25*Ee(a*8+e),c=(e<5?.064+.023*Be(a*43+e):.018)*(1.05-a*.88);return[[i*Be(o)+c*Be(r*Qe)+.072*Ee(a*11+e),.21-a*s,i*Ee(o)+c*Ee(r*Qe)],ah(e<5?16756187:10877695,9657321,a),0,a]})}return n.finish()}var yl=[null,D1(),vd(2),vd(3),U1(),N1()];function yd(n=0,e=!1){return new lt({uniforms:{...kn,kind:{value:n},visibility:{value:1},beat:{value:0},turn:{value:0},tankDepth:{value:0},tankCenter:{value:0}},side:Ut,transparent:e,depthWrite:!e,vertexShader:`
 uniform float kind,clock,beat,turn,tankDepth,tankCenter;
 attribute vec3 tint;attribute vec2 detail;
 varying vec3 P,N,L,C; varying vec2 A;
 void main(){
 vec3 p=position;float x=p.x;float z=p.z;
 float flex=detail.y;
 if(kind==0.){
 if(flex==.72){p.x+=cos(clock*.31)*1.9;p.y+=sin(clock*.43+p.z*.31)*.51;}
 p.x+=flex*(.62*sin(clock*1.22+p.z*.84+p.y*1.5)+.38*sin(.74*clock+p.x));
 p.z+=flex*.26*cos(p.y+clock);
 }else if(kind==4.){
 float w=abs(z);
 p.y+=pow(w,1.72)*.53*sin(beat-w*2.16+x*.87);
 p.z*=1.-.105*w*pow(cos(beat-w*2.16+x*.87),2.);
 p.y+=.07*x*sin(beat*1.7+x*4.);
 p.z+=.12*min(0.,x)*sin(x*3.+beat);
 }else if(kind==5.){
 float a=.5+.5*sin(beat+min(0.,p.y)*2.);
 p.xz*=1.+(.5-a)*.32*(1.-smoothstep(.36,.9,p.y));
 p.y+=.16*a*max(0.,p.y);
 p.x+=flex*.145*sin(clock*2.+p.y*4.+z*3.)+flex*.11;
 p.z+=flex*.093*cos(clock*1.75+p.y*4.+x*3.);
 }else{
 float tail=max(.0,.43-x),phase=beat+3.6*x;
 float amp=kind==1.?.124:.157;
 float yaw=(turn*.77+amp*1.58*sin(phase))*tail;
 p.x+=tail*(1.-cos(yaw));
 p.z+=tail*tail*(amp*sin(phase)+turn*.34);
 p.z+=sign(z)*flex*.115*sin(beat*1.68+x*2.);p.x+=flex*.086*cos(beat*1.68+x*2.);
 p.y+=flex*.08*cos(beat*1.62+x*2.);
 p.y-=smoothstep(.61,.84,x)*(1.-smoothstep(-.09,-.015,p.y))*.012*(1.+sin(beat*.71));p.y+=.009*sin(beat*1.5+x*3.)*tail;
 }

 // Curve the trailing spine along the end glass during tight U turns.
 if(tankDepth>0. && kind==1.){
 float lateral=abs(normalize(modelMatrix[0].xyz).z);
 float bend=smoothstep(.47,1.,lateral)*max(0.,-p.x-.26);
 p.x+=.61*bend*bend;
 p.z-=.72*bend*bend;
 }
 P=(modelMatrix*vec4(p,1.)).xyz;
 if(tankDepth>0.){
 float dz=P.z-modelMatrix[3].z;
 float limit=tankDepth-abs(modelMatrix[3].z-tankCenter);
 if(kind==1. && abs(dz)>limit*.8)P.z=modelMatrix[3].z+sign(dz)*limit*(.8+.19*tanh((abs(dz)/limit-.8)*5.));
 }
 N=mat3(modelMatrix)*normal;
 L=position;C=tint;A=detail;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,fragmentShader:fr+`
 uniform float tankDepth;uniform vec4 shadows[5];uniform float kind,visibility;
 varying vec3 P,N,L,C;varying vec2 A;
 float lineAt(float d,float sz){return 1.-smoothstep(sz-.006,sz+.006,abs(d));}
 void main(){
 vec3 V=normalize(cameraPosition-P);
 vec3 n=normalize(N);if(dot(n,V)<0.)n=-n;
 float fres=pow(1.-abs(dot(n,V)),3.);
 vec3 c=C;float tag=A.x;
 vec3 l=floor(L*96.)/96.;
 float x=l.x,y=l.y;
 float alpha=1.;
 if(tag>.5&&tag<1.5){
 float belly=1.-smoothstep(-.11,-.072,y+.026*sin(3.*x));
 c=mix(mix(vec3(.07,.19,.31),vec3(.185,.43,.53),.58+1.7*y),vec3(.77,.88,.84),belly);
 vec2 uv=vec2(x,y+abs(l.z)*.23)*vec2(15.,22.);
 vec2 cell=floor(uv);vec2 frac=fract(uv)-.5;
 float spot=1.-smoothstep(.115,.216,length(frac+.41*vec2(hash(cell)-.5,hash(cell+1.)-.5)));
 spot*=.64+.44*hash(cell+2.);float bars=lineAt(fract(x*6.+.07*sin(y*17.)+.5)-.5,.06);
 float ridge=lineAt(fract(y*17.+sin(x*3.)*.26)-.5,.09);
 c+=vec3(.67,.68,.55)*(1.-belly)*max(.0,.19*ridge+.19*bars+spot*.93);
 if(x>.223&&x<.48&&y<.027&&y>-.109&&abs(l.z)>.14)c*=1.-.62*lineAt(fract((x-y*.1+y*y*3.)*20.)-.5,.13);
 if(abs(y+.025)<.01&&x<.23&&x>-.79)c*=1.22;
 }
 if(tag>7.5&&tag<8.5){
 vec2 uv=vec2(x*19.,(y+l.z*.59)*20.);
 float dotS=length(fract(uv)-.5+.33*(hash(floor(uv))-.5));
 c+=.32*(1.-smoothstep(.12,.2,dotS));
 }
 if(tag>1.5&&tag<2.5){
 float band=min(min(abs(x-.34-y*.28)-.078,abs(x+.155+cos(y*7.)*.085)-.084),abs(x+.66-y*.14)-.06);
 c=band<0.?vec3(.99,.966,.845):band<.043?vec3(.09,.052,.108):mix(vec3(.96,.22,.028),vec3(1.,.68,.09),.5+y);
 }
 if(tag>2.5&&tag<3.5){
 c=mix(vec3(.14,.18,.82),vec3(.05,.65,1.),.56-y*.73);
 float sweep=abs(y-.21+.13*x*x+.09*x)-.086;
 if((sweep<0.&&x<.52)||(x<.19&&length(vec2((x+.29)*.6,y+.008))<.31&&length(vec2((x+.245)*.78,y-.012))>.131)||x<-.61)c=vec3(.033,.063,.17);
 if(x<-.55-abs(y)*.95)c=vec3(1.,.85,.09);
 }
 if(tag>3.5&&tag<4.5){
 float s=abs(l.z);
 c=mix(vec3(.055,.119,.23),vec3(.165,.31,.43),abs(y)*4.);
 if(y<-.026)c=vec3(.66,.85,.89);
 else if(abs(s-.27-x*.52)<.075&&x>-.15)c=vec3(.75,.92,.96);
 if(s>.34)c+=vec3(.12,.21,.26)*smoothstep(.35,1.37,s)+.12*step(.94,hash(floor(l.xz*21.)));
 if(s>1.24)c+=vec3(.28,.56,.61)*smoothstep(1.24,1.38,s);
 }
 if(tag>4.5&&tag<5.5){
 float angle=atan(L.z,L.x);
 float vein=pow(abs(cos(angle*8.+.37*sin(y*8.))),16.);
 float edge=1.-smoothstep(.0,.07,abs(L.y-.12-.026*sin(angle*16.)));
 c=mix(vec3(.46,.29,.89),vec3(.99,.59,.91),smoothstep(.12,.76,L.y));
 c+=vec3(.48,.81,.99)*(vein*.67+fres*.72+edge*.84);
 alpha=min(1.,.49+fres*.55+vein*.33+edge*.34);
 }
 if(tag>1.5&&tag<3.5){
 vec2 scales=l.xy*vec2(19.,25.);
 scales.x+=.5*mod(floor(scales.y),2.);
 float ring=lineAt(length(fract(scales)-vec2(.69,.52))-.42,.076);
 c+=vec3(.085,.105,.127)*ring*smoothstep(-.28,.34,y);
 float arc=abs(length(vec2(x-.546,(y-.04)*.93))-.264);
 if(x>.24&&x<.45&&y<.081)c*=.99-.26*lineAt(arc,.009);
 if(x<-.48&&tag<2.5)c+=vec3(.02,.065,.025);
 }
 float ca=ripple(P.xz+P.y*vec2(.4,.84));
 float diff=max(0.,dot(n,normalize(vec3(-.37,.88,.31))));
 float ramp=floor(diff*6.)/6.;
 float level=clamp((P.y+5.)*.105,0.,1.);
 vec3 col=c*(vec3(.63,.69,.85)+vec3(.53,.47,.33)*ramp);
 col+=vec3(.53,.95,.87)*(ca*.47*diff+fres*(kind>0.?.26:.09))*sun;
 col+=vec3(.48,.72,.81)*pow(max(0.,dot(reflect(-V,n),normalize(vec3(-.28,.91,.31)))),34.)*.55;
 if(tag>5.5&&tag<6.5)col=c;
 if(kind==5.)col=mix(col,c+.06,.76);
 if(tag>6.5&&tag<7.5){
 float sand=texture2D(waves,P.xz*.07).g;
 float stripe=sin(P.z*13.+sin(P.x*2.9+P.z*2.)*1.2);
 col=(vec3(.62,.84,.82)+vec3(.22,.09,.01)*sand)*(.92+.068*stripe+.065*hash(floor(P.xz*24.)))+ca*.38;
 for(int i=0;i<5;i++){
 vec4 sh=shadows[i];vec2 delta=P.xz-sh.xy;
 mat2 rot=mat2(cos(sh.w),sin(sh.w),-sin(sh.w),cos(sh.w));
 vec2 q=rot*delta/vec2(sh.z+.38,sh.z*.32+.32);
 col*=1.-.34*exp(-dot(q,q)*1.67);
 }
 col*=.54+.45*smoothstep(0.,4.,6.-abs(P.x+1.4*sin(P.z*.6)));
 }
 if(kind==0.&&tag<6.)col*=mix(vec3(.68,.84,.95),vec3(1.07,1.05,1.04),.41+level);
 float fog=1.-exp(-max(0.,-P.z+.48)*.113);
 if(kind==0.)fog=max(fog,.93*(1.-smoothstep(-16.,-6.,P.z)));if(tankDepth==0.)col=mix(col,deep(P),fog);
 if(kind>0.&&kind!=5.)col*=.82+.18*smoothstep(.0,.32,abs(dot(n,V)));
 col*=mix(vec3(.37,.51,.85),vec3(1.),sun);
 if(kind==5.)col+=vec3(.24,.32,.31)*(1.-sun);
 gl_FragColor=vec4(col,alpha*visibility);
 }`})}function bd(n,e){let t=n.focus===5,i=new Je(t?new fs(.5,.5,1,56):new Mn,new lt({uniforms:{...kn,day:Vn,kind:{value:n.focus},tier:{value:n.asset?.level??3},lamp:{value:n.asset?.light??0}},side:e?On:Bt,transparent:e,depthWrite:!e,vertexShader:"varying vec3 P,L,N;void main(){L=position;N=normal;P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:fr+`
 varying vec3 P,L,N;uniform float day,kind,lamp,tier;
 void main(){
 vec3 V=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
 float fres=pow(1.-abs(dot(V,normalize(N))),3.);
 float h=L.y+.5;vec2 q=P.xz+vec2(.31,.15)*h;
 float u=q.x+q.y*.72;
 float ca=ripple(q+vec2(0.,2.5*h));
 float rays=texture2D(waves,vec2(u*.047+clock*.006,.43+clock*.003)).g;
 vec3 deepC=kind==5.?vec3(.12,.035,.37):vec3(.008,.085,.26);
 vec3 surf=kind==5.?vec3(.64,.41,1.):kind==2.?vec3(.09,1.,.77):vec3(.03,.92,1.);
 if(kind==5.&&lamp>0.)surf=lamp==1.?vec3(.21,.88,1.):vec3(1.,.58,.15);
 if(kind!=5.&&kind!=1.){
 if(tier==1.)surf=vec3(.16,.72,.79);
 if(tier==2.)surf=vec3(.11,.84,1.);
 if(tier==4.){surf=vec3(.23,.68,1.);deepC=vec3(.06,.04,.26);}
 if(tier==5.){surf=mix(vec3(.17,1.,1.),vec3(.91,.56,1.),.5+.45*sin(u*1.42+clock*.67));deepC=vec3(.14,.07,.38);}
 }
 vec3 water=mix(deepC,surf,h*h*.92)+surf*(.09*ca+.68*rays*rays*h);
 #ifdef BACK_WALL
 gl_FragColor=vec4(water,1.);
 #else
 float wrap=kind==5.?atan(L.z,L.x)*1.91:L.x*5.;
 float seam=kind==1.?1.-smoothstep(.001,.008,abs(fract(wrap)-.5)):0.;
 float stripe=fract((P.x+P.z*.84)*.29-h*.53+V.x*.72);
 float sheen=smoothstep(.62,.66,stripe)*(1.-smoothstep(.75,.78,stripe))+.72*step(.804,stripe)*step(stripe,.824);
 float edge=kind==5.?0.:smoothstep(.486,.5,min(abs(L.x),abs(L.z)));
 float flare=pow(max(0.,dot(normalize(N),normalize(vec3(-.58,0.,.81)))),64.);
 float line=smoothstep(.973,.985,h+.009*sin(clock*1.7+u*4.));
 if(tier>=4.)sheen+=.39*smoothstep(.95,1.,stripe)+.43*ca;
 float glint=fres*.62+edge*.42+line*.49+seam*.21+flare*.29+sheen*(.053+.11*day);
 if(abs(N.y)>.95){
 gl_FragColor=vec4(surf*.71+ca*.51+sheen*.11,.32+ca*.38);
 }else{
 gl_FragColor=vec4(mix(surf,vec3(.85,1.,1.),min(1.,glint*2.6))+.29*ca,.092+.23*rays*rays*h+glint);}
 #endif
 }`,defines:e?{}:{BACK_WALL:1}}));return i.position.set(n.x,.72+n.h/2,n.z),i.scale.set(n.w,n.h,n.d),i.renderOrder=4,i.userData.focus=n.focus,i}function F1(n,e){let{x:t,z:i,w:s,d:r,h:a,focus:o}=e;function c(l,u,d,f,p=0){o===5?n.drum(t,l,i,s/2+d,u,f,p,56):n.box(t,l,i,s+2*d,u,r+2*d,f,p)}c(.34,.68,.13,_t),c(.08,.16,.25,1056825),c(.18,.046,.21,_i,1),c(.43,.32,.16,2646137),c(.64,.13,.21,wt,3),c(.72,.07,.14,Qt,1),c(.79,.11,-.01,o===5?4466563:2123144,2);for(let l=0;l<2;l++){let u=a+.69+l*.14,d=l?wt:_t;if(o===5)n.tube([t,u-.06,i],[t,u+.06,i],s/2+.04,s/2+.04,d,d,56,3);else for(let f of[-1,1])if(n.box(t,u,i+f*r/2,s+.18,.13,.12,d,3),n.box(t+f*s/2,u,i,.14,.13,r,d,3),!l)for(let p of[-1,1])n.box(t+f*s/2,.72+a/2,i+p*r/2,.085,a,.085,wt,3)}if(o!==5)for(let l=-Math.floor(s/2);l<=s/2;l++)for(let u of[-1,1])n.box(t+l,.42,i+u*(r/2+.171),.73,.19,.035,_t),n.box(t+l,.42,i+u*(r/2+.196),.29,.048,.03,_i,1)}function O1(n,e){let t=xi(301+e.focus);for(let i=0;i<e.w*6;i++){let s=t()-.5,r=e.x+s*(e.w-.98),a=e.z+(t()-(e.index<0?.5:.91))*(e.d-1.37)*(e.focus===5?.67:1),o=(e.index<0?1:.54)*(.31+t()*.51)*(1+Math.abs(s)*1.45);n.oval([r,.847,a],[.6,.03,.49],1258339,8,2),n.oval([r,.89,a],[.46,o*.58,.36],i%2?2184316:3307403,7,2);for(let c=0;c<5;c++){let l=t()*Qe,u=o*(.67+.54*t()),d=i%3===0,f=[r,.97,a],p=[r+.43*Be(l),.97+u,a+.38*Ee(l)];if(d){let x=i%2?16738408:16751416;n.tube(f,p,.065,.043,x,16758650,5,2);for(let v of[-1,1]){let g=[r+.21*Be(l),.97+u*.45,a+.17*Ee(l)];n.tube(g,[g[0]+v*.16,g[1]+.24,g[2]],.045,.026,x,16751763,5,2)}n.oval(p,[.06,.077,.06],16765322,5,2)}else n.grid(1,6,(x,v)=>[[r+.4*Be(l)*v+.13*Ee(v*6+l)+(x-.5)*.18*Ee(Math.PI*v),.88+u*v,a+.37*Ee(l)*v],v>.7?8645548:1160600,2,v*.075])}}}function bl(n,e,t,i){let s=[],r=[],a=new Map,o=fd(r),c=new Map,l=t?[t]:[{asset:void 0,x:0,z:-5,w:15,d:4.8,h:5.35,focus:1,index:-1},...e.floor.tanks];for(let d of l){let y=function(_,M,w,T,E,b,S){let R=yd(_,_===5),D=new Je(yl[_],R);R.uniforms.sun={value:.91},R.uniforms.tankDepth.value=d.d/2,R.uniforms.tankCenter.value=d.z,D.scale.setScalar(M),M<.62&&D.layers.set(1),f.add(D),a.get(d.index)?.push(D),r.push(P=>{let L=T+P*S;D.position.set(d.x+Ee(L)*E,w+(d.index<0?.19:.071)*Ee(L*2+P*.37+T),d.z+Be(L)*b),D.rotation.y=_===5?L:Math.atan2(Ee(L)*b,Be(L)*E),D.rotation.z=_===5?.13*Ee(L):.064*Be(L*2),R.uniforms.beat.value=P*(_===1?2:_===5?2.8:5.3)+T,R.uniforms.turn.value=_===5?0:-.31*Math.pow(Ee(L),8)})};var u=y;let f=new Vt,p=new zn;c.set(d.index,f),n.add(f),d.asset?_d(p,{...d,asset:d.asset}):F1(p,d),d.index<0||e.sample&&d.d>1.9&&d.focus!==5?O1(p,d):ud(p,d,e.save.exhibits[d.index].decor),f.add(dr(p));let x=[],v=xi(39);for(let _=0;_<12*d.w;_++)x.push((_%2?1:-1)*(.29+.11*v())*d.w,v(),(v()-.5)*d.d*.44);let g=new Ot().setAttribute("position",new xt(x,3)),h=new fi(g,new lt({transparent:!0,depthWrite:!1,uniforms:{...kn,h:{value:d.h}},vertexShader:`uniform float clock,h;varying float alpha;
 void main(){vec3 p=position;float v=fract(p.y+clock*(.081+.061*fract(p.x*51.)));
 p.y=.91+v*(h-.26);p.x+=.117*sin(v*11.+clock+p.z);alpha=.64*sin(3.14*v);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=clamp((14.+24.*fract(position.y*21.))*projectionMatrix[1][1],1.,11.);} `,fragmentShader:"varying float alpha;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.81,1.,1.,alpha*smoothstep(.12,.38,d)*(1.-smoothstep(.39,.5,d)));}"}));h.position.set(d.x,0,d.z),h.frustumCulled=!1,h.layers.set(1),f.add(h);let m=bd(d,!0);if(m.userData.index=d.index,s.push(m),f.add(m,bd(d,!1)),d.focus===1){y(1,2.64,3.63,-.1,4.03,.57,.184);for(let _=0;_<10;_++)y(_%4?3:2,.25+_%3*.062,1.95+_%4*.28,_*.31+.31,6,.94,.28)}else{a.set(d.index,[]);let _=i??e.save.exhibits[d.index].residents;_.forEach((M,w)=>{let T=_l(M),E=T===5;if(!T){a.get(d.index).push(o(f,d,M,w,_.length));return}let b=e.sample&&d.w>3&&_.length<=8?E?.54:w?.41:.63:E?.39:.305;y(T,b,.89+d.h*(.25+.51*(w+.5)/_.length),w*2.41,(d.w/2-b*1.32)*(E?.59:.93),d.d*(E?.255:.12+.04*(w%4)),E?.18+w%3*.03:(1.24+.13*(w%5))/Math.max(2.5,d.w))})}}return{panes:s,groups:c,solo(d,f){a.get(d)?.forEach((p,x)=>p.visible=f===-1||f===x)},update(d){r.forEach(f=>f(d))}}}function Md(n,e){let t=new Vt,i=xi(880),s={value:0};n.add(t);let r=e.focus===5?new fs(.51,.51,1,52,1,!0):new Mn(1.012,1,1.018),a=new lt({transparent:!0,depthWrite:!1,blending:ki,side:Ut,uniforms:{clock:s},vertexShader:"varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 q;uniform float clock;void main(){
 float h=q.y+.5+.035*sin(q.x*18.+q.z*7.+clock*12.);
 float wave=abs(h-smoothstep(.05,1.08,clock));
 float k=floor(12.*(q.x+.5))/12.;
 float lamps=step(.41,abs(q.y))*smoothstep(k,k+.08,clock-.36)*step(.12,fract(q.x*12.));
 gl_FragColor=vec4(mix(vec3(.21,.99,1.),vec3(1.,.76,.32),lamps),(.54*exp(-wave*18.)+.23*exp(-wave*5.)+.61*lamps)*(1.-smoothstep(1.28,2.1,clock)));
 }`}),o=new Je(r,a);o.position.set(e.x,.5*(e.h+.95),e.z),o.scale.set(e.w,e.h+.8,e.d),o.renderOrder=9,t.add(o);let c=new Ot,l=[],u=[];for(let x=0;x<128;x++){let v=i()*Qe;l.push(Be(v)*.57,i(),Ee(v)*.65),u.push(...x%3?[1,.79,.31]:[.48,1,1])}c.setAttribute("position",new xt(l,3)),c.setAttribute("tint",new xt(u,3));let d=new lt({uniforms:{clock:s},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock;attribute vec3 tint;varying vec4 c;void main(){
 float t=clamp((clock-.44-position.y*.61)*.82,0.,1.);
 vec3 p=position;p.xz*=1.+.55*t;p.y=.22+position.y*.62+t*.95-t*t*.54;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=2.+10.*sin(t*3.14159)*(.7+.3*cos(position.y*120.+clock*15.));c=vec4(tint,sin(3.14159*t));
 }`,fragmentShader:"varying vec4 c;void main(){vec2 p=abs(gl_PointCoord-.5);if(min(p.x,p.y)>.115&&p.x+p.y>.4)discard;gl_FragColor=c;}"}),f=new fi(c,d);f.position.set(e.x,0,e.z),f.scale.set(e.w,e.h+.72,e.d),f.renderOrder=11,f.frustumCulled=!1,t.add(f);function p(){t.parent&&(t.removeFromParent(),r.dispose(),a.dispose(),c.dispose(),d.dispose())}return{end:p,update(x){s.value+=x,s.value>2.34&&p()}}}function Ml(n){n.removeFromParent(),n.traverse(e=>{(e instanceof Je||e instanceof fi)&&(yl.includes(e.geometry)||e.geometry.dispose(),e.material!==Ss&&(e.material.map?.dispose(),e.material.dispose()))})}function Sd(n,e,t,i,s){let r=document.querySelector("main"),a=bl(n,i),o,c,l,u,d,f,p=new Vt;n.add(p);function x(){l?.end(),l=void 0,d=void 0,u=void 0,f=void 0,r.classList.remove("building");for(let T of o?.groups.values()??[])Ml(T);o=void 0;for(let T of[...p.children])Ml(T)}function v(T){u=T;let E=t.clientWidth/t.clientHeight,b=Math.max(13.1,22/E),S=Math.max((T.h+1.35)*1.21+T.d*.16,(T.w+.54)/(.53*E));s.aimAt((T.h+1)/2),Object.assign(s.goal,{x:T.x+S*E*.19,z:T.z,yaw:.085,pitch:.228,zoom:Math.min(4.4,b/S)})}function g(T,E,b){x(),r.classList.toggle("detail",T!==null),e.visible=T===null;for(let[R,D]of a.groups)D.visible=T===null||!E&&R===T;if(T===null){s.aimAt(1.93),c&&Object.assign(s.goal,c),c=void 0;return}c??={...s.goal};let S=Es(i.save.tanks[T],E??i.save.fleet.active[T],T);E&&(o=bl(n,i,S,b)),v(S)}function h(T,E){for(let b of a.groups.values())Ml(b);i.rebuild(),a=bl(n,i),g(T),E&&(l=Md(n,i.floor.tanks.find(b=>b.index===T)))}function m(T,E,b,S,R,D,P,L=.04){let k=new Je(new Mn(b,R,S),new hn({color:D,transparent:!0,opacity:P,depthWrite:!1}));k.position.set(T,L+R/2,E),k.renderOrder=12,p.add(k)}function y(T,E){f=T;for(let L of[...p.children])Ml(L);let b=E?3604396:16724047,{cols:S,rows:R}=mt[T.asset.spec],D=Math.round(T.x/.73+14),P=Math.round((T.z+1.92)/.74+(R-1)/2);for(let L=0;L<S;L++)for(let k=0;k<R;k++)m(qn(D+L-(S-1)/2),Tn(P-k),.685,.695,.06,b,.72);for(let L of uo({...i.save.tanks[T.index],col:D,row:P},T.asset))m(qn(L),Tn(P+1),.45,.45,.07,16768096,.94);m(T.x,T.z,T.w,T.d,T.h+.7,b,.28),m(T.x,T.z,T.w,T.d,.08,b,.67,T.h+.7)}function _(T,E){x(),d=E,e.visible=!0,r.classList.add("building");for(let[b,S]of a.groups)S.visible=T!==b;M()}function M(){let T=t.clientWidth/t.clientHeight,E=Math.max(25/(.59*T),i.floor.last*.74+5);s.aimAt(.06),Object.assign(s.goal,{yaw:0,pitch:1.402,x:E*T*.192,z:Tn(i.floor.last/2),zoom:Math.max(13.1,22/T)/E})}function w(T){if(!d||!f||(T.stopImmediatePropagation(),T.type==="pointerdown"&&t.setPointerCapture(T.pointerId),!t.hasPointerCapture(T.pointerId)))return;let E=t.getBoundingClientRect(),b=innerWidth<innerHeight?new Fe((T.clientY-E.top)/E.height,(E.right-T.clientX)/E.width):new Fe((T.clientX-E.left)/E.width,(T.clientY-E.top)/E.height),S=new ps;S.setFromCamera(new Fe(2*b.x-1,1-2*b.y),s.camera);let R=S.ray.intersectPlane(new yn(new H(0,1,0),0),new H);R&&d(Math.round(R.x/.73+14),Math.round((R.z+1.92)/.74+(mt[f.asset.spec].rows-1)/2))}for(let T of["pointerdown","pointermove","pointerup"])t.addEventListener(T,w,!0);return t.addEventListener("wheel",T=>{d&&(T.stopImmediatePropagation(),T.preventDefault())},{capture:!0,passive:!1}),{get overview(){return c??s.view},resize(){d?M():u&&v(u)},get panes(){return a.panes},focus:g,place:_,draw:y,rebuild:h,solo(T,E){a.solo(T,E)},update(T,E){a.update(T),o?.update(T),l?.update(E)}}}function wd(n,e,t,i,s){let r=new Uint8Array(5336),a=[0,14127449,16775391,4832410,15189640,4353478];for(let d=0;d<1334;d++){let f=a[s?.tiles[d]??s?.base??0];f&&r.set([f>>16,f>>8&255,f&255,255],4*d)}let o=new hs(r,29,46);o.needsUpdate=!0;let c=new bn(1,1),l=new Fe,u=new Je(new Gt(23,16+i),new lt({uniforms:{...kn,finishes:{value:o},extra:{value:i},day:Vn,size:{value:l},mirror:{value:c.texture}},vertexShader:"varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:fr+`
 uniform sampler2D mirror,finishes;uniform float day,extra;uniform vec2 size;varying vec2 p;
 void main(){
 vec2 uv=gl_FragCoord.xy/size;
 vec2 tile=fract(p/1.25);
 float grout=min(min(tile.x,tile.y),min(1.-tile.x,1.-tile.y));
 vec4 noise=texture2D(waves,p*.031);
 vec3 stone=mix(vec3(.31,.59,.66),vec3(.85,.89,.80),.48+.09*noise.g+.15*hash(floor(p/1.25)));
 float edge=min(11.5-abs(p.x),8.+extra*.5-abs(p.y-extra*.5));
 vec3 trim=vec3(.99,.77,.45),sea=vec3(.07,.36,.45);
 if(edge<1.15)stone=sea;
 if(abs(edge-1.1)<.055||abs(edge-.29)<.05)stone=trim;
 vec2 q=p-vec2(0.,2.);float r=length(q),a=atan(q.y,q.x);
 if(r<2.62){
 stone=sea*(.86+.15*cos(a*32.));
 if(r<2.11)stone=vec3(.13,.52,.59);
 float arc=mod(a+.392699,.785398)-.392699;
 if(r*(cos(arc)+abs(sin(arc))*3.4)<1.58+.29*cos(a*4.))stone=arc<0.?trim:vec3(1.,.94,.75);
 if(abs(r-2.5)<.06||abs(r-2.14)<.038||abs(r-.46)<.055||(abs(r-1.71)<.095&&cos(a*16.)<-.65))stone=trim;
 if(r<.36)stone=sea;
 }
 vec2 grid=(p+vec2(10.585,2.29))/vec2(.73,.74);
 if(grid.x>=0.&&grid.x<29.&&grid.y>=0.&&p.y<4.905+extra){
 vec4 paint=texture2D(finishes,grid/vec2(29.,46.));
 stone=mix(stone,paint.rgb,paint.a*.77);
 if(paint.a>.5){vec2 f=fract(grid);grout=min(min(f.x,f.y),min(1.-f.x,1.-f.y));}
 }
 stone*=.83+.17*smoothstep(.001,.019,grout);
 vec2 sunGrid=fract(mat2(1.,.23,-.46,1.)*p/vec2(4.,6.));
 float sunPatch=smoothstep(.06,.16,min(sunGrid.x,sunGrid.y))*smoothstep(-2.,5.,p.y-p.x*.48);
 vec3 col=stone*mix(vec3(.18,.26,.41),vec3(.72,.81,.92)+vec3(.46,.34,.14)*sunPatch,day);
 float blue=exp(-max(0.,abs(p.y+2.5)+max(abs(p.x)-7.,0.))*.6);
 float left=exp(-abs(length(p-vec2(-7.,2.))-2.)*.87),right=exp(-abs(length(p-vec2(7.,2.))-2.)*.87);
 col+=(vec3(.0,.76,.89)*blue+vec3(.05,.89,.62)*left+vec3(.53,.24,1.)*right)*(.34+.52*ripple(p))*(1.-day*.54);
 col+=vec3(1.,.53,.17)*.72*exp(-length(vec2(abs(p.x)-4.7,p.y-5.7)));
 vec2 t=vec2(.0018,.004);
 uv+=(noise.gb-.5)*.004;
 vec3 ref=(texture2D(mirror,uv).rgb*2.+texture2D(mirror,uv+t).rgb+texture2D(mirror,uv-t).rgb+texture2D(mirror,uv+vec2(t.x,-t.y)).rgb+texture2D(mirror,uv+vec2(-t.x,t.y)).rgb)/6.;
 gl_FragColor=vec4(mix(col,ref,.27+.14*(1.-day)),1.);
 }`}));return u.position.z=i/2,u.rotation.x=-Math.PI/2,u.layers.set(1),n.add(u),d=>{t.getDrawingBufferSize(l),c.setSize(Math.round(l.x*.55),Math.round(l.y*.55)),d.layers.disable(1),e.scale.y=-1,t.setRenderTarget(c),t.render(n,d),d.layers.enable(1),e.scale.y=1,t.setRenderTarget(null),t.render(n,d)}}var B1={yaw:.22,pitch:.5,zoom:1,x:0,z:0};function Td(n,e,t){let i={...B1,z:t/2,zoom:Math.max(.39,13.1/(13.85+t*.57))},s=new nr(-1,1,1,-1,.1,130),r={...i},a={...i},o=zc.clamp;function c(){Object.assign(r,i,{yaw:i.yaw+Math.round((a.yaw-i.yaw)/(2*Math.PI))*2*Math.PI})}function l(m){r.zoom=o(r.zoom*m,Math.min(.6,i.zoom),4.5)}let u=13,d=1.93,f=1.93;function p(m){for(let b of Object.keys(r))a[b]+=(r[b]-a[b])*(1-Math.exp(-m*14));d+=(f-d)*(1-Math.exp(-m*12));let y=n.width/n.height;u=Math.max(13.1,22/y)/a.zoom,s.top=u/2,s.bottom=-u/2,s.right=u/2*y,s.left=-s.right,s.updateProjectionMatrix();let{x:_,z:M,pitch:w,yaw:T}=a,E=50*Math.cos(w);s.position.set(_+E*Math.sin(T),d+50*Math.sin(w),M+E*Math.cos(T)),s.lookAt(_,d,M),s.updateMatrixWorld()}let x=new Map;function v(m){return innerWidth<innerHeight?new Fe(m.clientY,innerWidth-m.clientX):new Fe(m.clientX,m.clientY)}let g=new Fe,h=!1;return n.oncontextmenu=m=>m.preventDefault(),n.onpointerdown=m=>{n.setPointerCapture(m.pointerId),g=v(m),x.set(m.pointerId,g),h=x.size===1&&m.button===0},n.onpointermove=m=>{let y=x.get(m.pointerId);if(!y)return;let _=v(m),M=_.x-y.x,w=_.y-y.y,T=n.clientHeight;if(_.distanceTo(g)>5&&(h=!1),x.size===1&&m.buttons!==2&&!m.shiftKey)r.yaw-=M*3.4/T,r.pitch=o(r.pitch+w*2/T,.2,1.34);else{let E=[...x].find(([P])=>P!==m.pointerId)?.[1];E&&l(Math.max(5,_.distanceTo(E))/Math.max(5,y.distanceTo(E)));let b=u/T/(E?2:1),S=Math.cos(a.yaw),R=Math.sin(a.yaw),D=w/Math.sin(a.pitch);r.x=o(r.x-b*(M*S+D*R),-10,10),r.z=o(r.z-b*(D*S-M*R),-7,7+t)}x.set(m.pointerId,_)},n.onpointerup=m=>{if(x.delete(m.pointerId),h){let y=v(m);e(new Fe(2*y.x/n.clientWidth-1,1-2*y.y/n.clientHeight))}h=!1},n.onpointercancel=m=>{x.delete(m.pointerId),h=!1},n.onwheel=m=>{m.preventDefault(),l(Math.exp(-m.deltaY*.0014))},{view:a,goal:r,reset:c,zoom:l,update:p,camera:s,aimAt(m){f=m}}}var Hn=document.querySelector("main"),pr=document.querySelector("canvas"),gh=new URLSearchParams(location.search).has("capture");if(!pr.getContext("webgl2",{alpha:!1,preserveDrawingBuffer:gh}))throw Hn.textContent="\u89C2\u8D4F\u5927\u5385\u9700\u8981 WebGL 2\uFF0C\u8BF7\u5F00\u542F\u786C\u4EF6\u52A0\u901F",Error("WebGL2 unavailable");var mr=new gl({canvas:pr,preserveDrawingBuffer:gh});mr.info.autoReset=!1;var wl=new Yr,Tl=new Vt,k1=new zn;wl.add(Tl);var Gi=new bo,ao=Gi.record,Tt=new vo(ao.save,ao.shift,ao.sample),El=new Vt;Tl.add(El);var z1=pd(El,Tt),V1=wd(wl,Tl,mr,Tt.floor.extra,Tt.save.rooms?.[Tt.save.wing]),H1=gd(El,k1,Tt.floor,Tt.sample),gr=n=>document.getElementById(n),yi=!1,Wi=!1,xr=ao.shift.time,Xt=Td(pr,n=>{if(Gn.open){Gn.close();return}let e=new ps;e.setFromCamera(n,Xt.camera);let t=e.intersectObjects(_r.panes,!1)[0];if(!t){Hn.classList.toggle("hide");return}Gn.tank(t.object.userData.index)},Tt.floor.extra),_r=Sd(Tl,El,pr,Tt,Xt),Gn=dd(Gi,Tt,_r,n=>{if(!Gi.write())return;let e=[xr,+yi,+Wi,...Object.values(_r.overview),Gn.selected??-1].join(",");location.href="bay.html?focus="+n+"&night="+Number(yi)+"#"+e}),Hi=location.hash.slice(1).split(",").map(Number);if((Hi.length===8||Hi.length===9)&&Hi.every(Number.isFinite)){let[n,e,t,i,s,r,a,o]=Hi;xr=n,yi=!!e,Wi=!!t,Object.assign(Xt.goal,{yaw:i,pitch:s,zoom:r,x:a,z:o}),Object.assign(Xt.view,Xt.goal),Vn.value=yi?0:1,Hi[8]>=0&&Tt.sample&&Hi[8]<2&&Number.isInteger(Hi[8])&&Gn.tank(Hi[8]),history.replaceState(null,"",location.pathname+location.search)}function xh(){Hn.classList.toggle("night",yi),Hn.classList.toggle("pause",Wi)}xh();gr("sun").onclick=()=>{yi=!yi,xh()};gr("pause").onclick=()=>{Wi=!Wi,xh()};gr("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled?Hn.requestFullscreen().catch(()=>Hn.classList.toggle("hide")):Hn.classList.toggle("hide")};var G1={\u5168\u666F:()=>{Gn.close(),Xt.reset()},"\u21B6":()=>Xt.goal.yaw-=Math.PI/4,"\uFF0D":()=>Xt.zoom(.8),"\uFF0B":()=>Xt.zoom(1.25),"\u21B7":()=>Xt.goal.yaw+=Math.PI/4};for(let[n,e]of Object.entries(G1)){let t=document.createElement("button");t.innerText=n;let i={"\u21B6":"M8 2v4h6v2h3v3h2v5h-3v-4h-2V9H8v4L1 7z","\uFF0D":"M3 9h14v3H3z","\uFF0B":"M3 9h6V3h3v6h6v3h-6v6H9v-6H3z","\u21B7":"M12 2v4H6v2H3v3H1v5h3v-4h2V9h6v4l7-6z"};i[n]&&(t.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" style="display:block"><path d="'+i[n]+'"/></svg>'),t.onclick=e,t.title={"\u21B6":"\u5411\u5DE6\u65CB\u8F6C","\u21B7":"\u5411\u53F3\u65CB\u8F6C","\uFF0D":"\u7F29\u5C0F","\uFF0B":"\u653E\u5927"}[n]||"\u6062\u590D\u5168\u666F",t.setAttribute("aria-label",t.title),document.querySelector("nav").append(t)}window.onkeydown=n=>{n.key===" "&&(n.preventDefault(),gr("pause").click()),n.key==="Escape"&&(Gn.close(),Xt.reset(),Hn.classList.remove("hide")),n.key==="n"&&gr("sun").click()};var Ed=680;function _h(){let n=Math.max(innerWidth,innerHeight),e=Math.min(innerWidth,innerHeight);Hn.style.width=n+"px",Hn.style.height=e+"px",Hn.style.transform="translate(-50%,-50%) rotate("+(innerWidth<innerHeight?90:0)+"deg)";let t=Math.min(Ed,Math.round(e*devicePixelRatio*.93));mr.setSize(Math.round(t*n/e),t,!1)}window.onresize=()=>{_h(),_r.resize()};_h();var W1=new Ye(266794),X1=new Ye(1595e3);wl.background=new Ye;var fh=0;function Ad(){let n=new Date;return[n.getFullYear(),n.getMonth()+1,n.getDate()].join("-")}Tt.advance(0,Ad());function vh(){Gi.record===ao&&!Gi.error&&Gi.write()}window.addEventListener("pagehide",vh);window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});document.addEventListener("visibilitychange",()=>{mh=performance.now(),document.hidden&&vh()});var dh=xr;function yh(n){if(Wi||(dh+=n),!Wi&&!Gn.frozen&&!Gi.error){let e=Tt.state.lastSale;Tt.advance(n,Ad()),xr=Tt.state.time,fh+=n,(fh>6||e!==Tt.state.lastSale)&&(vh(),fh=0)}Gn.update(),kn.clock.value=dh,Vn.value+=((yi?0:1)-Vn.value)*(1-Math.exp(-n*1.7)),wl.background.lerpColors(W1,X1,Vn.value),Xt.update(n),H1.visible=Math.cos(Xt.view.yaw)>0,_r.update(dh,n),z1.update(xr),mr.info.reset(),V1(Xt.camera)}Object.assign(window,{advanceTime:n=>yh(n/1e3),render_game_to_text:()=>JSON.stringify({scene:gr("name").textContent,time:xr,night:yi,paused:Wi,day:Vn.value,visitors:Tt.count,people:Tt.state.people.map(n=>[n.id,n.phase,n.x,n.z]),selected:Gn.selected,fleet:Tt.save.fleet,workshop:Gn.preview(),sample:Tt.sample,coins:Tt.save.coins,daily:Tt.state.daily,storage:Gi.error,view:Xt.view,axes:"x right y up z toward entrance",calls:mr.info.render.calls,triangles:mr.info.render.triangles,tanks:_r.panes.map(n=>n.position.clone().project(Xt.camera).toArray())})});var mh=performance.now(),ph=0,Sl=0;function Cd(n){if(!document.hidden){let e=n-mh;e>0&&e<750&&(Sl+=e,ph++,Sl>=3e3&&(ph*1e3/Sl<34&&pr.height>400&&(Ed=Math.max(400,Math.round(pr.height*.8)),_h()),ph=0,Sl=0)),yh(Math.max(0,Math.min(.1,e*.001)))}mh=n,requestAnimationFrame(Cd)}yh(0);gh||requestAnimationFrame(Cd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
