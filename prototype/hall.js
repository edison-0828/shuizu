"use strict";(()=>{function Xe(n,e,t,i,s,r,a,o,c,l,u,p){return{name:n,alt:e,zones:t,speed:i,lane:s,weight:r,points:a,rate:o,coast:c,lift:l,colors:u.split(" ").map(h=>"#"+h),habit:p}}var Bn=[Xe("\u9E92\u9E9F\u9C7C","\u9752\u74F7",[1],22,485,7,315,9.8,.66,.54,"143874 17bfb0 ff9c26 ffed92","\u6247\u52A8\u80F8\u9CCD\u8D34\u7901\u524D\u884C\uFF0C\u505C\u4E0B\u6765\u5544\u98DF\u5C0F\u866B\u3002"),Xe("\u90A6\u76D6\u5929\u7AFA\u9CB7","\u9ED1\u91D1",[1,2],30,360,10,230,6.3,.51,.39,"172444 a3c4db 222749 fffff5","\u5728\u679D\u72B6\u73CA\u745A\u95F4\u7FA4\u6E38\uFF0C\u5E38\u5F20\u5F00\u957F\u9CCD\u60AC\u505C\u3002"),Xe("\u7687\u5E1D\u795E\u4ED9","\u84DD\u7130",[1],39,335,4,360,6.7,.28,.62,"1b237e 236bc5 ffd845 fff7bb","\u5728\u7901\u58C1\u5916\u6CBF\u5DE1\u6E38\uFF0C\u8F6C\u5F2F\u65F6\u4FA7\u8EAB\u9732\u51FA\u91D1\u7EB9\u3002"),Xe("\u957F\u543B\u8776\u9C7C","\u674F\u96EA",[0,1],28,436,11,205,7.7,.43,.78,"af5814 ffbd21 182448 fffbc7","\u7EC6\u957F\u7684\u543B\u7528\u6765\u63A2\u53D6\u7901\u7F1D\u91CC\u7684\u98DF\u7269\u3002"),Xe("\u6708\u4EAE\u9686\u5934\u9C7C","\u6843\u91D1",[2],61,307,12,250,10.5,.57,.96,"00607d 24dbb2 f8418d c6ff75","\u5728\u6D77\u8349\u95F4\u5FEB\u901F\u7A7F\u68AD\uFF0C\u6362\u5411\u65F6\u6708\u7259\u5C3E\u53D1\u529B\u3002"),Xe("\u9EC4\u7BB1\u9C80","\u8393\u51BB",[0],19,432,12,240,14.2,.38,.56,"bb6617 ffd034 562b43 fff5a4","\u9760\u7EC6\u5C0F\u7684\u9CCD\u5212\u6C34\uFF0C\u8F6C\u5F2F\u65F6\u8EAB\u4F53\u4ECD\u5F88\u7A33\u5B9A\u3002"),Xe("\u6781\u5149\u9F99\u9CA4","\u7EEF\u4E91",[2],33,290,2,400,4.6,.34,1.1,"422584 8172ee 63fff1 fff5cb","\u5E7B\u60F3\u751F\u7269\uFF0C\u957F\u5C3E\u968F\u8EAB\u4F53\u8D77\u4F0F\u62D6\u51FA\u4E24\u9053\u6D41\u5149\u3002"),Xe("\u84DD\u67AA\u9C7C","\u91D1\u950B",[0],83,186,3,360,8.3,.79,.23,"0b3270 1487cf 48ccfe e7ffff","\u6CBF\u5F00\u9614\u6C34\u9762\u75BE\u9A70\uFF0C\u51FA\u529B\u540E\u6536\u9CCD\u6ED1\u884C\u3002"),Xe("\u7FFB\u8F66\u9C7C","\u871C\u6708",[0],18,244,4,350,2.8,.32,.44,"284568 789db5 45647a e1f7ff","\u80CC\u9CCD\u548C\u81C0\u9CCD\u534F\u540C\u5212\u6C34\uFF0C\u5E38\u5728\u4E0A\u5C42\u7F13\u7F13\u6F02\u6E38\u3002"),Xe("\u8C79\u7EB9\u9CA8","\u767D\u6C99",[0,2],43,484,4,365,4.3,.25,.42,"514059 c99865 3e3046 ffe8b8","\u6CBF\u6C99\u5730\u5DE1\u6E38\uFF0C\u6210\u5BF9\u80CC\u9CCD\u968F\u8EAF\u5E72\u5E73\u7A33\u6446\u52A8\u3002"),Xe("\u7687\u5E26\u9C7C","\u971C\u7EA2",[2],25,412,2,400,3.8,.15,1.32,"465995 b5dceb ff474f fdfbef","\u7EA2\u8272\u9CCD\u51A0\u968F\u6D41\u98D8\u52A8\uFF0C\u80CC\u9CCD\u4F20\u9012\u8FDE\u7EED\u6CE2\u7EB9\u3002"),Xe("\u96EA\u82B1\u6D77\u9CDD","\u7FE0\u7389",[1],31,510,7,285,5.6,.67,.69,"161935 484672 ffc426 fffff1","\u8EAB\u4F53\u4ECE\u5934\u81F3\u5C3E\u5448\u6CE2\u6D6A\u5F62\uFF0C\u5728\u77F3\u7F1D\u95F4\u6F5C\u884C\u3002"),Xe("\u8760\u9CBC","\u767D\u591C",[0],36,314,3,390,2.6,.44,1.03,"071f4b 255993 64bcdc e4ffff","\u5BBD\u5927\u7684\u80F8\u9CCD\u50CF\u53CC\u7FFC\u4E00\u6837\u8D77\u4F0F\uFF0C\u8FCE\u6D41\u6EE4\u98DF\u3002"),Xe("\u661F\u6CB3\u9B5F","\u665A\u971E",[2],27,477,2,395,3.4,.21,.47,"341453 6935a7 e071e6 99ffff","\u5E7B\u60F3\u751F\u7269\uFF0C\u76D8\u7F18\u6CDB\u8D77\u7EC6\u6CE2\uFF0C\u957F\u5C3E\u62D6\u7740\u661F\u6591\u3002"),Xe("\u864E\u5C3E\u6D77\u9A6C","\u73CA\u745A",[0,2],12,416,9,255,13.1,.36,.94,"a44628 f5a235 853c37 ffeda1","\u5377\u5C3E\u6500\u9644\u6D77\u8349\uFF0C\u80CC\u9CCD\u6025\u632F\uFF0C\u76F4\u7ACB\u7740\u5347\u964D\u3002"),Xe("\u53F6\u6D77\u9F99","\u67AB\u7EA2",[2],14,367,4,355,5.3,.58,1.06,"35613e 8dbd42 edaf40 f8faae","\u53F6\u72B6\u9644\u80A2\u968F\u6C34\u6D41\u6446\u52A8\uFF0C\u85CF\u8EAB\u5728\u85FB\u4E1B\u4E2D\u3002"),Xe("\u6591\u7EB9\u4E4C\u8D3C","\u58A8\u84DD",[2],34,395,8,270,6.1,.49,.76,"6f315f bf738b 783e64 ffe4b9","\u88D9\u8FB9\u9CCD\u6380\u8D77\u7EC6\u6D6A\uFF0C\u89E6\u8155\u5728\u8EAB\u4F53\u4E0B\u65B9\u8212\u5C55\u3002"),Xe("\u84DD\u73AF\u7AE0\u9C7C","\u91D1\u73AF",[1],17,497,4,355,4.9,.71,.48,"8d351e ff9038 1662ff a7fafa","\u516B\u6761\u8155\u8DB3\u4F9D\u6B21\u8737\u66F2\uFF0C\u53D7\u60CA\u65F6\u84DD\u73AF\u66F4\u52A0\u9192\u76EE\u3002"),Xe("\u8424\u706B\u9C7F","\u6D41\u8424",[2],49,255,6,325,7.6,.82,1.19,"2f257a 8653be 36daff d6ffff","\u5916\u5957\u819C\u6536\u7F29\u540E\u55B7\u5C04\u524D\u8FDB\uFF0C\u8155\u5C16\u6CDB\u7740\u51B7\u5149\u3002"),Xe("\u9E66\u9E49\u87BA","\u58A8\u7389",[1],13,417,3,375,2.4,.57,.67,"943327 f9d7a5 c25a36 fffae4","\u4F9D\u9760\u58F3\u5185\u6C14\u5BA4\u8C03\u8282\u6D6E\u529B\uFF0C\u89E6\u987B\u8F7B\u8F7B\u63A2\u52A8\u3002"),Xe("\u7EFF\u6D77\u9F9F","\u73B3\u91D1",[0,2],26,266,5,335,2.9,.62,1.23,"14464d 56ac68 c6ab46 fbf8b8","\u524D\u9CCD\u5212\u51FA\u5927\u5F27\u7EBF\uFF0C\u63A5\u7740\u8212\u5C55\u8EAB\u4F53\u957F\u8DDD\u79BB\u6ED1\u884C\u3002"),Xe("\u661F\u4E91\u6C34\u6BCD","\u6D41\u971E",[2],11,318,3,390,2.25,.46,1.22,"6230ad 9f66ff ff84dc b6ffff","\u5E7B\u60F3\u751F\u7269\uFF0C\u4F1E\u7F18\u9010\u6B21\u95EA\u4EAE\uFF0C\u957F\u89E6\u987B\u62D6\u51FA\u661F\u5149\u3002"),Xe("\u6D77\u6708\u6C34\u6BCD","\u6843\u96FE",[0,1],9,316,10,210,3.05,.38,.8,"256aa3 65d8ff e2baff e4ffff","\u900F\u660E\u4F1E\u4F53\u4E00\u6536\u4E00\u653E\uFF0C\u56DB\u679A\u82B1\u74E3\u82E5\u9690\u82E5\u73B0\u3002"),Xe("\u86CB\u9EC4\u6C34\u6BCD","\u871C\u67DA",[0],13,264,7,285,3.7,.48,.65,"ae7731 ffc935 9c60cf fff8c1","\u91D1\u8272\u4F1E\u9876\u5FAE\u5FAE\u51F8\u8D77\uFF0C\u77ED\u8155\u50CF\u82B1\u7403\u822C\u6447\u66F3\u3002"),Xe("\u767D\u80CC\u6E05\u6D01\u867E","\u8584\u8377",[1],24,504,12,190,11.8,.71,.63,"ae2a33 f64e36 ffad43 ffffe8","\u4E24\u6839\u957F\u89E6\u987B\u63A2\u5411\u524D\u65B9\uFF0C\u8179\u90E8\u5F2F\u66F2\u540E\u5F39\u9000\u3002"),Xe("\u96C0\u5C3E\u87B3\u8782\u867E","\u8D64\u8679",[1,2],28,512,6,315,9.6,.83,.55,"064457 12b595 ed4463 ffe064","\u590D\u773C\u72EC\u7ACB\u8F6C\u52A8\uFF0C\u63A0\u8DB3\u7A81\u7136\u5F39\u51FA\u53C8\u6536\u56DE\u3002"),Xe("\u9526\u7EE3\u9F99\u867E","\u51B0\u84DD",[1],17,552,5,350,6.5,.48,.32,"293264 337a8b ff6935 fff0a9","\u62AB\u7740\u6591\u9A73\u7532\u58F3\uFF0C\u6CBF\u5CA9\u9762\u7F13\u6B65\u641C\u7D22\u98DF\u7269\u3002"),Xe("\u62DB\u6F6E\u87F9","\u4E39\u971E",[0],24,551,12,200,9.1,.81,.22,"8d3424 eb6835 ffb529 fff4c5","\u6A2A\u5411\u5C0F\u8DD1\uFF0C\u505C\u6B65\u65F6\u4F1A\u4E3E\u8D77\u4E00\u53EA\u5DE8\u5927\u7684\u87AF\u3002"),Xe("\u84DD\u82B1\u87F9","\u77F3\u69B4",[0,2],32,520,9,245,8.6,.63,.3,"194977 298ccb 35daca ffe492","\u6241\u5E73\u7684\u540E\u8DB3\u5982\u5C0F\u6868\uFF0C\u4EA4\u66FF\u5212\u52A8\u8D34\u5E95\u6A2A\u884C\u3002"),Xe("\u5BC4\u5C45\u87F9","\u7D2B\u6676",[1],13,551,10,225,7.4,.6,.18,"873536 ef5846 c68959 fff09c","\u80CC\u7740\u87BA\u58F3\u8D70\u8D70\u505C\u505C\uFF0C\u773C\u67C4\u4F1A\u7F29\u8FDB\u58F3\u53E3\u3002"),Xe("\u65E5\u8F6E\u6247\u8D1D","\u73AB\u7470",[0],10,550,11,200,3.6,.82,.27,"ac4140 ff9162 ffc04a fff2cd","\u6247\u5F62\u53CC\u58F3\u5FEB\u901F\u95ED\u5408\uFF0C\u55B7\u6C34\u5411\u524D\u77ED\u8DF3\u3002"),Xe("\u7817\u78F2","\u9752\u7130",[1],0,550,4,370,1.56,.1,0,"265087 12b9c2 4831af fff5d0","\u56FA\u5B9A\u5728\u7901\u5E8A\u4E0A\uFF0C\u6CE2\u6D6A\u72B6\u5916\u5957\u819C\u7F13\u7F13\u8212\u5F20\u3002"),Xe("\u73CD\u73E0\u8D1D","\u9ED1\u73CD\u73E0",[2],0,550,7,310,1.32,.21,0,"43385f 926aba f4abc5 fff7ec","\u5728\u6D77\u5E95\u5F00\u5408\u8D1D\u58F3\uFF0C\u73E0\u5149\u4ECE\u5185\u58C1\u95F4\u900F\u51FA\u3002"),Xe("\u7EA2\u6D77\u661F","\u975B\u661F",[0,1],5,551,12,180,2.2,.29,.1,"a52b3f ee5045 ff9a36 fff0aa","\u4F9D\u9760\u7BA1\u8DB3\u7F13\u6162\u722C\u884C\uFF0C\u4E94\u6761\u8155\u5C16\u8F6E\u6D41\u62AC\u8D77\u3002"),Xe("\u84DD\u9F99\u6D77\u86DE\u8753","\u70C8\u9633",[0],12,175,5,345,4.1,.39,.83,"18226d 3586ee 42ccff f2fdff","\u6F02\u6D6E\u5728\u6C34\u9762\u4E0B\u65B9\uFF0C\u6307\u72B6\u7A81\u8D77\u968F\u6CE2\u5C55\u5F00\u3002"),Xe("\u6D77\u5154","\u6A31\u96EA",[2],7,550,7,280,2.7,.46,.15,"625581 ede2d0 352c53 ffffff","\u89E6\u89D2\u8F7B\u8F7B\u8BD5\u63A2\uFF0C\u8179\u8DB3\u7528\u8FDE\u7EED\u7684\u5C0F\u6CE2\u7F13\u884C\u3002")],Zn=n=>n===29||n>=38&&n!==46,gs=n=>n===43||n===44;var Jn=[{name:"\u5C0F\u4E11\u9C7C",alt:"\u96EA\u7ED2",zones:[0,1],speed:36,lane:392,habit:"\u559C\u6B22\u5728\u73CA\u745A\u9644\u8FD1\u7ED3\u4F34\uFF0C\u77ED\u8DDD\u79BB\u6765\u56DE\u7A7F\u68AD\u3002"},{name:"\u84DD\u5012\u540A",alt:"\u6781\u5149",zones:[0,1],speed:49,lane:295,habit:"\u5E38\u5728\u4E2D\u5C42\u5DE1\u6E38\uFF0C\u9047\u5230\u540C\u4F34\u4F1A\u8C03\u6574\u65B9\u5411\u8DDF\u968F\u3002"},{name:"\u9EC4\u91D1\u8776\u9C7C",alt:"\u6708\u767D",zones:[0,1],speed:32,lane:421,habit:"\u5BBD\u80CC\u9CCD\u968F\u6C34\u6D41\u8F7B\u6446\uFF0C\u559C\u6B22\u7F13\u6162\u5DE1\u89C6\u7901\u77F3\u3002"},{name:"\u7D2B\u62DF\u96C0\u9CB7",alt:"\u843D\u65E5",zones:[1,2],speed:56,lane:468,habit:"\u504F\u7231\u4F4E\u5904\u7684\u5CA9\u7F1D\uFF0C\u53D7\u60CA\u65F6\u4F1A\u7A81\u7136\u52A0\u901F\u3002"},{name:"\u98DE\u9C7C",alt:"\u661F\u6CB3",zones:[0],speed:44,lane:162,habit:"\u8D34\u8FD1\u6C34\u9762\u84C4\u529B\uFF0C\u5C55\u5F00\u80F8\u9CCD\u8DC3\u51FA\u6C34\u9762\u6ED1\u7FD4\u3002"},{name:"\u7EA2\u6D77\u91D1\u9C7C",alt:"\u6843\u971C",zones:[0,2],speed:46,lane:340,habit:"\u4E60\u60EF\u5728\u6C34\u6D41\u4E2D\u4E0A\u4E0B\u6446\u52A8\uFF0C\u5E38\u4E0E\u540C\u4F34\u540C\u884C\u3002"},{name:"\u65D7\u9570\u9C7C",alt:"\u91D1\u7F15",zones:[1],speed:31,lane:330,habit:"\u80CC\u9CCD\u62D6\u7740\u957F\u957F\u7684\u98D8\u5E26\uFF0C\u5E38\u5728\u7901\u9876\u7ED3\u4F34\u7ED5\u884C\u3002"},{name:"\u6591\u70B9\u9C80",alt:"\u871C\u7CD6",zones:[0,2],speed:23,lane:454,habit:"\u9760\u5C0F\u9CCD\u5FEB\u901F\u5212\u6C34\uFF0C\u5E38\u5728\u6C99\u5E8A\u4E0A\u65B9\u60AC\u505C\u3002"},{name:"\u72EE\u5B50\u9C7C",alt:"\u51B0\u7130",zones:[1],speed:24,lane:480,habit:"\u80CC\u523A\u5448\u6247\u5F62\u5C55\u5F00\uFF0C\u6CBF\u73CA\u745A\u8FB9\u7F18\u6162\u6162\u6ED1\u884C\u3002"},{name:"\u7EFF\u9E66\u5634\u9C7C",alt:"\u7FE1\u7FE0",zones:[1,2],speed:40,lane:406,habit:"\u504F\u7231\u7901\u77F3\u4E0B\u5C42\uFF0C\u6E38\u52A8\u65F6\u4F1A\u4E0D\u65F6\u4F4E\u5934\u63A2\u770B\u3002"},{name:"\u94F6\u68AD\u9C7C",alt:"\u5E7D\u84DD",zones:[2],speed:73,lane:230,habit:"\u4F53\u5F62\u7EC6\u957F\uFF0C\u5E38\u5728\u8349\u4E1B\u4E0A\u65B9\u6CBF\u76F4\u7EBF\u5FEB\u901F\u63A0\u8FC7\u3002"},{name:"\u706B\u7130\u4ED9\u9C7C",alt:"\u7409\u7483",zones:[2],speed:43,lane:352,habit:"\u559C\u6B22\u5728\u6C34\u8349\u95F4\u7A7F\u884C\uFF0C\u6E38\u52A8\u65F6\u9891\u7E41\u53D8\u6362\u9AD8\u5EA6\u3002"},...Bn],Ut=Jn.length,At=n=>n%Ut,pd=["\u539F\u751F\u8272","\u5F02\u8272","\u95EA\u8000\u8272","\u5E7B\u5F69\u8272"],ch=["#89efce","#b9adff","#ffda72","#ff9ddd"],sr=n=>Math.floor(n/Ut),hh=n=>pd[sr(n)],$n=[...Jn.map(n=>n.name),...Jn.map(n=>n.alt+"\xB7"+n.name),...Jn.map(n=>"\u95EA\u8000\xB7"+n.name),...Jn.map(n=>"\u5E7B\u5F69\xB7"+n.name)];function uh(n){let e=n.catalogSize??(n.stock.length<=24?12:Ut),t=i=>i>=e?i-e+Ut:i;if(e<Ut){let i=Array($n.length).fill(0);n.stock.forEach((s,r)=>i[t(r)]=s),n.stock=i;for(let s of n.exhibits??[])s.residents=s.residents.map(t);if(n.best){let s=Array($n.length).fill(null);n.best.forEach((r,a)=>{r&&(s[t(a)]={...r,id:t(r.id)})}),n.best=s}if(n.heldScores&&(n.heldScores=Object.fromEntries(Object.entries(n.heldScores).map(([s,r])=>[t(+s),r]))),n.pending&&(n.pending={...n.pending,id:t(n.pending.id)}),n.brood){n.brood.parents=n.brood.parents.map(t);for(let s of n.brood.children)s.id=t(s.id)}}return n.catalogSize=Ut,n.stock=$n.map((i,s)=>n.stock[s]??0),n.best&&(n.best=$n.map((i,s)=>n.best[s]??null)),n}var fh=(n,e)=>n?e?10:35:2.5;var dh=(n=1)=>Math.floor(n/5),ph=n=>Math.floor(Math.sqrt(Math.max(0,n-6)/4)),mh=n=>Math.max(0,Math.floor((n-2)/2)),gh=n=>Math.round(Math.sqrt(4+4*Math.max(0,n-2))-2),pl=n=>Math.floor(Math.min(100,n)/20),xh=(n,e)=>1+.006*n+.025*e,ml=3;function _h(n){return{fee:[80,200,400,600].filter(e=>n>=e).length,popularity:Math.min(18,Math.floor(Math.sqrt(n)*.8))}}var A1=8*3600;var vh=[3,5,10,15,20,25,30];function Kn(n=1){let e=0;for(;e<vh.length&&n>=vh[e];)e++;return e}var to=(n,e=1)=>n.level+2+Kn(e);var yh=ph;var rr=[{at:1,name:"\u6D77\u98CE\u5927\u5385",title:"\u6D77\u8FB9\u5C0F\u9C7C\u9986",tank:"\u6D77\u84DD\u7F38",light:"#63edff",dark:"#11658e"},{at:5,name:"\u73CA\u745A\u82B1\u56ED",title:"\u4EBA\u6C14\u6C34\u65CF\u9986",tank:"\u7EEF\u73CA\u745A\u7F38",light:"#ffad92",dark:"#a54360"},{at:10,name:"\u7FE1\u7FE0\u85FB\u6797",title:"\u6D77\u6D0B\u63A2\u7D22\u9986",tank:"\u7FE1\u7FE0\u7F38",light:"#80ffd2",dark:"#127765"},{at:15,name:"\u6708\u5149\u6C34\u6BCD\u5385",title:"\u73CD\u7A00\u9C7C\u7C7B\u9986",tank:"\u6708\u6676\u7F38",light:"#dabaff",dark:"#6141aa"},{at:20,name:"\u6DF1\u6D77\u9057\u8FF9",title:"\u6D77\u6D0B\u535A\u7269\u9986",tank:"\u6C89\u91D1\u7F38",light:"#ffd26b",dark:"#98612e"},{at:30,name:"\u6781\u5149\u9CB8\u6E7E",title:"\u68A6\u5E7B\u6D77\u6D0B\u4E16\u754C",tank:"\u6781\u5149\u7F38",light:"#99ffff",dark:"#3856c4"}];var bn=n=>rr.filter(e=>e.at<=n).length,bh=dh;var Bi=29,Qt=(n,e)=>n+e*Bi,xs=n=>n>=3&&n<6;function gl(n){let e=Qt(n.col,n.row);return xs(n.kind)?[e-1,e,e+1]:[e]}function Mh(n){return new Set(n.flatMap(gl))}function ft(n,e){if(!n)throw Error(e)}var wt=(n,e=Number.MAX_SAFE_INTEGER,t=0)=>Number.isSafeInteger(n)&&n>=t&&n<=e;function no(n){ft(n,"\u672A\u53D1\u73B0\u540C\u6E90\u5B58\u6863\uFF0C\u8BF7\u5BFC\u5165 JSON \u6216\u4F53\u9A8C\u793A\u4F8B\u9986");let e;try{e=JSON.parse(n)}catch{throw Error("JSON \u635F\u574F\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u51FA")}ft(e&&typeof e=="object","\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u9986\u85CF");let t=e.version;ft((t===void 0||t===1)&&[void 0,12,48].includes(e.catalogSize),"\u4E0D\u652F\u6301\u7684\u5B58\u6863\u7248\u672C"),ft(wt(e.coins)&&Array.isArray(e.stock)&&e.stock.length<=192&&e.stock.every(h=>wt(h,1e6)),"\u91D1\u5E01\u6216\u5E93\u5B58\u5F02\u5E38"),ft(Array.isArray(e.tanks)&&e.tanks.length<=500&&Array.isArray(e.exhibits)&&e.exhibits.length===e.tanks.length,"\u5C55\u7F38\u4E0E\u5C45\u6C11\u5217\u8868\u4E0D\u5339\u914D\uFF0C\u8BF7\u4ECE\u539F\u7248\u91CD\u65B0\u5BFC\u51FA");let i=[];(e.catalogSize??(e.stock.length<=24?12:48))===12&&(ft(!e.individuals?.length&&e.stock.length<=24,"\u65E7\u7248\u7269\u79CD\u8868\u4E0E\u4E2A\u4F53\u6863\u6848\u4E0D\u5339\u914D"),i.push("\u5DF2\u6309\u65E7\u8868\u8F6C\u6362\u5F02\u8272\u7F16\u53F7")),uh(e),e.rank??=1,e.wing??=0,e.tickets??=0,e.photos??=0,ft(wt(e.rank,30,1)&&wt(e.wing,bn(e.rank)-1),"\u5C55\u5385\u7B49\u7EA7\u5F02\u5E38");for(let h of[e.tickets,e.photos,e.press??0,e.decorBuzz??0,e.rests??0,e.premium??0,e.starPhotos??0,e.decorIncome??0])ft(wt(h),"\u7ECF\u8425\u7EDF\u8BA1\u5F02\u5E38");let r=10+5*Kn(e.rank);e.tankIds??=e.tanks.map((h,m)=>"T"+(m+1)),ft(Array.isArray(e.tankIds)&&e.tankIds.length===e.tanks.length&&e.tankIds.every(h=>typeof h=="string"&&/^T[0-9]+$/.test(h))&&new Set(e.tankIds).size===e.tanks.length,"\u5C55\u7F38\u7F16\u53F7\u5F02\u5E38");let a=!e.individuals;e.individuals??=[],ft(Array.isArray(e.individuals),"\u4E2A\u4F53\u5217\u8868\u635F\u574F");let o=new Map(e.individuals.map(h=>[h.uid,h])),c=1;for(let h of e.individuals)ft(wt(h.uid,1e9,1)&&wt(h.kind,191)&&wt(h.score,1e3)&&o.get(h.uid)===h,"\u91CD\u590D\u6216\u635F\u574F\u7684\u4E2A\u4F53\u7F16\u53F7 "+h.uid),c=Math.max(c,h.uid+1);let l=new Set,u=new Set,p=new Set(e.exhibits.flatMap(h=>h.uids??[]));if(e.tanks.forEach((h,m)=>{let g=h.wing??0,x=e.tankIds[m],d=e.exhibits[m];e.wide||(h.col+=8),ft(wt(g,bn(e.rank)-1)&&wt(h.col,27,1)&&wt(h.row,r-2,3)&&wt(h.level,3,1),x+" \u8D8A\u754C\u6216\u7B49\u7EA7\u65E0\u6548");for(let f=h.row-1;f<=h.row;f++)for(let _=h.col-1;_<=h.col+1;_++){let y=g*2e3+f*29+_;ft(!u.has(y),x+" \u4E0E\u5176\u4ED6\u5C55\u7F38\u91CD\u53E0"),u.add(y)}d.decor??=[],d.scores??=[],d.uids??=[],ft(Array.isArray(d.decor)&&d.decor.length<=500&&d.decor.every(f=>wt(f.kind,5)&&[f.x,f.y,f.size].every(Number.isFinite)&&f.x>=0&&f.x<=1&&f.y>=0&&f.y<=1&&f.size>0&&f.size<=3),x+" \u9020\u666F\u5F02\u5E38"),ft(Array.isArray(d.residents)&&Array.isArray(d.scores)&&Array.isArray(d.uids)&&d.scores.length<=d.residents.length&&d.uids.length<=d.residents.length,x+" \u4E2A\u4F53\u6761\u76EE\u6570\u91CF\u5F02\u5E38"),d.residents.length>to(h,e.rank)&&i.push(x+" \u8D85\u5BB9\uFF0C\u5DF2\u5B8C\u6574\u4FDD\u7559"),d.residents.forEach((f,_)=>{let y=d.uids[_],v=d.scores[_]??o.get(y)?.score??0;ft(wt(f,191)&&wt(v,1e3),x+" \u7269\u79CD\u6216\u8BC4\u5206\u5F02\u5E38");let S=o.get(y);if(y==null){let w=e.individuals.filter(C=>!p.has(C.uid)&&!l.has(C.uid)&&C.kind===f&&C.score===v);for(ft(w.length<=1,x+" \u7F3A\u5931 UID\uFF0C\u5B58\u5728\u591A\u4E2A\u76F8\u540C\u4E2A\u4F53");p.has(c);)c++;S=w[0]??{uid:c++,kind:f,score:v,source:"\u65E7\u6863\u8FC1\u5165"},i.push(x+" \u7B2C "+(_+1)+" \u4F4D\u6620\u5C04\u81F3 #"+S.uid)}else ft(wt(y,1e9,1)&&!l.has(y),x+" \u91CD\u590D\u6216\u65E0\u6548 UID "+y);S||(ft(a,x+" \u627E\u4E0D\u5230\u4E2A\u4F53 #"+y),S={uid:y,kind:f,score:v,source:"\u65E7\u6863\u8FC1\u5165"}),ft(S.kind===f&&S.score===v,x+" \u4E2A\u4F53\u4E0E\u6863\u6848\u4E0D\u7B26 #"+S.uid),o.has(S.uid)||(e.individuals.push(S),o.set(S.uid,S)),l.add(S.uid),d.uids[_]=S.uid,d.scores[_]=v})}),a){let h=e.stock.slice();for(let m of[0,2,1,0,1,2])h[m]++;for(let m of e.individuals)h[m.kind]--;ft(h.reduce((m,g)=>m+Math.max(g,0),0)<1e5,"\u5E93\u5B58\u5F02\u5E38"),h.forEach((m,g)=>{for(let x=0;x<m;x++){for(;o.has(c);)c++;e.individuals.push({uid:c++,kind:g,score:e.heldScores?.[g]?.[x]??0,source:"\u65E7\u6863\u8FC1\u5165"})}})}e.wide=!0;for(let[h,m]of Object.entries(e.rooms??{})){ft(wt(+h,bn(e.rank)-1)&&m&&Array.isArray(m.items)&&m.tiles,"\u88C5\u4FEE\u8BB0\u5F55\u5F02\u5E38");for(let g of m.items){ft(wt(g.kind,8)&&wt(g.col,28)&&wt(g.row,r),"\u5BB6\u5177\u8D8A\u754C");for(let x of gl(g)){let d=+h*2e3+x;ft(!u.has(d)&&Math.floor(x/29)===g.row,"\u7B2C "+(+h+1)+" \u5385\u5BB6\u5177\u91CD\u53E0\u6216\u8D8A\u754C"),u.add(d)}}}return{save:e,notes:i,count:l.size,reserve:e.individuals.length-l.size}}var ki=n=>(n-14)*.73,zi=n=>-1.92+n*.74,xl=n=>({x:ki(n%29),z:zi(Math.floor(n/29))});function or(n,e){let t=n.wing??0,i=10+(e?0:5*Kn(n.rank)),s=zi(i),r=s-5.48+.95,a=n.rooms?.[t]?.items??[],o=Mh(a),c=n.tanks.flatMap((x,d)=>{if((x.wing??0)!==t)return[];let f=e&&d===1,_=e?d?7:-7:ki(x.col),y=e?1.84:zi(x.row-.5);return[{x:_,z:y,w:e?f?3.8:4.6:2.12,d:e?f?3.8:3.3:1.34,h:e?f?3.88:3.1:1.56+x.level*.31,focus:f?5:2,index:d}]}),l=[12,14,16].map(x=>({cell:Qt(x,0),index:-1,angle:Math.PI})),u=[];for(let x of c){if(n.exhibits[x.index].residents.length)if(e)for(let d of[3,5,7])l.push({cell:Qt(x.index?20:9,d),index:x.index,angle:x.index?Math.PI/2:-Math.PI/2});else for(let d of[-1,0,1])l.push({cell:Qt(n.tanks[x.index].col+d,n.tanks[x.index].row+1),index:x.index,angle:Math.PI+d*.42});for(let d=0;d<=i;d++)for(let f=0;f<29;f++)Math.abs(ki(f)-x.x)<x.w/2+.36&&Math.abs(zi(d)-x.z)<x.d/2+.36&&o.add(Qt(f,d))}for(let x of[-1,1]){let d=14+x*9;u.push({cell:Qt(d,i),index:-2,angle:Math.PI,seat:{x:ki(d),z:s+1.08}})}for(let x of a)xs(x.kind)&&u.push({cell:Qt(x.col,x.row+1),index:-2,angle:0,seat:{x:ki(x.col),z:zi(x.row)}});if(e)for(let x=0;x<=i;x++)for(let d=0;d<29;d++)(d<3||d>25)&&o.add(Qt(d,x));let p=Qt(12,i),h=Qt(18,i);function m(x,d,f){if(o.has(x)||o.has(d))return null;let _=new Int32Array(29*(i+1)).fill(-1),y=[x];_[x]=x;for(let v of y){if(v===d){let S=[];for(let w=d;w!==x;w=_[w])S.push(w);return S.reverse()}for(let S of[v-29,v+29,v-1,v+1])_[S]!==-1||S!==d&&f?.has(S)||o.has(S)||Math.abs(v%29-S%29)>1||(_[S]=v,y.push(S))}return null}if([h,...l.map(x=>x.cell),...u.map(x=>x.cell)].filter(x=>!m(p,x)).length)throw Error("\u5C55\u5385 "+(t+1)+" \u901A\u9053\u88AB\u963B\u65AD\uFF0C\u8BF7\u68C0\u67E5\u539F\u7248\u5E03\u5C40");return{tanks:c,seats:u,stops:l,items:a,front:s,extra:r,entrance:p,exit:h,route:m,blocked:o,last:i}}function md(n,e=1){let t=n?.items??[],i=10+5*Kn(e),s=(_,y)=>n?.tiles[Qt(_,y)]??n?.base??0,r=0,a=new Set,o=[];for(let _=0;_<i;_++)for(let y=0;y<Bi;y++){let v=s(y,_);v&&(r++,a.add(v),y%5===2&&_%4===2&&o.push({col:y,row:_,weight:1}))}if(r&&!o.length){let _=Number(Object.keys(n.tiles).find(y=>n.tiles[+y]>0));Number.isFinite(_)&&o.push({col:_%Bi,row:Math.floor(_/Bi),weight:1})}let c=r?Math.min(16,Math.ceil(12*r/(Bi*i))+Math.min(4,(a.size-1)*2)):0,l=_=>{let y=t.filter(v=>Math.floor(v.kind/3)===_);return Math.min(18,new Set(y.map(v=>v.kind)).size*4+Math.min(6,y.length*2))},u=l(0),p=l(1),h=l(2),m=t.filter(_=>_.kind>=6),g=t.filter(_=>_.kind<3),x=0;for(let _ of t){if(xs(_.kind))continue;let y=(_.kind<3?m:g).some(v=>(_.col-v.col)**2+(_.row-v.row)**2<=16);y&&_.kind<3&&x++,o.push({col:_.col,row:_.row,weight:3+(y?5:0)+(s(_.col,_.row)?1:0)})}let d=Math.min(30,Math.min(x,m.length)*8+(p&&h&&u?6:0));return{score:c+u+p+h+d,flooring:c,greenery:u,comfort:p,lighting:h,harmony:d,spots:o}}function _l(n){let e=Array.from({length:bn(n.rank??1)},(i,s)=>md(n.rooms?.[s],n.rank)),t=e.reduce((i,s)=>i+s.score,0);return{rooms:e,points:t,..._h(t)}}var gd=[[30,24,14,0,4,19,0,9,0,0,0,0],[14,18,16,19,0,0,9,0,5,19,0,0],[0,0,0,25,0,23,0,13,0,24,10,5]],vl=[180,220,285,235,400,245,360,350,400,290,365,400,...Bn.map(n=>n.points)],s_=gd.map((n,e)=>Jn.flatMap((t,i)=>t.zones.includes(e)?[[i,n[i]??Bn[i-12].weight,vl[i]]]:[]));function xd(n,e=0){let t=vl[At(n)]>=350?12:0,i=n>=Ut?16:0,s=e>=640?6+Math.floor((e-640)/20):0;return{species:t,colour:i,grade:s,points:t+i+s}}function Sh(n){let e=new Set,t=(n.exhibits??[]).map(i=>{let s=0,r=i.residents.map((o,c)=>{e.add(At(o));let l=i.scores?.[c]??0,u=xd(o,l);return s+=u.points,{id:o,score:l,slot:c,...u}}),a=r.filter(o=>o.points>0).sort((o,c)=>c.points-o.points||c.score-o.score)[0];return{power:s,star:a,fish:r}});return{tanks:t,appeal:t.reduce((i,s)=>i+s.power,0),stockBonus:yh(t.reduce((i,s)=>i+s.fish.length,0)),diversity:mh(e.size)}}var io=class{constructor(e){this.save=e;this.display=Sh(e),this.decor=_l(e),e.decorBuzz=Math.min(ml,e.decorBuzz??0),e.scenePhotos??=0,e.rests??=0,e.decorIncome??=0,e.press??=0,e.premium??=0,e.starPhotos??=0}save;display;decor;decorFade=0;fade=0;refreshDecor(){this.decor=_l(this.save),this.decor.points||(this.save.decorBuzz=0,this.decorFade=0)}get decorHeat(){return this.save.decorBuzz??0}get decorExtra(){return this.decor.fee+this.premium-pl(this.display.appeal+this.buzz)}snapScene(){this.save.scenePhotos++,this.save.decorBuzz=Math.min(ml,this.decorHeat+1)}refresh(){this.display=Sh(this.save),this.display.appeal||(this.save.press=0,this.fade=0)}power(e){return this.display.tanks[e]?.power??0}get buzz(){return this.save.press??0}get value(){return Math.min(100,this.display.appeal+this.buzz+this.decor.popularity+this.decorHeat)}get premium(){return pl(this.value)}get bonus(){return bh(this.save.rank)}get base(){let e=this.save.tanks.reduce((t,i,s)=>t+(this.save.exhibits?.[s]?.residents.length?i.level:0),0);return 3+gh(e)+this.display.diversity+this.display.stockBonus+this.bonus}get price(){return this.base+this.premium+this.decor.fee}get flow(){return xh(this.value,Kn(this.save.rank))}tick(e){this.decorHeat>0&&(this.decorFade+=e)>=10&&(this.decorFade=0,this.save.decorBuzz=this.decorHeat-1),this.buzz>0&&(this.fade+=e)>=8&&(this.fade=0,this.save.press=this.buzz-1)}photo(e){this.power(e)&&(this.save.starPhotos++,this.save.press=Math.min(15,this.buzz+2))}get report(){return{popularity:this.value,photoBuzz:this.buzz,decor:{fee:this.decor.fee,extra:this.decorExtra,popularity:this.decor.popularity,heat:this.decorHeat,ratings:this.decor.rooms.map(e=>e.score)},basePrice:this.base,premium:this.premium,flow:this.flow,...this.display}}};function wh(n){return 108+n%5*21}function Th(n,e,t){return{id:n,x:e,z:t,phase:"queue",age:0,look:0,cell:-1,path:[],target:null,angle:-Math.PI/2,distance:0,pace:0,sideX:0,sideZ:0,visited:[],rested:!1}}var Eh=()=>({sold:0,revenue:0,base:0,premium:0,decor:0,photos:0,rests:0,departed:0});function ao(){return{serial:0,lastSale:0,day:"",daily:Eh(),time:0,arrival:0,people:[],rooms:{},flash:0,amount:0}}var Hi=n=>n.phase==="queue"||n.phase==="pay",kn=1/60;function Vi(n,e){n.phase=e,n.age=0}function ro(n,e){let t=e-n.angle;n.angle+=Math.atan2(Math.sin(t),Math.cos(t))*.155}function so(n,e,t=!1){let i=e.x-n.x,s=e.z-n.z,r=Math.hypot(i,s);if(r<.001)return!0;ro(n,Math.atan2(i,s));let a=1.32+n.id%4*.106,o=Math.min(r,kn*a*Math.min(1,n.pace+.086,t?1:Math.sqrt(r*3.6)));return n.x+=o*i/r,n.z+=o*s/r,n.distance+=o,n.pace+=(o/kn/a-n.pace)*.47,r<=o}var oo=class{constructor(e,t,i=!1){this.save=e;this.state=t;this.sample=i;if(this.rep=new io(e),this.floor=or(e,i),!t.serial){let s=this.floor.front;for(let r=0;r<3;r++)t.people.push(Th(++t.serial,-1.46+r*.94,s+1.41));t.arrival=2}}save;state;sample;rep;floor;remainder=0;get count(){return this.state.people.filter(e=>!Hi(e)&&e.phase!=="out").length}advance(e,t){let i=this.state;for(t!==i.day&&(i.day=t,i.daily=Eh()),this.remainder+=e;this.remainder+1e-9>=kn;)this.remainder-=kn,this.tick()}sale(e){let t=this.state,i=this.rep,s=t.daily;e.id>t.lastSale&&(t.lastSale=e.id,t.amount=i.price,t.flash=1.32,s.sold++,s.revenue+=i.price,s.base+=i.base,s.premium+=i.premium,s.decor+=i.decor.fee,this.save.coins+=i.price,this.save.tickets++,this.save.premium+=i.premium,this.save.decorIncome+=i.decorExtra),Vi(e,"enter")}next(e){let{stops:t,seats:i,route:s,exit:r}=this.floor,a=h=>!this.state.people.some(m=>m!==e&&m.target?.cell===h.cell),o=t.filter(h=>a(h)&&!e.visited.includes(h.index)),c=h=>(e.id*137+h.cell*43)%101+Math.min(65,this.rep.power(h.index));o.sort((h,m)=>c(m)-c(h));let l;e.visited.length&&!e.rested&&e.distance*35>=wh(e.id)&&(l=i.filter(a).sort((h,m)=>Math.abs(h.cell-e.cell)-Math.abs(m.cell-e.cell))[0]),!l&&e.visited.length<2+e.id%2&&(l=o[0]),e.target=l??null;let u=new Set(this.state.people.flatMap(h=>h!==e&&h.target?[h.target.cell]:[])),p=l?.cell??r;e.path=s(e.cell,p,u)??s(e.cell,p)??[],Vi(e,l?"walk":"leave")}tick(){let e=this.state,{front:t,entrance:i}=this.floor;e.time+=kn,e.flash=Math.max(0,e.flash-kn),this.rep.tick(kn);let s=e.people.filter(Hi);if((e.arrival-=kn)<=0&&s.length<4&&e.people.length<13+Math.ceil(this.rep.value*.09)+this.floor.last-10){let r=Th(++e.serial,2.5,t+1.41);e.people.push(r),s.push(r),e.arrival=fh(this.save.wing??0,this.floor.stops.length>3)/this.rep.flow}for(let r of e.people){r.age+=kn;let a=r.distance;switch(r.phase){case"queue":{let l=s.indexOf(r);so(r,{x:-1.46+l*.94,z:t+1.41})&&l===0&&Vi(r,"pay");break}case"pay":ro(r,-Math.PI/2),r.age>=1.65/this.rep.flow&&this.sale(r);break;case"enter":so(r,xl(i))&&(r.cell=i,this.next(r));break;case"leave":case"walk":r.path.length?so(r,xl(r.path[0]),r.path.length>1)&&(r.cell=r.path.shift()):r.target?r.target.seat?(this.save.rests++,e.daily.rests++,r.rested=!0,Vi(r,"rest")):(r.visited.push(r.target.index),Vi(r,"watch")):Vi(r,"out");break;case"watch":ro(r,r.target.angle),r.age>2+r.id%3*.54&&((r.id+r.visited.length)%3||this.rep.power(r.target.index)?Vi(r,"photo"):this.next(r));break;case"photo":r.age>=.68&&r.age<.68+kn&&(e.daily.photos++,this.save.photos++,this.rep.photo(r.target.index)),r.age>1.5&&this.next(r);break;case"rest":ro(r,r.target.angle),r.age>=4.2&&this.next(r);break;case"out":so(r,{x:3.66,z:t+2.86})&&(e.daily.departed++,r.cell=-2);break}a===r.distance&&(r.pace*=.78),r.look=(r.look??0)*.92+(r.phase==="watch"||r.phase==="photo"?.08:0);let o=0,c=0;if(r.pace>.1&&!Hi(r))for(let l of e.people){if(l===r)continue;let u=r.x-l.x,p=r.z-l.z,h=Math.hypot(u,p);if(h>1.23)continue;let m=Math.sin(r.angle),g=Math.cos(r.angle),x=u*g-p*m,d=Math.max(0,1-Math.abs(x)/.65)*Math.min(1,(1.23-h)*1.65);o+=g*d,c-=m*d}r.sideX+=.14*(.24*Math.tanh(o*1.6)-r.sideX),r.sideZ+=.14*(.24*Math.tanh(c*1.6)-r.sideZ)}e.people=e.people.filter(r=>r.cell!==-2)}};function Ah(){let{save:n}=no(JSON.stringify({rank:1,wide:!0,catalogSize:48,coins:36,stock:Array(192).fill(0),tanks:[{col:5,row:6,level:3},{col:23,row:6,level:3}],exhibits:[{residents:[0,1,0,1,0],scores:[870,630,0,0,0]},{residents:[33,33,33,33,33],scores:[940,0,0,0,0]}]}));return n.individuals=n.individuals?.slice(0,10),{format:"sea3d-1",save:n,sample:!0,shift:ao()}}function Ch(n){let e=no(n);for(let t=0;t<bn(e.save.rank);t++)or({...e.save,wing:t},!1);return{...e,record:{format:"sea3d-1",save:e.save,shift:ao(),sample:!1}}}function ar(n){let e=JSON.parse(n);if(e?.format!=="sea3d-1"||typeof e.sample!="boolean")throw Error("3D \u5B58\u6863\u7248\u672C\u4E0D\u517C\u5BB9");let{save:t}=no(JSON.stringify(e.save)),i=e.shift;if(!i||!Array.isArray(i.people)||!i.rooms||!i.daily||!Number.isSafeInteger(i.serial)||!Number.isSafeInteger(i.lastSale)||!Number.isFinite(i.time)||i.lastSale>i.serial)throw Error("\u8425\u4E1A\u6570\u636E\u635F\u574F");if(![i.time,i.arrival,i.amount,i.flash].every(Number.isFinite)||!Object.keys(ao().daily).every(s=>Number.isSafeInteger(i.daily[s]))||!Object.values(i.rooms).every(Array.isArray))throw Error("\u8425\u4E1A\u7EDF\u8BA1\u5F02\u5E38");if(e.sample&&(t.tanks.length!==2||t.rank!==1))throw Error("\u793A\u4F8B\u9986\u5E03\u5C40\u5F02\u5E38");for(let s=0;s<bn(t.rank);s++)or({...t,wing:s},e.sample);for(let s of[...i.people,...Object.values(i.rooms).flat()])if(s.sideX??=0,s.sideZ??=0,![s.sideX,s.sideZ,s.x,s.z,s.id,s.age,s.angle,s.distance].every(Number.isFinite)||!Array.isArray(s.path)||!Array.isArray(s.visited)||!["queue","pay","watch","photo","rest","walk","leave","out","enter"].includes(s.phase)||["watch","photo","rest"].includes(s.phase)&&!s.target)throw Error("\u6E38\u5BA2\u8BB0\u5F55\u65E0\u6548");return{...e,save:t}}var di="seabreeze-3d-v1",Rh=()=>localStorage.getItem("seabreeze-v1"),lo=class{record=Ah();error="";previous=null;invalid=!1;constructor(){try{this.previous=localStorage.getItem(di),this.previous&&(this.record=ar(this.previous))}catch{this.invalid=!0,this.error="\u65E0\u6CD5\u8BFB\u53D6 3D \u8FDB\u5EA6\uFF0C\u5F53\u524D\u4E3A\u793A\u4F8B\u9884\u89C8\u3002\u53EF\u5C1D\u8BD5\u6062\u590D\u5907\u4EFD\u3002"}}backup(){let e=localStorage.getItem(di+".bak");if(!e)throw Error("\u8FD8\u6CA1\u6709\u53EF\u6062\u590D\u7684\u5907\u4EFD");return ar(e)}alternate(){let e=localStorage.getItem(di+(this.record.sample?".mine":".demo"));if(e)return ar(e);if(!this.record.sample)return Ah();throw Error("\u8BF7\u5148\u5BFC\u5165\u4F60\u7684\u9986\u85CF")}write(e=this.record){try{if(this.invalid&&e===this.record)return!1;if(localStorage.getItem(di)!==this.previous)throw Error("\u5176\u4ED6\u9875\u9762\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u7EE7\u7EED");let t=JSON.stringify(e);return t!==this.previous&&(this.previous&&!this.invalid&&(e!==this.record&&this.record.sample!==e.sample&&localStorage.setItem(di+(this.record.sample?".demo":".mine"),JSON.stringify(this.record)),(e!==this.record||!localStorage.getItem(di+".bak"))&&localStorage.setItem(di+".bak",e===this.record?this.previous:JSON.stringify(this.record))),localStorage.setItem(di,t),this.previous=t),this.invalid=!1,this.error="",this.record=e,!0}catch(t){return this.error="\u4FDD\u5B58\u5931\u8D25\uFF0C\u53EF\u91CD\u8BD5\u6216\u5BFC\u51FA\u3002"+String(t),!1}}switchWing(e){let t=structuredClone(this.record),i=t.shift;return i.rooms[t.save.wing]=i.people.filter(s=>!Hi(s)),t.save.wing=e,i.people=i.rooms[e]??[],delete i.rooms[e],i.arrival=0,this.write(t)}};function Ih(n){let e=document.createElement("a"),t=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));e.href=t,e.download="\u6211\u7684\u6C34\u65CF\u4E16\u754C-3D.json",e.click(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}var Qh=0,Jl=1,eu=2;var $l=1,tu=2,Hn=3,En=0,Ft=1,Vt=2,oi=0,Mi=1,Vs=2,Kl=3,jl=4,nu=5,Si=100,iu=101,su=102,ru=103,ou=104,au=200,lu=201,cu=202,hu=203,Po=204,Lo=205,uu=206,fu=207,du=208,pu=209,mu=210,gu=211,xu=212,_u=213,vu=214,ea=0,ta=1,na=2,Zi=3,ia=4,sa=5,ra=6,oa=7,Ql=0,yu=1,bu=2,ai=0,Mu=1,Su=2,wu=3,Tu=4,Eu=5,Au=6,Cu=7;var ec=300,es=301,ts=302,aa=303,la=304,Lr=306,Ls=1e3,bi=1001,Do=1002,kt=1003,Ru=1004;var Dr=1005;var Xt=1006,ca=1007;var Ri=1008;var Gn=1009,tc=1010,nc=1011,Hs=1012,ha=1013,Ii=1014,Wn=1015,Gs=1016,ua=1017,fa=1018,Ws=1020,ic=35902,sc=35899,rc=1021,oc=1022,mn=1023,Ds=1026,Xs=1027,ac=1028,da=1029,lc=1030,pa=1031;var ma=1033,Ur=33776,Nr=33777,Fr=33778,Or=33779,ga=35840,xa=35841,_a=35842,va=35843,ya=36196,ba=37492,Ma=37496,Sa=37808,wa=37809,Ta=37810,Ea=37811,Aa=37812,Ca=37813,Ra=37814,Ia=37815,Pa=37816,La=37817,Da=37818,Ua=37819,Na=37820,Fa=37821,Oa=36492,Ba=36494,ka=36495,za=36283,Va=36284,Ha=36285,Ga=36286;var pr=2300,Uo=2301,Io=2302,Vl=2400,Hl=2401,Gl=2402;var Iu=3200,Pu=3201;var Lu=0,Du=1,li="",Nt="srgb",Ji="srgb-linear",mr="linear",it="srgb";var Yi=7680;var Wl=519,Uu=512,Nu=513,Fu=514,cc=515,Ou=516,Bu=517,ku=518,zu=519,Xl=35044;var hc="300 es",Tn=2e3,gr=2001;var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,fr=Math.PI/180,Us=180/Math.PI;function qs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function uc(n,e){return(n%e+e)%e}function _d(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function vd(n,e,t){return n!==e?(t-n)/(e-n):0}function dr(n,e,t){return(1-t)*n+t*e}function yd(n,e,t,i){return dr(n,e,1-Math.exp(-t*i))}function bd(n,e=1){return e-Math.abs(uc(n,e*2)-e)}function Md(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Td(n,e){return n+Math.random()*(e-n)}function Ed(n){return n*(.5-Math.random())}function Ad(n){n!==void 0&&(Ph=n);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cd(n){return n*fr}function Rd(n){return n*Us}function Id(n){return(n&n-1)===0&&n!==0}function Pd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ld(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dd(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),p=r((e-i)/2),h=a((e-i)/2),m=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*p,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*p,o*l);break;case"ZXZ":n.set(c*p,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*m,o*l);break;case"YXY":n.set(c*m,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*m,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Is(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fc={DEG2RAD:fr,RAD2DEG:Us,generateUUID:qs,clamp:qe,euclideanModulo:uc,mapLinear:_d,inverseLerp:vd,lerp:dr,damp:yd,pingpong:bd,smoothstep:Md,smootherstep:Sd,randInt:wd,randFloat:Td,randFloatSpread:Ed,seededRandom:Ad,degToRad:Cd,radToDeg:Rd,isPowerOfTwo:Id,ceilPowerOfTwo:Pd,floorPowerOfTwo:Ld,setQuaternionFromProperEuler:Dd,normalize:Wt,denormalize:Is},ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],p=i[s+3],h=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p;return}if(o===1){e[t+0]=h,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(p!==x||c!==h||l!==m||u!==g){let d=1-o,f=c*h+l*m+u*g+p*x,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let S=Math.sqrt(y),w=Math.atan2(S,f*_);d=Math.sin(d*w)/S,o=Math.sin(o*w)/S}let v=o*_;if(c=c*d+h*v,l=l*d+m*v,u=u*d+g*v,p=p*d+x*v,d===1-o){let S=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=S,l*=S,u*=S,p*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],p=r[a],h=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+u*p+c*m-l*h,e[t+1]=c*g+u*h+l*p-o*m,e[t+2]=l*g+u*m+o*h-c*p,e[t+3]=u*g-o*p-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),p=o(r/2),h=c(i/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*p+l*m*g,this._y=l*m*p-h*u*g,this._z=l*u*g+h*m*p,this._w=l*u*p-h*m*g;break;case"YXZ":this._x=h*u*p+l*m*g,this._y=l*m*p-h*u*g,this._z=l*u*g-h*m*p,this._w=l*u*p+h*m*g;break;case"ZXY":this._x=h*u*p-l*m*g,this._y=l*m*p+h*u*g,this._z=l*u*g+h*m*p,this._w=l*u*p-h*m*g;break;case"ZYX":this._x=h*u*p-l*m*g,this._y=l*m*p+h*u*g,this._z=l*u*g-h*m*p,this._w=l*u*p+h*m*g;break;case"YZX":this._x=h*u*p+l*m*g,this._y=l*m*p+h*u*g,this._z=l*u*g-h*m*p,this._w=l*u*p-h*m*g;break;case"XZY":this._x=h*u*p-l*m*g,this._y=l*m*p-h*u*g,this._z=l*u*g+h*m*p,this._w=l*u*p+h*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],p=t[10],h=i+o+p;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>p){let m=2*Math.sqrt(1+i-o-p);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>p){let m=2*Math.sqrt(1+o-i-p);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+p-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),p=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*p+this._w*h,this._x=i*p+this._x*h,this._y=s*p+this._y*h,this._z=r*p+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+c*l+a*p-o*u,this.y=i+c*u+o*l-r*p,this.z=s+c*p+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new V,Lh=new ri,Oe=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],p=i[7],h=i[2],m=i[5],g=i[8],x=s[0],d=s[3],f=s[6],_=s[1],y=s[4],v=s[7],S=s[2],w=s[5],C=s[8];return r[0]=a*x+o*_+c*S,r[3]=a*d+o*y+c*w,r[6]=a*f+o*v+c*C,r[1]=l*x+u*_+p*S,r[4]=l*d+u*y+p*w,r[7]=l*f+u*v+p*C,r[2]=h*x+m*_+g*S,r[5]=h*d+m*y+g*w,r[8]=h*f+m*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],p=u*a-o*l,h=o*c-u*r,m=l*r-a*c,g=t*p+i*h+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=p*x,e[1]=(s*l-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bl.makeScale(e,t)),this}rotate(e){return this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new Oe;function dc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vu(){let n=xr("canvas");return n.style.display="block",n}var Dh={};function Ns(n){n in Dh||(Dh[n]=!0,console.warn(n))}function Hu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Uh=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let n={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ji]:{primaries:e,whitePoint:i,transfer:mr,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}var Ke=Ud();function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _s,No=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_s===void 0&&(_s=xr("canvas")),_s.width=e.width,_s.height=e.height;let s=_s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ii(t[i]/255)*255):t[i]=ii(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nd=0,Fs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ml(s[a].image)):r.push(Ml(s[a]))}else r=Ml(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?No.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fd=0,Sl=new V,qt=class n extends si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=bi,s=bi,r=Xt,a=Ri,o=mn,c=Gn,l=n.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=qs(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=ec;qt.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],p=c[8],h=c[1],m=c[5],g=c[9],x=c[2],d=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+x)<.1&&Math.abs(g+d)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(m+1)/2,S=(f+1)/2,w=(u+h)/4,C=(p+x)/4,R=(g+d)/4;return y>v&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=C/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=R/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=C/r,s=R/r),this.set(i,s,r,t),this}let _=Math.sqrt((d-g)*(d-g)+(p-x)*(p-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(p-x)/_,this.z=(h-u)/_,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new qt(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Fo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_r=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),co.copy(i.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),ho.subVectors(this.max,lr),vs.subVectors(e.a,lr),ys.subVectors(e.b,lr),bs.subVectors(e.c,lr),pi.subVectors(ys,vs),mi.subVectors(bs,ys),Gi.subVectors(vs,bs);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Gi.z,Gi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Gi.z,0,-Gi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Gi.y,Gi.x,0];return!wl(t,vs,ys,bs,ho)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,vs,ys,bs,ho))?!1:(uo.crossVectors(pi,mi),t=[uo.x,uo.y,uo.z],wl(t,vs,ys,bs,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new V,new V,new V,new V,new V,new V,new V,new V],Mn=new V,co=new wi,vs=new V,ys=new V,bs=new V,pi=new V,mi=new V,Gi=new V,lr=new V,ho=new V,uo=new V,Wi=new V;function wl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Wi.fromArray(n,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),c=e.dot(Wi),l=t.dot(Wi),u=i.dot(Wi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Od=new wi,cr=new V,Tl=new V,$i=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Od.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Tl)),this.expandByPoint(cr.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qn=new V,El=new V,fo=new V,gi=new V,Al=new V,po=new V,Cl=new V,Os=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){El.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(El);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fo),o=gi.dot(this.direction),c=-gi.dot(fo),l=gi.lengthSq(),u=Math.abs(1-a*a),p,h,m,g;if(u>0)if(p=a*c-o,h=a*o-c,g=r*u,p>=0)if(h>=-g)if(h<=g){let x=1/u;p*=x,h*=x,m=p*(p+a*h+2*o)+h*(a*p+h+2*c)+l}else h=r,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*c)+l;else h=-r,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*c)+l;else h<=-g?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-c),r),m=-p*p+h*(h+2*c)+l):h<=g?(p=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-c),r),m=-p*p+h*(h+2*c)+l);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(El).addScaledVector(fo,h),m}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let i=Qn.dot(this.direction),s=Qn.dot(Qn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,i,s,r){Al.subVectors(t,e),po.subVectors(i,e),Cl.crossVectors(Al,po);let a=this.direction.dot(Cl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,e);let c=o*this.direction.dot(po.crossVectors(gi,po));if(c<0)return null;let l=o*this.direction.dot(Al.cross(gi));if(l<0||c+l>a)return null;let u=-o*gi.dot(Cl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class n{constructor(e,t,i,s,r,a,o,c,l,u,p,h,m,g,x,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,p,h,m,g,x,d)}set(e,t,i,s,r,a,o,c,l,u,p,h,m,g,x,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=p,f[14]=h,f[3]=m,f[7]=g,f[11]=x,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),a=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*p,g=o*u,x=o*p;t[0]=c*u,t[4]=-c*p,t[8]=l,t[1]=m+g*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,m=c*p,g=l*u,x=l*p;t[0]=h+x*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,m=c*p,g=l*u,x=l*p;t[0]=h-x*o,t[4]=-a*p,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,m=a*p,g=o*u,x=o*p;t[0]=c*u,t[4]=g*l-m,t[8]=h*l+x,t[1]=c*p,t[5]=x*l+h,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-h*p,t[8]=g*p+m,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*p+g,t[10]=h-x*p}else if(e.order==="XZY"){let h=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-p,t[8]=l*u,t[1]=h*p+x,t[5]=a*u,t[9]=m*p-g,t[2]=g*p-m,t[6]=o*u,t[10]=x*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bd,e,kd)}lookAt(e,t,i){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),xi.crossVectors(i,rn),xi.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),xi.crossVectors(i,rn)),xi.normalize(),mo.crossVectors(rn,xi),s[0]=xi.x,s[4]=mo.x,s[8]=rn.x,s[1]=xi.y,s[5]=mo.y,s[9]=rn.y,s[2]=xi.z,s[6]=mo.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],p=i[5],h=i[9],m=i[13],g=i[2],x=i[6],d=i[10],f=i[14],_=i[3],y=i[7],v=i[11],S=i[15],w=s[0],C=s[4],R=s[8],b=s[12],M=s[1],A=s[5],P=s[9],F=s[13],D=s[2],H=s[6],G=s[10],N=s[14],O=s[3],$=s[7],ae=s[11],me=s[15];return r[0]=a*w+o*M+c*D+l*O,r[4]=a*C+o*A+c*H+l*$,r[8]=a*R+o*P+c*G+l*ae,r[12]=a*b+o*F+c*N+l*me,r[1]=u*w+p*M+h*D+m*O,r[5]=u*C+p*A+h*H+m*$,r[9]=u*R+p*P+h*G+m*ae,r[13]=u*b+p*F+h*N+m*me,r[2]=g*w+x*M+d*D+f*O,r[6]=g*C+x*A+d*H+f*$,r[10]=g*R+x*P+d*G+f*ae,r[14]=g*b+x*F+d*N+f*me,r[3]=_*w+y*M+v*D+S*O,r[7]=_*C+y*A+v*H+S*$,r[11]=_*R+y*P+v*G+S*ae,r[15]=_*b+y*F+v*N+S*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],p=e[6],h=e[10],m=e[14],g=e[3],x=e[7],d=e[11],f=e[15];return g*(+r*c*p-s*l*p-r*o*h+i*l*h+s*o*m-i*c*m)+x*(+t*c*m-t*l*h+r*a*h-s*a*m+s*l*u-r*c*u)+d*(+t*l*p-t*o*m-r*a*p+i*a*m+r*o*u-i*l*u)+f*(-s*o*u-t*c*p+t*o*h+s*a*p-i*a*h+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],p=e[9],h=e[10],m=e[11],g=e[12],x=e[13],d=e[14],f=e[15],_=p*d*l-x*h*l+x*c*m-o*d*m-p*c*f+o*h*f,y=g*h*l-u*d*l-g*c*m+a*d*m+u*c*f-a*h*f,v=u*x*l-g*p*l+g*o*m-a*x*m-u*o*f+a*p*f,S=g*p*c-u*x*c-g*o*h+a*x*h+u*o*d-a*p*d,w=t*_+i*y+s*v+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=_*C,e[1]=(x*h*r-p*d*r-x*s*m+i*d*m+p*s*f-i*h*f)*C,e[2]=(o*d*r-x*c*r+x*s*l-i*d*l-o*s*f+i*c*f)*C,e[3]=(p*c*r-o*h*r-p*s*l+i*h*l+o*s*m-i*c*m)*C,e[4]=y*C,e[5]=(u*d*r-g*h*r+g*s*m-t*d*m-u*s*f+t*h*f)*C,e[6]=(g*c*r-a*d*r-g*s*l+t*d*l+a*s*f-t*c*f)*C,e[7]=(a*h*r-u*c*r+u*s*l-t*h*l-a*s*m+t*c*m)*C,e[8]=v*C,e[9]=(g*p*r-u*x*r-g*i*m+t*x*m+u*i*f-t*p*f)*C,e[10]=(a*x*r-g*o*r+g*i*l-t*x*l-a*i*f+t*o*f)*C,e[11]=(u*o*r-a*p*r-u*i*l+t*p*l+a*i*m-t*o*m)*C,e[12]=S*C,e[13]=(u*x*s-g*p*s+g*i*h-t*x*h-u*i*d+t*p*d)*C,e[14]=(g*o*s-a*x*s-g*i*c+t*x*c+a*i*d-t*o*d)*C,e[15]=(a*p*s-u*o*s+u*i*c-t*p*c-a*i*h+t*o*h)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,p=o+o,h=r*l,m=r*u,g=r*p,x=a*u,d=a*p,f=o*p,_=c*l,y=c*u,v=c*p,S=i.x,w=i.y,C=i.z;return s[0]=(1-(x+f))*S,s[1]=(m+v)*S,s[2]=(g-y)*S,s[3]=0,s[4]=(m-v)*w,s[5]=(1-(h+f))*w,s[6]=(d+_)*w,s[7]=0,s[8]=(g+y)*C,s[9]=(d-_)*C,s[10]=(1-(h+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),a=Ms.set(s[4],s[5],s[6]).length(),o=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);let l=1/r,u=1/a,p=1/o;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=p,Sn.elements[9]*=p,Sn.elements[10]*=p,t.setFromRotationMatrix(Sn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Tn,c=!1){let l=this.elements,u=2*r/(t-e),p=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Tn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===gr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Tn,c=!1){let l=this.elements,u=2/(t-e),p=2/(i-s),h=-(t+e)/(t-e),m=-(i+s)/(i-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Tn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===gr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ms=new V,Sn=new yt,Bd=new V(0,0,0),kd=new V(1,1,1),xi=new V,mo=new V,rn=new V,Fh=new yt,Oh=new ri,Vn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],p=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zd=0,Bh=new V,Ss=new ri,ei=new yt,go=new V,hr=new V,Vd=new V,Hd=new ri,kh=new V(1,0,0),zh=new V(0,1,0),Vh=new V(0,0,1),Hh={type:"added"},Gd={type:"removed"},ws={type:"childadded",child:null},Rl={type:"childremoved",child:null},ln=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Vn,i=new ri,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Oe}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(Vh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(Vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?go.copy(e):go.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(hr,go,this.up):ei.lookAt(go,hr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ei),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hh),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gd),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hh),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,Vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Hd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ln.DEFAULT_UP=new V(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new V,ti=new V,Il=new V,ni=new V,Ts=new V,Es=new V,Gh=new V,Pl=new V,Ll=new V,Dl=new V,Ul=new ct,Nl=new ct,Fl=new ct,yi=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wn.subVectors(e,t),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wn.subVectors(s,t),ti.subVectors(i,t),Il.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(ti),c=wn.dot(Il),l=ti.dot(ti),u=ti.dot(Il),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,m=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(a,ni.y),c.addScaledVector(o,ni.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ul.setScalar(0),Nl.setScalar(0),Fl.setScalar(0),Ul.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,i),Fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Fl,r.z),a}static isFrontFacing(e,t,i,s){return wn.subVectors(i,t),ti.subVectors(e,t),wn.cross(ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),wn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,i),Es.subVectors(r,i),Pl.subVectors(e,i);let c=Ts.dot(Pl),l=Es.dot(Pl);if(c<=0&&l<=0)return t.copy(i);Ll.subVectors(e,s);let u=Ts.dot(Ll),p=Es.dot(Ll);if(u>=0&&p<=u)return t.copy(s);let h=c*p-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Ts,a);Dl.subVectors(e,r);let m=Ts.dot(Dl),g=Es.dot(Dl);if(g>=0&&m<=g)return t.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Es,o);let d=u*g-m*p;if(d<=0&&p-u>=0&&m-g>=0)return Gh.subVectors(r,s),o=(p-u)/(p-u+(m-g)),t.copy(s).addScaledVector(Gh,o);let f=1/(d+x+h);return a=x*f,o=h*f,t.copy(i).addScaledVector(Ts,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},xo={h:0,s:0,l:0};function Ol(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ke.workingColorSpace){if(e=uc(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ol(a,r,e+1/3),this.g=Ol(a,r,e),this.b=Ol(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Nt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=Gu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return Ke.workingToColorSpace(Bt.copy(this),e),Math.round(qe(Bt.r*255,0,255))*65536+Math.round(qe(Bt.g*255,0,255))*256+Math.round(qe(Bt.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Bt.copy(this),t);let i=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=u<=.5?p/(a+o):p/(2-a-o),a){case i:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-i)/p+2;break;case r:c=(i-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Nt){Ke.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,i=Bt.g,s=Bt.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(xo);let i=dr(_i.h,xo.h,t),s=dr(_i.s,xo.s,t),r=dr(_i.l,xo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new Ye;Ye.NAMES=Gu;var Wd=0,Ti=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Mi,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Lo,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(i.blending=this.blending),this.side!==En&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Po&&(i.blendSrc=this.blendSrc),this.blendDst!==Lo&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},An=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new V,_o=new ze,Xd=0,an=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Is(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Is(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Is(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xl&&(e.usage=this.usage),e}};var vr=class extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yr=class extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}},qd=0,fn=new yt,Bl=new ln,As=new V,on=new wi,ur=new wi,Dt=new V,Yt=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dc(e)?yr:vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Oe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,i){return fn.makeTranslation(e,t,i),this.applyMatrix4(fn),this}scale(e,t,i){return fn.makeScale(e,t,i),this.applyMatrix4(fn),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(on.min,ur.min),on.expandByPoint(Dt),Dt.addVectors(on.max,ur.max),on.expandByPoint(Dt)):(on.expandByPoint(ur.min),on.expandByPoint(ur.max))}on.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Dt.fromBufferAttribute(o,l),c&&(As.fromBufferAttribute(e,l),Dt.add(As)),s=Math.max(s,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new V,c[R]=new V;let l=new V,u=new V,p=new V,h=new ze,m=new ze,g=new ze,x=new V,d=new V;function f(R,b,M){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),p.fromBufferAttribute(i,M),h.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(l),p.sub(l),m.sub(h),g.sub(h);let A=1/(m.x*g.y-g.x*m.y);isFinite(A)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(p,-m.y).multiplyScalar(A),d.copy(p).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(A),o[R].add(x),o[b].add(x),o[M].add(x),c[R].add(d),c[b].add(d),c[M].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,b=_.length;R<b;++R){let M=_[R],A=M.start,P=M.count;for(let F=A,D=A+P;F<D;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new V,v=new V,S=new V,w=new V;function C(R){S.fromBufferAttribute(s,R),w.copy(S);let b=o[R];y.copy(b),y.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(w,b);let A=v.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,A)}for(let R=0,b=_.length;R<b;++R){let M=_[R],A=M.start,P=M.count;for(let F=A,D=A+P;F<D;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,u=new V,p=new V;if(e)for(let h=0,m=e.count;h<m;h+=3){let g=e.getX(h+0),x=e.getX(h+1),d=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,d),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,p=o.normalized,h=new l.constructor(c.length*u),m=0,g=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*u;for(let f=0;f<u;f++)h[g++]=l[m++]}return new an(h,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,p=l.length;u<p;u++){let h=l[u],m=e(h,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){let m=l[p];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],p=r[l];for(let h=0,m=p.length;h<m;h++)u.push(p[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wh=new yt,Xi=new Os,vo=new $i,Xh=new V,yo=new V,bo=new V,Mo=new V,kl=new V,So=new V,qh=new V,wo=new V,tt=class extends ln{constructor(e=new Yt,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],p=r[c];u!==0&&(kl.fromBufferAttribute(p,e),a?So.addScaledVector(kl,u):So.addScaledVector(kl.sub(t),u))}t.add(So)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(vo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(vo,Xh)===null||Xi.origin.distanceToSquared(Xh)>(e.far-e.near)**2))&&(Wh.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Wh),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let d=h[g],f=a[d.materialIndex],_=Math.max(d.start,m.start),y=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,S=y;v<S;v+=3){let w=o.getX(v),C=o.getX(v+1),R=o.getX(v+2);s=To(this,f,e,i,l,u,p,w,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=g,f=x;d<f;d+=3){let _=o.getX(d),y=o.getX(d+1),v=o.getX(d+2);s=To(this,a,e,i,l,u,p,_,y,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let d=h[g],f=a[d.materialIndex],_=Math.max(d.start,m.start),y=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,S=y;v<S;v+=3){let w=v,C=v+1,R=v+2;s=To(this,f,e,i,l,u,p,w,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let d=g,f=x;d<f;d+=3){let _=d,y=d+1,v=d+2;s=To(this,a,e,i,l,u,p,_,y,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Yd(n,e,t,i,s,r,a,o){let c;if(e.side===Ft?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===En,o),c===null)return null;wo.copy(o),wo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(wo);return l<t.near||l>t.far?null:{distance:l,point:wo.clone(),object:n}}function To(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,yo),n.getVertexPosition(c,bo),n.getVertexPosition(l,Mo);let u=Yd(n,e,t,i,yo,bo,Mo,qh);if(u){let p=new V;yi.getBarycoord(qh,yo,bo,Mo,p),s&&(u.uv=yi.getInterpolatedAttribute(s,o,c,l,p,new ze)),r&&(u.uv1=yi.getInterpolatedAttribute(r,o,c,l,p,new ze)),a&&(u.normal=yi.getInterpolatedAttribute(a,o,c,l,p,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new V,materialIndex:0};yi.getNormal(yo,bo,Mo,h.normal),u.face=h,u.barycoord=p}return u}var Ei=class n extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],p=[],h=0,m=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(p,2));function g(x,d,f,_,y,v,S,w,C,R,b){let M=v/C,A=S/R,P=v/2,F=S/2,D=w/2,H=C+1,G=R+1,N=0,O=0,$=new V;for(let ae=0;ae<G;ae++){let me=ae*A-F;for(let ge=0;ge<H;ge++){let Je=ge*M-P;$[x]=Je*_,$[d]=me*y,$[f]=D,l.push($.x,$.y,$.z),$[x]=0,$[d]=0,$[f]=w>0?1:-1,u.push($.x,$.y,$.z),p.push(ge/C),p.push(1-ae/R),N+=1}}for(let ae=0;ae<R;ae++)for(let me=0;me<C;me++){let ge=h+me+H*ae,Je=h+me+H*(ae+1),Qe=h+(me+1)+H*(ae+1),Be=h+(me+1)+H*ae;c.push(ge,Je,Be),c.push(Je,Qe,Be),O+=6}o.addGroup(m,O,b),m+=O,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ht(n){let e={};for(let t=0;t<n.length;t++){let i=ns(n[t]);for(let s in i)e[s]=i[s]}return e}function Zd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Wu={clone:ns,merge:Ht},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=Zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},br=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new V,Yh=new ze,Zh=new ze,en=class extends br{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Yh,Zh),t.subVectors(Zh,Yh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=-90,Rs=1,Bo=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Cs,Rs,e,t);s.layers=this.layers,this.add(s);let r=new en(Cs,Rs,e,t);r.layers=this.layers,this.add(r);let a=new en(Cs,Rs,e,t);a.layers=this.layers,this.add(a);let o=new en(Cs,Rs,e,t);o.layers=this.layers,this.add(o);let c=new en(Cs,Rs,e,t);c.layers=this.layers,this.add(c);let l=new en(Cs,Rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(p,h,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Mr=class extends qt{constructor(e=[],t=es,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ko=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:oi});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===Ri&&(t.minFilter=Xt),new Bo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},dn=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kd={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,i),f=this._getHandJoint(l,x);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),m=.02,g=.005;l.inputState.pinching&&h>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Sr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ki=class extends qt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=kt,u=kt,p,h){super(null,a,o,c,l,u,s,r,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zl=new V,jd=new V,Qd=new Oe,zn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=zl.subVectors(i,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qd.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new $i,ep=new ze(.5,.5),Eo=new V,wr=class{constructor(e=new zn,t=new zn,i=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Tn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],p=r[5],h=r[6],m=r[7],g=r[8],x=r[9],d=r[10],f=r[11],_=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-a,m-u,f-g,S-_).normalize(),s[1].setComponents(l+a,m+u,f+g,S+_).normalize(),s[2].setComponents(l+o,m+p,f+x,S+y).normalize(),s[3].setComponents(l-o,m-p,f-x,S-y).normalize(),i)s[4].setComponents(c,h,d,v).normalize(),s[5].setComponents(l-c,m-h,f-d,S-v).normalize();else if(s[4].setComponents(l-c,m-h,f-d,S-v).normalize(),t===Tn)s[5].setComponents(l+c,m+h,f+d,S+v).normalize();else if(t===gr)s[5].setComponents(c,h,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=ep.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zo=class extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jh=new yt,ql=new Os,Ao=new $i,Co=new V,Tr=class extends ln{constructor(e=new Yt,t=new zo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;Jh.copy(s).invert(),ql.copy(e.ray).applyMatrix4(Jh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,p=i.attributes.position;if(l!==null){let h=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=h,x=m;g<x;g++){let d=l.getX(g);Co.fromBufferAttribute(p,d),$h(Co,d,c,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let g=h,x=m;g<x;g++)Co.fromBufferAttribute(p,g),$h(Co,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $h(n,e,t,i,s,r,a){let o=ql.distanceSqToPoint(n);if(o<t){let c=new V;ql.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ji=class extends qt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Er=class extends qt{constructor(e,t,i=Ii,s,r,a,o=kt,c=kt,l,u=Ds,p=1){if(u!==Ds&&u!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ar=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Cr=class n extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],h=[],m=[],g=0,x=[],d=i/2,f=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(m,2));function _(){let v=new V,S=new V,w=0,C=(t-e)/i;for(let R=0;R<=r;R++){let b=[],M=R/r,A=M*(t-e)+e;for(let P=0;P<=s;P++){let F=P/s,D=F*c+o,H=Math.sin(D),G=Math.cos(D);S.x=A*H,S.y=-M*i+d,S.z=A*G,p.push(S.x,S.y,S.z),v.set(H,C,G).normalize(),h.push(v.x,v.y,v.z),m.push(F,1-M),b.push(g++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=x[b][R],A=x[b+1][R],P=x[b+1][R+1],F=x[b][R+1];(e>0||b!==0)&&(u.push(M,A,F),w+=3),(t>0||b!==r-1)&&(u.push(A,P,F),w+=3)}l.addGroup(f,w,0),f+=w}function y(v){let S=g,w=new ze,C=new V,R=0,b=v===!0?e:t,M=v===!0?1:-1;for(let P=1;P<=s;P++)p.push(0,d*M,0),h.push(0,M,0),m.push(.5,.5),g++;let A=g;for(let P=0;P<=s;P++){let D=P/s*c+o,H=Math.cos(D),G=Math.sin(D);C.x=b*G,C.y=d*M,C.z=b*H,p.push(C.x,C.y,C.z),h.push(0,M,0),w.x=H*.5+.5,w.y=G*.5*M+.5,m.push(w.x,w.y),g++}for(let P=0;P<s;P++){let F=S+P,D=A+P;v===!0?u.push(D,D+1,F):u.push(D+1,D,F),R+=3}l.addGroup(f,R,v===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vo=class n extends Yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new V,v=new V,S=new V;for(let w=0;w<t.length;w+=3)m(t[w+0],y),m(t[w+1],v),m(t[w+2],S),c(y,v,S,_)}function c(_,y,v,S){let w=S+1,C=[];for(let R=0;R<=w;R++){C[R]=[];let b=_.clone().lerp(v,R/w),M=y.clone().lerp(v,R/w),A=w-R;for(let P=0;P<=A;P++)P===0&&R===w?C[R][P]=b:C[R][P]=b.clone().lerp(M,P/A)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){let M=Math.floor(b/2);b%2===0?(h(C[R][M+1]),h(C[R+1][M]),h(C[R][M])):(h(C[R][M+1]),h(C[R+1][M+1]),h(C[R+1][M]))}}function l(_){let y=new V;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let _=new V;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=d(_)/2/Math.PI+.5,S=f(_)/Math.PI+.5;a.push(v,1-S)}g(),p()}function p(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],S=a[_+4],w=Math.max(y,v,S),C=Math.min(y,v,S);w>.9&&C<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function m(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let _=new V,y=new V,v=new V,S=new V,w=new ze,C=new ze,R=new ze;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),w.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),S.copy(_).add(y).add(v).divideScalar(3);let A=d(S);x(w,M+0,_,A),x(C,M+2,y,A),x(R,M+4,v,A)}}function x(_,y,v,S){S<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=S/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Rr=class n extends Vo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},zt=class n extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,p=e/o,h=t/c,m=[],g=[],x=[],d=[];for(let f=0;f<u;f++){let _=f*h-a;for(let y=0;y<l;y++){let v=y*p-r;g.push(v,-_,0),x.push(0,0,1),d.push(y/o),d.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){let y=_+l*f,v=_+l*(f+1),S=_+1+l*(f+1),w=_+1+l*f;m.push(y,v,w),m.push(v,S,w)}this.setIndex(m),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ho=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Go=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ro(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function tp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wo=class extends Qi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hl:r=e,o=2*t-i;break;case Gl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Hl:a=e,c=2*i-t;break;case Gl:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,m=this._weightNext,g=(i-t)/(s-t),x=g*g,d=x*g,f=-h*d+2*h*x-h*g,_=(1+h)*d+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-m)*d+(1.5+m)*x+.5*g,v=m*d-m*x;for(let S=0;S!==o;++S)r[S]=f*a[u+S]+_*a[l+S]+y*a[c+S]+v*a[p+S];return r}},Xo=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),p=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*p+a[c+h]*u;return r}},qo=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case Uo:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Io}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&tp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Io,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let p=o*i,h=p-i,m=p+i;for(let g=0;g!==i;++g){let x=t[p+g];if(x!==t[h+g]||x!==t[m+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*i,h=a*i;for(let m=0;m!==i;++m)t[h+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Uo;var Ai=class extends cn{constructor(e,t,i){super(e,t,i)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=pr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends cn{constructor(e,t,i,s){super(e,t,i,s)}};Yo.prototype.ValueTypeName="color";var Zo=class extends cn{constructor(e,t,i,s){super(e,t,i,s)}};Zo.prototype.ValueTypeName="number";var Jo=class extends Qi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)ri.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ir=class extends cn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends cn{constructor(e,t,i){super(e,t,i)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=pr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends cn{constructor(e,t,i,s){super(e,t,i,s)}};$o.prototype.ValueTypeName="vector";var Ko=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=l.length;p<h;p+=2){let m=l[p],g=l[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xu=new Ko,jo=class{constructor(e){this.manager=e!==void 0?e:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=class extends br{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qo=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var mc="\\[\\]\\.:\\/",np=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",ip="[^"+mc.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",gc),rp=/(WCOD+)?/.source.replace("WCOD",ip),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),lp=new RegExp("^"+sp+rp+op+ap+"$"),cp=["material","materials","bones","map"],Yl=class{constructor(e,t,i){let s=i||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(np,"")}static parseTrackName(e){let t=lp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Yl;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var Kh=new yt,Pr=class{constructor(e,t,i=0,s=1/0){this.ray=new Os(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(e,t=!0,i=[]){return Zl(e,this,i,t),i.sort(jh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Zl(e[s],this,i,t);return i.sort(jh),i}};function jh(n,e){return n.distance-e.distance}function Zl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Zl(r[a],e,t,!0)}}function xc(n,e,t,i){let s=hp(i);switch(t){case rc:return n*e;case ac:return n*e/s.components*s.byteLength;case da:return n*e/s.components*s.byteLength;case lc:return n*e*2/s.components*s.byteLength;case pa:return n*e*2/s.components*s.byteLength;case oc:return n*e*3/s.components*s.byteLength;case mn:return n*e*4/s.components*s.byteLength;case ma:return n*e*4/s.components*s.byteLength;case Ur:case Nr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Or:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xa:case va:return Math.max(n,16)*Math.max(e,8)/4;case ga:case _a:return Math.max(n,8)*Math.max(e,8)/2;case ya:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Da:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Na:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oa:case Ba:case ka:return Math.ceil(n/4)*Math.ceil(e/4)*16;case za:case Va:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ha:case Ga:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hp(n){switch(n){case Gn:case tc:return{byteLength:1,components:1};case Hs:case nc:case Gs:return{byteLength:2,components:1};case ua:case fa:return{byteLength:2,components:4};case Ii:case ha:case Wn:return{byteLength:4,components:1};case ic:case sc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fp(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,p=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,c,l){let u=c.array,p=c.updateRanges;if(n.bindBuffer(l,o),p.length===0)n.bufferSubData(l,0,u);else{p.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<p.length;m++){let g=p[h],x=p[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,p[h]=x)}p.length=h+1;for(let m=0,g=p.length;m<g;m++){let x=p[m];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`struct PhysicalMaterial {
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
}`,fm=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,y0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,R0=`#define LAMBERT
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
}`,I0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,N0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,k0=`#define TOON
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
}`,z0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:dp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:xp,alphatest_pars_fragment:_p,aomap_fragment:vp,aomap_pars_fragment:yp,batching_pars_vertex:bp,batching_vertex:Mp,begin_vertex:Sp,beginnormal_vertex:wp,bsdfs:Tp,iridescence_fragment:Ep,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Up,color_vertex:Np,common:Fp,cube_uv_reflection_fragment:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:kp,displacementmap_vertex:zp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Hp,colorspace_fragment:Gp,colorspace_pars_fragment:Wp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:rm,envmap_vertex:Jp,fog_vertex:$p,fog_pars_vertex:Kp,fog_fragment:jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:em,lightmap_pars_fragment:tm,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:fm,lights_fragment_maps:dm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:_m,map_fragment:vm,map_pars_fragment:ym,map_particle_fragment:bm,map_particle_pars_fragment:Mm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Tm,morphcolor_vertex:Em,morphnormal_vertex:Am,morphtarget_pars_vertex:Cm,morphtarget_vertex:Rm,normal_fragment_begin:Im,normal_fragment_maps:Pm,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Um,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:km,opaque_fragment:zm,packing:Vm,premultiplied_alpha_fragment:Hm,project_vertex:Gm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Jm,shadowmap_vertex:$m,shadowmask_pars_fragment:Km,skinbase_vertex:jm,skinning_pars_vertex:Qm,skinning_vertex:e0,skinnormal_vertex:t0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:o0,transmission_pars_fragment:a0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:h0,worldpos_vertex:u0,background_vert:f0,background_frag:d0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:x0,depth_vert:_0,depth_frag:v0,distanceRGBA_vert:y0,distanceRGBA_frag:b0,equirect_vert:M0,equirect_frag:S0,linedashed_vert:w0,linedashed_frag:T0,meshbasic_vert:E0,meshbasic_frag:A0,meshlambert_vert:C0,meshlambert_frag:R0,meshmatcap_vert:I0,meshmatcap_frag:P0,meshnormal_vert:L0,meshnormal_frag:D0,meshphong_vert:U0,meshphong_frag:N0,meshphysical_vert:F0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:k0,points_vert:z0,points_frag:V0,shadow_vert:H0,shadow_frag:G0,sprite_vert:W0,sprite_frag:X0},ue={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Xn={basic:{uniforms:Ht([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Ht([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Ht([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Ht([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Ht([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Ht([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Ht([ue.points,ue.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Ht([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Ht([ue.common,ue.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Ht([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Ht([ue.sprite,ue.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Ht([ue.common,ue.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Ht([ue.lights,ue.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Xn.physical={uniforms:Ht([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Wa={r:0,b:0,g:0},is=new Vn,q0=new yt;function Y0(n,e,t,i,s,r,a){let o=new Ye(0),c=r===!0?0:1,l,u,p=null,h=0,m=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,S=g(y);S===null?f(o,c):S&&S.isColor&&(f(S,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(y,v){let S=g(v);S&&(S.isCubeTexture||S.mapping===Lr)?(u===void 0&&(u=new tt(new Ei(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:ns(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),is.copy(v.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(is)),u.material.toneMapped=Ke.getTransfer(S.colorSpace)!==it,(p!==S||h!==S.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,p=S,h=S.version,m=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new tt(new zt(2,2),new dt({name:"BackgroundMaterial",uniforms:ns(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(S.colorSpace)!==it,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||h!==S.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,p=S,h=S.version,m=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,v){y.getRGB(Wa,pc(n)),i.buffers.color.setClear(Wa.r,Wa.g,Wa.b,v,a)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(o,c)},render:x,addToRenderList:d,dispose:_}}function Z0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(M,A,P,F,D){let H=!1,G=p(F,P,A);r!==G&&(r=G,l(r.object)),H=m(M,F,P,D),H&&g(M,F,P,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(M,A,P,F),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function p(M,A,P){let F=P.wireframe===!0,D=i[M.id];D===void 0&&(D={},i[M.id]=D);let H=D[A.id];H===void 0&&(H={},D[A.id]=H);let G=H[F];return G===void 0&&(G=h(c()),H[F]=G),G}function h(M){let A=[],P=[],F=[];for(let D=0;D<t;D++)A[D]=0,P[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:F,object:M,attributes:{},index:null}}function m(M,A,P,F){let D=r.attributes,H=A.attributes,G=0,N=P.getAttributes();for(let O in N)if(N[O].location>=0){let ae=D[O],me=H[O];if(me===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),ae===void 0||ae.attribute!==me||me&&ae.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(M,A,P,F){let D={},H=A.attributes,G=0,N=P.getAttributes();for(let O in N)if(N[O].location>=0){let ae=H[O];ae===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor));let me={};me.attribute=ae,ae&&ae.data&&(me.data=ae.data),D[O]=me,G++}r.attributes=D,r.attributesNum=G,r.index=F}function x(){let M=r.newAttributes;for(let A=0,P=M.length;A<P;A++)M[A]=0}function d(M){f(M,0)}function f(M,A){let P=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;P[M]=1,F[M]===0&&(n.enableVertexAttribArray(M),F[M]=1),D[M]!==A&&(n.vertexAttribDivisor(M,A),D[M]=A)}function _(){let M=r.newAttributes,A=r.enabledAttributes;for(let P=0,F=A.length;P<F;P++)A[P]!==M[P]&&(n.disableVertexAttribArray(P),A[P]=0)}function y(M,A,P,F,D,H,G){G===!0?n.vertexAttribIPointer(M,A,P,D,H):n.vertexAttribPointer(M,A,P,F,D,H)}function v(M,A,P,F){x();let D=F.attributes,H=P.getAttributes(),G=A.defaultAttributeValues;for(let N in H){let O=H[N];if(O.location>=0){let $=D[N];if($===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let ae=$.normalized,me=$.itemSize,ge=e.get($);if(ge===void 0)continue;let Je=ge.buffer,Qe=ge.type,Be=ge.bytesPerElement,Y=Qe===n.INT||Qe===n.UNSIGNED_INT||$.gpuType===ha;if($.isInterleavedBufferAttribute){let j=$.data,xe=j.stride,Ie=$.offset;if(j.isInstancedInterleavedBuffer){for(let ve=0;ve<O.locationSize;ve++)f(O.location+ve,j.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ve=0;ve<O.locationSize;ve++)d(O.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Je);for(let ve=0;ve<O.locationSize;ve++)y(O.location+ve,me/O.locationSize,Qe,ae,xe*Be,(Ie+me/O.locationSize*ve)*Be,Y)}else{if($.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)f(O.location+j,$.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let j=0;j<O.locationSize;j++)d(O.location+j);n.bindBuffer(n.ARRAY_BUFFER,Je);for(let j=0;j<O.locationSize;j++)y(O.location+j,me/O.locationSize,Qe,ae,me*Be,me/O.locationSize*j*Be,Y)}}else if(G!==void 0){let ae=G[N];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(O.location,ae);break;case 3:n.vertexAttrib3fv(O.location,ae);break;case 4:n.vertexAttrib4fv(O.location,ae);break;default:n.vertexAttrib1fv(O.location,ae)}}}}_()}function S(){R();for(let M in i){let A=i[M];for(let P in A){let F=A[P];for(let D in F)u(F[D].object),delete F[D];delete A[P]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let A=i[M.id];for(let P in A){let F=A[P];for(let D in F)u(F[D].object),delete F[D];delete A[P]}delete i[M.id]}function C(M){for(let A in i){let P=i[A];if(P[M.id]===void 0)continue;let F=P[M.id];for(let D in F)u(F[D].object),delete F[D];delete P[M.id]}}function R(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function J0(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,p){p!==0&&(n.drawArraysInstanced(i,l,u,p),t.update(u,i,p))}function o(l,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,p);let m=0;for(let g=0;g<p;g++)m+=u[g];t.update(m,i,1)}function c(l,u,p,h){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,p);let g=0;for(let x=0;x<p;x++)g+=u[x]*h[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function $0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==mn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let R=C===Gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Gn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!R)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function K0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new zn,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let m=p.length!==0||h||i!==0||s;return s=h,i=p.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,m){let g=p.clippingPlanes,x=p.clipIntersection,d=p.clipShadows,f=n.get(p);if(!s||g===null||g.length===0||r&&!d)r?u(null):l();else{let _=r?0:i,y=_*4,v=f.clippingState||null;c.value=v,v=u(g,h,y,m);for(let S=0;S!==y;++S)v[S]=t[S];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,m,g){let x=p!==null?p.length:0,d=null;if(x!==0){if(d=c.value,g!==!0||d===null){let f=m+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<f)&&(d=new Float32Array(f));for(let y=0,v=m;y!==x;++y,v+=4)a.copy(p[y]).applyMatrix4(_,o),a.normal.toArray(d,v),d[v+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}function j0(n){let e=new WeakMap;function t(a,o){return o===aa?a.mapping=es:o===la&&(a.mapping=ts),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===aa||o===la)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ko(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Zs=4,qu=[.125,.215,.35,.446,.526,.582],os=20,_c=new zs,Yu=new Ye,vc=null,yc=0,bc=0,Mc=!1,rs=(1+Math.sqrt(5))/2,Ys=1/rs,Zu=[new V(-rs,Ys,0),new V(rs,Ys,0),new V(-Ys,0,rs),new V(Ys,0,rs),new V(0,rs,-Ys),new V(0,rs,Ys),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Q0=new V,Ya=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Q0}=r;vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vc,yc,bc),this._renderer.xr.enabled=Mc,e.scissorTest=!1,Xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vc=this._renderer.getRenderTarget(),yc=this._renderer.getActiveCubeFace(),bc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Gs,format:mn,colorSpace:Ji,depthBuffer:!1},s=Ju(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(r)),this._blurMaterial=tg(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,_c)}_sceneToCubeUV(e,t,i,s,r){let c=new en(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,m=p.toneMapping;p.getClearColor(Yu),p.toneMapping=ai,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null));let x=new An({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),d=new tt(new Ei,x),f=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,f=!0):(x.color.copy(Yu),f=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let S=this._cubeSize;Xa(s,v*S,y>2?S:0,S,S),p.setRenderTarget(s),f&&p.render(d,c),p.render(e,c)}d.geometry.dispose(),d.material.dispose(),p.toneMapping=m,p.autoClear=h,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===es||e.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Xa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,_c)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zu[(s-r-1)%Zu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new tt(this._lodPlanes[s],l),h=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*os-1),x=r/g,d=isFinite(r)?1+Math.floor(u*x):os;d>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${os}`);let f=[],_=0;for(let C=0;C<os;++C){let R=C/x,b=Math.exp(-R*R/2);f.push(b),C===0?_+=b:C<d&&(_+=2*b)}for(let C=0;C<f.length;C++)f[C]=f[C]/_;h.envMap.value=e.texture,h.samples.value=d,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-i;let v=this._sizeLods[s],S=3*v*(s>y-Zs?s-y+Zs:0),w=4*(this._cubeSize-v);Xa(t,S,w,3*v,2*v),c.setRenderTarget(t),c.render(p,_c)}};function eg(n){let e=[],t=[],i=[],s=n,r=n-Zs+1+qu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Zs?c=qu[a-n+Zs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,p=1+l,h=[u,u,p,u,p,p,u,u,p,p,u,p],m=6,g=6,x=3,d=2,f=1,_=new Float32Array(x*g*m),y=new Float32Array(d*g*m),v=new Float32Array(f*g*m);for(let w=0;w<m;w++){let C=w%3*2/3-1,R=w>2?0:-1,b=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];_.set(b,x*g*w),y.set(h,d*g*w);let M=[w,w,w,w,w,w];v.set(M,f*g*w)}let S=new Yt;S.setAttribute("position",new an(_,x)),S.setAttribute("uv",new an(y,d)),S.setAttribute("faceIndex",new an(v,f)),e.push(S),s>Zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ju(n,e,t){let i=new pn(n,e,t);return i.texture.mapping=Lr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function tg(n,e,t){let i=new Float32Array(os),s=new V(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function $u(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Ku(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function ng(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===aa||c===la,u=c===es||c===ts;if(l||u){let p=e.get(o),h=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Ya(n)),p=l?t.fromEquirectangular(o,p):t.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Ya(n)),p=l?t.fromEquirectangular(o):t.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function ig(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ns("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sg(n,e,t,i){let s={},r=new WeakMap;function a(p){let h=p.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let m=r.get(h);m&&(e.remove(m),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(p,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(p){let h=p.attributes;for(let m in h)e.update(h[m],n.ARRAY_BUFFER)}function l(p){let h=[],m=p.index,g=p.attributes.position,x=0;if(m!==null){let _=m.array;x=m.version;for(let y=0,v=_.length;y<v;y+=3){let S=_[y+0],w=_[y+1],C=_[y+2];h.push(S,w,w,C,C,S)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let S=y+0,w=y+1,C=y+2;h.push(S,w,w,C,C,S)}}else return;let d=new(dc(h)?yr:vr)(h,1);d.version=x;let f=r.get(p);f&&e.remove(f),r.set(p,d)}function u(p){let h=r.get(p);if(h){let m=p.index;m!==null&&h.version<m.version&&l(p)}else l(p);return r.get(p)}return{get:o,update:c,getWireframeAttribute:u}}function rg(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,m){n.drawElements(i,m,r,h*a),t.update(m,i,1)}function l(h,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,h*a,g),t.update(m,i,g))}function u(h,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,h,0,g);let d=0;for(let f=0;f<g;f++)d+=m[f];t.update(d,i,1)}function p(h,m,g,x){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<h.length;f++)l(h[f]/a,m[f],x[f]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,r,h,0,x,0,g);let f=0;for(let _=0;_<g;_++)f+=m[_]*x[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function og(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ag(n,e,t){let i=new WeakMap,s=new ct;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==p){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*S*4*p),C=new _r(w,v,S,p);C.type=Wn,C.needsUpdate=!0;let R=y*4;for(let M=0;M<p;M++){let A=d[M],P=f[M],F=_[M],D=v*S*4*M;for(let H=0;H<A.count;H++){let G=H*R;m===!0&&(s.fromBufferAttribute(A,H),w[D+G+0]=s.x,w[D+G+1]=s.y,w[D+G+2]=s.z,w[D+G+3]=0),g===!0&&(s.fromBufferAttribute(P,H),w[D+G+4]=s.x,w[D+G+5]=s.y,w[D+G+6]=s.z,w[D+G+7]=0),x===!0&&(s.fromBufferAttribute(F,H),w[D+G+8]=s.x,w[D+G+9]=s.y,w[D+G+10]=s.z,w[D+G+11]=F.itemSize===4?s.w:1)}}h={count:p,texture:C,size:new ze(v,S)},i.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function lg(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,p=e.get(c,u);if(s.get(p)!==l&&(e.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return p}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var xf=new qt,ju=new Er(1,1),_f=new _r,vf=new Oo,yf=new Mr,Qu=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function $s(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ja(n,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function dg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;sf.set(i),n.uniformMatrix2fv(this.addr,!1,sf),Rt(t,i)}}function pg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;nf.set(i),n.uniformMatrix3fv(this.addr,!1,nf),Rt(t,i)}}function mg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;tf.set(i),n.uniformMatrix4fv(this.addr,!1,tf),Rt(t,i)}}function gg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function _g(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function vg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function yg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function Mg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function Sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function wg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ju.compareFunction=cc,r=ju):r=xf,t.setTexture2D(e||r,s)}function Tg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||vf,s)}function Eg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||yf,s)}function Ag(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_f,s)}function Cg(n){switch(n){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return fg;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return bg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Rg(n,e){n.uniform1fv(this.addr,e)}function Ig(n,e){let t=$s(e,this.size,2);n.uniform2fv(this.addr,t)}function Pg(n,e){let t=$s(e,this.size,3);n.uniform3fv(this.addr,t)}function Lg(n,e){let t=$s(e,this.size,4);n.uniform4fv(this.addr,t)}function Dg(n,e){let t=$s(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ug(n,e){let t=$s(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ng(n,e){let t=$s(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fg(n,e){n.uniform1iv(this.addr,e)}function Og(n,e){n.uniform2iv(this.addr,e)}function Bg(n,e){n.uniform3iv(this.addr,e)}function kg(n,e){n.uniform4iv(this.addr,e)}function zg(n,e){n.uniform1uiv(this.addr,e)}function Vg(n,e){n.uniform2uiv(this.addr,e)}function Hg(n,e){n.uniform3uiv(this.addr,e)}function Gg(n,e){n.uniform4uiv(this.addr,e)}function Wg(n,e,t){let i=this.cache,s=e.length,r=Ja(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||xf,r[a])}function Xg(n,e,t){let i=this.cache,s=e.length,r=Ja(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vf,r[a])}function qg(n,e,t){let i=this.cache,s=e.length,r=Ja(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||yf,r[a])}function Yg(n,e,t){let i=this.cache,s=e.length,r=Ja(t,s);Ct(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_f,r[a])}function Zg(n){switch(n){case 5126:return Rg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return kg;case 5125:return zg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}var wc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}},Tc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zg(t.type)}},Ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function rf(n,e){n.seq.push(e),n.map[e.id]=e}function Jg(n,e,t){let i=n.name,s=i.length;for(Sc.lastIndex=0;;){let r=Sc.exec(i),a=Sc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rf(t,l===void 0?new wc(o,n,e):new Tc(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Ec(o),rf(t,p)),t=p}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Jg(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function of(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $g=37297,Kg=0;function jg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var af=new Oe;function Qg(n){Ke._getMatrix(af,Ke.workingColorSpace,n);let e=`mat3( ${af.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case mr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jg(n.getShaderSource(e),o)}else return r}function ex(n,e){let t=Qg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tx(n,e){let t;switch(e){case Mu:t="Linear";break;case Su:t="Reinhard";break;case wu:t="Cineon";break;case Tu:t="ACESFilmic";break;case Au:t="AgX";break;case Cu:t="Neutral";break;case Eu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qa=new V;function nx(){Ke.getLuminanceCoefficients(qa);let n=qa.x.toFixed(4),e=qa.y.toFixed(4),t=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function sx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Br(n){return n!==""}function cf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(n){return n.replace(ox,lx)}var ax=new Map;function lx(n,e){let t=Ve[e];if(t===void 0){let i=ax.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ac(t)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(n){return n.replace(cx,hx)}function hx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ff(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ux(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function fx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case es:case ts:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ts&&(e="ENVMAP_MODE_REFRACTION"),e}function px(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ql:e="ENVMAP_BLENDING_MULTIPLY";break;case yu:e="ENVMAP_BLENDING_MIX";break;case bu:e="ENVMAP_BLENDING_ADD";break}return e}function mx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function gx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ux(t),l=fx(t),u=dx(t),p=px(t),h=mx(t),m=ix(t),g=sx(r),x=s.createProgram(),d,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Br).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Br).join(`
`),f.length>0&&(f+=`
`)):(d=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),f=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?Ve.tonemapping_pars_fragment:"",t.toneMapping!==ai?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),a=Ac(a),a=cf(a,t),a=hf(a,t),o=Ac(o),o=cf(o,t),o=hf(o,t),a=uf(a),o=uf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=_+d+a,v=_+f+o,S=of(s,s.VERTEX_SHADER,y),w=of(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(w)||"",H=P.trim(),G=F.trim(),N=D.trim(),O=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,w);else{let ae=lf(s,S,"vertex"),me=lf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+ae+`
`+me)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||N==="")&&($=!1);$&&(A.diagnostics={runnable:O,programLog:H,vertexShader:{log:G,prefix:d},fragmentShader:{log:N,prefix:f}})}s.deleteShader(S),s.deleteShader(w),R=new Js(s,x),b=rx(s,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,$g)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var xx=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rc(e),t.set(e,i)),i}},Rc=class{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}};function _x(n,e,t,i,s,r,a){let o=new Bs,c=new Cc,l=new Set,u=[],p=s.logarithmicDepthBuffer,h=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function d(b,M,A,P,F){let D=P.fog,H=F.geometry,G=b.isMeshStandardMaterial?P.environment:null,N=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),O=N&&N.mapping===Lr?N.image.height:null,$=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,me=ae!==void 0?ae.length:0,ge=0;H.morphAttributes.position!==void 0&&(ge=1),H.morphAttributes.normal!==void 0&&(ge=2),H.morphAttributes.color!==void 0&&(ge=3);let Je,Qe,Be,Y;if($){let et=Xn[$];Je=et.vertexShader,Qe=et.fragmentShader}else Je=b.vertexShader,Qe=b.fragmentShader,c.update(b),Be=c.getVertexShaderID(b),Y=c.getFragmentShaderID(b);let j=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,ve=F.isBatchedMesh===!0,He=!!b.map,_t=!!b.matcap,L=!!N,nt=!!b.aoMap,J=!!b.lightMap,ee=!!b.bumpMap,re=!!b.normalMap,Ne=!!b.displacementMap,_e=!!b.emissiveMap,Pe=!!b.metalnessMap,vt=!!b.roughnessMap,$e=b.anisotropy>0,I=b.clearcoat>0,T=b.dispersion>0,z=b.iridescence>0,q=b.sheen>0,Q=b.transmission>0,Z=$e&&!!b.anisotropyMap,Ee=I&&!!b.clearcoatMap,oe=I&&!!b.clearcoatNormalMap,ye=I&&!!b.clearcoatRoughnessMap,be=z&&!!b.iridescenceMap,te=z&&!!b.iridescenceThicknessMap,he=q&&!!b.sheenColorMap,le=q&&!!b.sheenRoughnessMap,de=!!b.specularMap,fe=!!b.specularColorMap,ke=!!b.specularIntensityMap,U=Q&&!!b.transmissionMap,se=Q&&!!b.thicknessMap,ce=!!b.gradientMap,Se=!!b.alphaMap,ne=b.alphaTest>0,K=!!b.alphaHash,Te=!!b.extensions,Fe=ai;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let lt={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:Je,fragmentShader:Qe,defines:b.defines,customVertexShaderID:Be,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:ve,batchingColor:ve&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ji,alphaToCoverage:!!b.alphaToCoverage,map:He,matcap:_t,envMap:L,envMapMode:L&&N.mapping,envMapCubeUVHeight:O,aoMap:nt,lightMap:J,bumpMap:ee,normalMap:re,displacementMap:h&&Ne,emissiveMap:_e,normalMapObjectSpace:re&&b.normalMapType===Du,normalMapTangentSpace:re&&b.normalMapType===Lu,metalnessMap:Pe,roughnessMap:vt,anisotropy:$e,anisotropyMap:Z,clearcoat:I,clearcoatMap:Ee,clearcoatNormalMap:oe,clearcoatRoughnessMap:ye,dispersion:T,iridescence:z,iridescenceMap:be,iridescenceThicknessMap:te,sheen:q,sheenColorMap:he,sheenRoughnessMap:le,specularMap:de,specularColorMap:fe,specularIntensityMap:ke,transmission:Q,transmissionMap:U,thicknessMap:se,gradientMap:ce,opaque:b.transparent===!1&&b.blending===Mi&&b.alphaToCoverage===!1,alphaMap:Se,alphaTest:ne,alphaHash:K,combine:b.combine,mapUv:He&&x(b.map.channel),aoMapUv:nt&&x(b.aoMap.channel),lightMapUv:J&&x(b.lightMap.channel),bumpMapUv:ee&&x(b.bumpMap.channel),normalMapUv:re&&x(b.normalMap.channel),displacementMapUv:Ne&&x(b.displacementMap.channel),emissiveMapUv:_e&&x(b.emissiveMap.channel),metalnessMapUv:Pe&&x(b.metalnessMap.channel),roughnessMapUv:vt&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:Ee&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:he&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:le&&x(b.sheenRoughnessMap.channel),specularMapUv:de&&x(b.specularMap.channel),specularColorMapUv:fe&&x(b.specularColorMap.channel),specularIntensityMapUv:ke&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:se&&x(b.thicknessMap.channel),alphaMapUv:Se&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(re||$e),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(He||Se),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:xe,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:He&&b.map.isVideoTexture===!0&&Ke.getTransfer(b.map.colorSpace)===it,decodeVideoTextureEmissive:_e&&b.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(b.emissiveMap.colorSpace)===it,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Vt,flipSided:b.side===Ft,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Te&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&b.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let M=g[b.type],A;if(M){let P=Xn[M];A=Wu.clone(P.uniforms)}else A=b.uniforms;return A}function S(b,M){let A;for(let P=0,F=u.length;P<F;P++){let D=u[P];if(D.cacheKey===M){A=D,++A.usedTimes;break}}return A===void 0&&(A=new gx(n,M,b,r),u.push(A)),A}function w(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function C(b){c.remove(b)}function R(){c.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:R}}function vx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function df(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p,h,m,g,x,d){let f=n[e];return f===void 0?(f={id:p.id,object:p,geometry:h,material:m,groupOrder:g,renderOrder:p.renderOrder,z:x,group:d},n[e]=f):(f.id=p.id,f.object=p,f.geometry=h,f.material=m,f.groupOrder=g,f.renderOrder=p.renderOrder,f.z=x,f.group=d),e++,f}function o(p,h,m,g,x,d){let f=a(p,h,m,g,x,d);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function c(p,h,m,g,x,d){let f=a(p,h,m,g,x,d);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function l(p,h){t.length>1&&t.sort(p||yx),i.length>1&&i.sort(h||df),s.length>1&&s.sort(h||df)}function u(){for(let p=e,h=n.length;p<h;p++){let m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function bx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new pf,n.set(i,[a])):s>=r.length?(a=new pf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Mx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ye};break;case"SpotLight":t={position:new V,direction:new V,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function Sx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wx=0;function Tx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ex(n){let e=new Mx,t=Sx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new yt,a=new yt;function o(l){let u=0,p=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,x=0,d=0,f=0,_=0,y=0,v=0,S=0,w=0,C=0;l.sort(Tx);for(let b=0,M=l.length;b<M;b++){let A=l[b],P=A.color,F=A.intensity,D=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=P.r*F,p+=P.g*F,h+=P.b*F;else if(A.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(A.sh.coefficients[G],F);C++}else if(A.isDirectionalLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let N=A.shadow,O=t.get(A);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=A.shadow.matrix,_++}i.directional[m]=G,m++}else if(A.isSpotLight){let G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(P).multiplyScalar(F),G.distance=D,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,i.spot[x]=G;let N=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,N.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[x]=N.matrix,A.castShadow){let O=t.get(A);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=H,v++}x++}else if(A.isRectAreaLight){let G=e.get(A);G.color.copy(P).multiplyScalar(F),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),i.rectArea[d]=G,d++}else if(A.isPointLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let N=A.shadow,O=t.get(A);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,O.shadowCameraNear=N.camera.near,O.shadowCameraFar=N.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=G,g++}else if(A.isHemisphereLight){let G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(F),G.groundColor.copy(A.groundColor).multiplyScalar(F),i.hemi[f]=G,f++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let R=i.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==d||R.hemiLength!==f||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=d,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=d,R.hemiLength=f,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=C,i.version=wx++)}function c(l,u){let p=0,h=0,m=0,g=0,x=0,d=u.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let y=l[f];if(y.isDirectionalLight){let v=i.directional[p];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),p++}else if(y.isSpotLight){let v=i.spot[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),m++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),a.identity(),r.copy(y.matrixWorld),r.premultiply(d),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),h++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(d),x++}}}return{setup:o,setupView:c,state:i}}function mf(n){let e=new Ex(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ax(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mf(n),e.set(s,[o])):r>=a.length?(o=new mf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
}`;function Ix(n,e,t){let i=new wr,s=new ze,r=new ze,a=new ct,o=new Ho({depthPacking:Pu}),c=new Go,l={},u=t.maxTextureSize,p={[En]:Ft,[Ft]:En,[Vt]:Vt},h=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Cx,fragmentShader:Rx}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(g,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let f=this.type;this.render=function(w,C,R){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(oi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=f!==Hn&&this.type===Hn,D=f===Hn&&this.type!==Hn;for(let H=0,G=w.length;H<G;H++){let N=w[H],O=N.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let $=O.getFrameExtents();if(s.multiply($),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,O.mapSize.y=r.y)),O.map===null||F===!0||D===!0){let me=this.type!==Hn?{minFilter:kt,magFilter:kt}:{};O.map!==null&&O.map.dispose(),O.map=new pn(s.x,s.y,me),O.map.texture.name=N.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let ae=O.getViewportCount();for(let me=0;me<ae;me++){let ge=O.getViewport(me);a.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),P.viewport(a),O.updateMatrices(N,me),i=O.getFrustum(),v(C,R,O.camera,N,this.type)}O.isPointLightShadow!==!0&&this.type===Hn&&_(O,R),O.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(b,M,A)};function _(w,C){let R=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new pn(s.x,s.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,R,h,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,R,m,x,null)}function y(w,C,R,b){let M=null,A=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)M=A;else if(M=R.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let P=M.uuid,F=C.uuid,D=l[P];D===void 0&&(D={},l[P]=D);let H=D[F];H===void 0&&(H=M.clone(),D[F]=H,C.addEventListener("dispose",S)),M=H}if(M.visible=C.visible,M.wireframe=C.wireframe,b===Hn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:p[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=n.properties.get(M);P.light=R}return M}function v(w,C,R,b,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Hn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let F=e.update(w),D=w.material;if(Array.isArray(D)){let H=F.groups;for(let G=0,N=H.length;G<N;G++){let O=H[G],$=D[O.materialIndex];if($&&$.visible){let ae=y(w,$,b,M);w.onBeforeShadow(n,w,C,R,F,ae,O),n.renderBufferDirect(R,null,F,ae,w,O),w.onAfterShadow(n,w,C,R,F,ae,O)}}}else if(D.visible){let H=y(w,D,b,M);w.onBeforeShadow(n,w,C,R,F,H,null),n.renderBufferDirect(R,null,F,H,w,null),w.onAfterShadow(n,w,C,R,F,H,null)}}let P=w.children;for(let F=0,D=P.length;F<D;F++)v(P[F],C,R,b,M)}function S(w){w.target.removeEventListener("dispose",S);for(let R in l){let b=l[R],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Px={[ea]:ta,[na]:ra,[ia]:oa,[Zi]:sa,[ta]:ea,[ra]:na,[oa]:ia,[sa]:Zi};function Lx(n,e){function t(){let U=!1,se=new ct,ce=null,Se=new ct(0,0,0,0);return{setMask:function(ne){ce!==ne&&!U&&(n.colorMask(ne,ne,ne,ne),ce=ne)},setLocked:function(ne){U=ne},setClear:function(ne,K,Te,Fe,lt){lt===!0&&(ne*=Fe,K*=Fe,Te*=Fe),se.set(ne,K,Te,Fe),Se.equals(se)===!1&&(n.clearColor(ne,K,Te,Fe),Se.copy(se))},reset:function(){U=!1,ce=null,Se.set(-1,0,0,0)}}}function i(){let U=!1,se=!1,ce=null,Se=null,ne=null;return{setReversed:function(K){if(se!==K){let Te=e.get("EXT_clip_control");K?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),se=K;let Fe=ne;ne=null,this.setClear(Fe)}},getReversed:function(){return se},setTest:function(K){K?j(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(K){ce!==K&&!U&&(n.depthMask(K),ce=K)},setFunc:function(K){if(se&&(K=Px[K]),Se!==K){switch(K){case ea:n.depthFunc(n.NEVER);break;case ta:n.depthFunc(n.ALWAYS);break;case na:n.depthFunc(n.LESS);break;case Zi:n.depthFunc(n.LEQUAL);break;case ia:n.depthFunc(n.EQUAL);break;case sa:n.depthFunc(n.GEQUAL);break;case ra:n.depthFunc(n.GREATER);break;case oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=K}},setLocked:function(K){U=K},setClear:function(K){ne!==K&&(se&&(K=1-K),n.clearDepth(K),ne=K)},reset:function(){U=!1,ce=null,Se=null,ne=null,se=!1}}}function s(){let U=!1,se=null,ce=null,Se=null,ne=null,K=null,Te=null,Fe=null,lt=null;return{setTest:function(et){U||(et?j(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(et){se!==et&&!U&&(n.stencilMask(et),se=et)},setFunc:function(et,Yn,On){(ce!==et||Se!==Yn||ne!==On)&&(n.stencilFunc(et,Yn,On),ce=et,Se=Yn,ne=On)},setOp:function(et,Yn,On){(K!==et||Te!==Yn||Fe!==On)&&(n.stencilOp(et,Yn,On),K=et,Te=Yn,Fe=On)},setLocked:function(et){U=et},setClear:function(et){lt!==et&&(n.clearStencil(et),lt=et)},reset:function(){U=!1,se=null,ce=null,Se=null,ne=null,K=null,Te=null,Fe=null,lt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},p={},h=new WeakMap,m=[],g=null,x=!1,d=null,f=null,_=null,y=null,v=null,S=null,w=null,C=new Ye(0,0,0),R=0,b=!1,M=null,A=null,P=null,F=null,D=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,N=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=N>=2);let $=null,ae={},me=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),Je=new ct().fromArray(me),Qe=new ct().fromArray(ge);function Be(U,se,ce,Se){let ne=new Uint8Array(4),K=n.createTexture();n.bindTexture(U,K),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<ce;Te++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(se+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return K}let Y={};Y[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(Zi),ee(!1),re(Jl),j(n.CULL_FACE),nt(oi);function j(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function xe(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ie(U,se){return p[U]!==se?(n.bindFramebuffer(U,se),p[U]=se,U===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=se),U===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=se),!0):!1}function ve(U,se){let ce=m,Se=!1;if(U){ce=h.get(se),ce===void 0&&(ce=[],h.set(se,ce));let ne=U.textures;if(ce.length!==ne.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let K=0,Te=ne.length;K<Te;K++)ce[K]=n.COLOR_ATTACHMENT0+K;ce.length=ne.length,Se=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ce)}function He(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let _t={[Si]:n.FUNC_ADD,[iu]:n.FUNC_SUBTRACT,[su]:n.FUNC_REVERSE_SUBTRACT};_t[ru]=n.MIN,_t[ou]=n.MAX;let L={[au]:n.ZERO,[lu]:n.ONE,[cu]:n.SRC_COLOR,[Po]:n.SRC_ALPHA,[mu]:n.SRC_ALPHA_SATURATE,[du]:n.DST_COLOR,[uu]:n.DST_ALPHA,[hu]:n.ONE_MINUS_SRC_COLOR,[Lo]:n.ONE_MINUS_SRC_ALPHA,[pu]:n.ONE_MINUS_DST_COLOR,[fu]:n.ONE_MINUS_DST_ALPHA,[gu]:n.CONSTANT_COLOR,[xu]:n.ONE_MINUS_CONSTANT_COLOR,[_u]:n.CONSTANT_ALPHA,[vu]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(U,se,ce,Se,ne,K,Te,Fe,lt,et){if(U===oi){x===!0&&(xe(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),U!==nu){if(U!==d||et!==b){if((f!==Si||v!==Si)&&(n.blendEquation(n.FUNC_ADD),f=Si,v=Si),et)switch(U){case Mi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFunc(n.ONE,n.ONE);break;case Kl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Mi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,S=null,w=null,C.set(0,0,0),R=0,d=U,b=et}return}ne=ne||se,K=K||ce,Te=Te||Se,(se!==f||ne!==v)&&(n.blendEquationSeparate(_t[se],_t[ne]),f=se,v=ne),(ce!==_||Se!==y||K!==S||Te!==w)&&(n.blendFuncSeparate(L[ce],L[Se],L[K],L[Te]),_=ce,y=Se,S=K,w=Te),(Fe.equals(C)===!1||lt!==R)&&(n.blendColor(Fe.r,Fe.g,Fe.b,lt),C.copy(Fe),R=lt),d=U,b=!1}function J(U,se){U.side===Vt?xe(n.CULL_FACE):j(n.CULL_FACE);let ce=U.side===Ft;se&&(ce=!ce),ee(ce),U.blending===Mi&&U.transparent===!1?nt(oi):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Se=U.stencilWrite;o.setTest(Se),Se&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function re(U){U!==Qh?(j(n.CULL_FACE),U!==A&&(U===Jl?n.cullFace(n.BACK):U===eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),A=U}function Ne(U){U!==P&&(G&&n.lineWidth(U),P=U)}function _e(U,se,ce){U?(j(n.POLYGON_OFFSET_FILL),(F!==se||D!==ce)&&(n.polygonOffset(se,ce),F=se,D=ce)):xe(n.POLYGON_OFFSET_FILL)}function Pe(U){U?j(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function vt(U){U===void 0&&(U=n.TEXTURE0+H-1),$!==U&&(n.activeTexture(U),$=U)}function $e(U,se,ce){ce===void 0&&($===null?ce=n.TEXTURE0+H-1:ce=$);let Se=ae[ce];Se===void 0&&(Se={type:void 0,texture:void 0},ae[ce]=Se),(Se.type!==U||Se.texture!==se)&&($!==ce&&(n.activeTexture(ce),$=ce),n.bindTexture(U,se||Y[U]),Se.type=U,Se.texture=se)}function I(){let U=ae[$];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(U){Je.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Je.copy(U))}function le(U){Qe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Qe.copy(U))}function de(U,se){let ce=l.get(se);ce===void 0&&(ce=new WeakMap,l.set(se,ce));let Se=ce.get(U);Se===void 0&&(Se=n.getUniformBlockIndex(se,U.name),ce.set(U,Se))}function fe(U,se){let Se=l.get(se).get(U);c.get(se)!==Se&&(n.uniformBlockBinding(se,Se,U.__bindingPointIndex),c.set(se,Se))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},$=null,ae={},p={},h=new WeakMap,m=[],g=null,x=!1,d=null,f=null,_=null,y=null,v=null,S=null,w=null,C=new Ye(0,0,0),R=0,b=!1,M=null,A=null,P=null,F=null,D=null,Je.set(0,0,n.canvas.width,n.canvas.height),Qe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:xe,bindFramebuffer:Ie,drawBuffers:ve,useProgram:He,setBlending:nt,setMaterial:J,setFlipSided:ee,setCullFace:re,setLineWidth:Ne,setPolygonOffset:_e,setScissorTest:Pe,activeTexture:vt,bindTexture:$e,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:z,texImage2D:be,texImage3D:te,updateUBOMapping:de,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:ye,texSubImage2D:q,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ee,scissor:he,viewport:le,reset:ke}}function Dx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,u=new WeakMap,p,h=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):xr("canvas")}function x(I,T,z){let q=1,Q=$e(I);if((Q.width>z||Q.height>z)&&(q=z/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(q*Q.width),Ee=Math.floor(q*Q.height);p===void 0&&(p=g(Z,Ee));let oe=T?g(Z,Ee):p;return oe.width=Z,oe.height=Ee,oe.getContext("2d").drawImage(I,0,0,Z,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Ee+")."),oe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function d(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,T,z,q,Q=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=T;if(T===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8)),T===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),T===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8)),T===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),T===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),T===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),T===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),T===n.RGBA){let Ee=Q?mr:Ke.getTransfer(q);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=Ee===it?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(I,T){let z;return I?T===null||T===Ii||T===Ws?z=n.DEPTH24_STENCIL8:T===Wn?z=n.DEPTH32F_STENCIL8:T===Hs&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ii||T===Ws?z=n.DEPTH_COMPONENT24:T===Wn?z=n.DEPTH_COMPONENT32F:T===Hs&&(z=n.DEPTH_COMPONENT16),z}function S(I,T){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==kt&&I.minFilter!==Xt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function w(I){let T=I.target;T.removeEventListener("dispose",w),R(T),T.isVideoTexture&&u.delete(T)}function C(I){let T=I.target;T.removeEventListener("dispose",C),M(T)}function R(I){let T=i.get(I);if(T.__webglInit===void 0)return;let z=I.source,q=h.get(z);if(q){let Q=q[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(I),Object.keys(q).length===0&&h.delete(z)}i.remove(I)}function b(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let z=I.source,q=h.get(z);delete q[T.__cacheKey],a.memory.textures--}function M(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let Q=0;Q<T.__webglFramebuffer[q].length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[q][Q]);else n.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)n.deleteFramebuffer(T.__webglFramebuffer[q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=I.textures;for(let q=0,Q=z.length;q<Q;q++){let Z=i.get(z[q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(z[q])}i.remove(I)}let A=0;function P(){A=0}function F(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function D(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function H(I,T){let z=i.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,I,T);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+T)}function G(I,T){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Y(z,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+T)}function N(I,T){let z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Y(z,I,T);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+T)}function O(I,T){let z=i.get(I);if(I.version>0&&z.__version!==I.version){j(z,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+T)}let $={[Ls]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[Do]:n.MIRRORED_REPEAT},ae={[kt]:n.NEAREST,[Ru]:n.NEAREST_MIPMAP_NEAREST,[Dr]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[ca]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},me={[Uu]:n.NEVER,[zu]:n.ALWAYS,[Nu]:n.LESS,[cc]:n.LEQUAL,[Fu]:n.EQUAL,[ku]:n.GEQUAL,[Ou]:n.GREATER,[Bu]:n.NOTEQUAL};function ge(I,T){if(T.type===Wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Xt||T.magFilter===ca||T.magFilter===Dr||T.magFilter===Ri||T.minFilter===Xt||T.minFilter===ca||T.minFilter===Dr||T.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,$[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,$[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,$[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ae[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ae[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===kt||T.minFilter!==Dr&&T.minFilter!==Ri||T.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Je(I,T){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",w));let q=T.source,Q=h.get(q);Q===void 0&&(Q={},h.set(q,Q));let Z=D(T);if(Z!==I.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[Z].usedTimes++;let Ee=Q[I.__cacheKey];Ee!==void 0&&(Q[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&b(T)),I.__cacheKey=Z,I.__webglTexture=Q[Z].texture}return z}function Qe(I,T,z){return Math.floor(Math.floor(I/z)/T)}function Be(I,T,z,q){let Z=I.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,z,q,T.data);else{Z.sort((te,he)=>te.start-he.start);let Ee=0;for(let te=1;te<Z.length;te++){let he=Z[Ee],le=Z[te],de=he.start+he.count,fe=Qe(le.start,T.width,4),ke=Qe(he.start,T.width,4);le.start<=de+1&&fe===ke&&Qe(le.start+le.count-1,T.width,4)===fe?he.count=Math.max(he.count,le.start+le.count-he.start):(++Ee,Z[Ee]=le)}Z.length=Ee+1;let oe=n.getParameter(n.UNPACK_ROW_LENGTH),ye=n.getParameter(n.UNPACK_SKIP_PIXELS),be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let te=0,he=Z.length;te<he;te++){let le=Z[te],de=Math.floor(le.start/4),fe=Math.ceil(le.count/4),ke=de%T.width,U=Math.floor(de/T.width),se=fe,ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,ke,U,se,ce,z,q,T.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function Y(I,T,z){let q=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=n.TEXTURE_3D);let Q=Je(I,T),Z=T.source;t.bindTexture(q,I.__webglTexture,n.TEXTURE0+z);let Ee=i.get(Z);if(Z.version!==Ee.__version||Q===!0){t.activeTexture(n.TEXTURE0+z);let oe=Ke.getPrimaries(Ke.workingColorSpace),ye=T.colorSpace===li?null:Ke.getPrimaries(T.colorSpace),be=T.colorSpace===li||oe===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let te=x(T.image,!1,s.maxTextureSize);te=vt(T,te);let he=r.convert(T.format,T.colorSpace),le=r.convert(T.type),de=y(T.internalFormat,he,le,T.colorSpace,T.isVideoTexture);ge(q,T);let fe,ke=T.mipmaps,U=T.isVideoTexture!==!0,se=Ee.__version===void 0||Q===!0,ce=Z.dataReady,Se=S(T,te);if(T.isDepthTexture)de=v(T.format===Xs,T.type),se&&(U?t.texStorage2D(n.TEXTURE_2D,1,de,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,de,te.width,te.height,0,he,le,null));else if(T.isDataTexture)if(ke.length>0){U&&se&&t.texStorage2D(n.TEXTURE_2D,Se,de,ke[0].width,ke[0].height);for(let ne=0,K=ke.length;ne<K;ne++)fe=ke[ne],U?ce&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,he,le,fe.data):t.texImage2D(n.TEXTURE_2D,ne,de,fe.width,fe.height,0,he,le,fe.data);T.generateMipmaps=!1}else U?(se&&t.texStorage2D(n.TEXTURE_2D,Se,de,te.width,te.height),ce&&Be(T,te,he,le)):t.texImage2D(n.TEXTURE_2D,0,de,te.width,te.height,0,he,le,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){U&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,de,ke[0].width,ke[0].height,te.depth);for(let ne=0,K=ke.length;ne<K;ne++)if(fe=ke[ne],T.format!==mn)if(he!==null)if(U){if(ce)if(T.layerUpdates.size>0){let Te=xc(fe.width,fe.height,T.format,T.type);for(let Fe of T.layerUpdates){let lt=fe.data.subarray(Fe*Te/fe.data.BYTES_PER_ELEMENT,(Fe+1)*Te/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,Fe,fe.width,fe.height,1,he,lt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,te.depth,he,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,de,fe.width,fe.height,te.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,te.depth,he,le,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,de,fe.width,fe.height,te.depth,0,he,le,fe.data)}else{U&&se&&t.texStorage2D(n.TEXTURE_2D,Se,de,ke[0].width,ke[0].height);for(let ne=0,K=ke.length;ne<K;ne++)fe=ke[ne],T.format!==mn?he!==null?U?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,he,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ce&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,he,le,fe.data):t.texImage2D(n.TEXTURE_2D,ne,de,fe.width,fe.height,0,he,le,fe.data)}else if(T.isDataArrayTexture)if(U){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,de,te.width,te.height,te.depth),ce)if(T.layerUpdates.size>0){let ne=xc(te.width,te.height,T.format,T.type);for(let K of T.layerUpdates){let Te=te.data.subarray(K*ne/te.data.BYTES_PER_ELEMENT,(K+1)*ne/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,te.width,te.height,1,he,le,Te)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,le,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,de,te.width,te.height,te.depth,0,he,le,te.data);else if(T.isData3DTexture)U?(se&&t.texStorage3D(n.TEXTURE_3D,Se,de,te.width,te.height,te.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,le,te.data)):t.texImage3D(n.TEXTURE_3D,0,de,te.width,te.height,te.depth,0,he,le,te.data);else if(T.isFramebufferTexture){if(se)if(U)t.texStorage2D(n.TEXTURE_2D,Se,de,te.width,te.height);else{let ne=te.width,K=te.height;for(let Te=0;Te<Se;Te++)t.texImage2D(n.TEXTURE_2D,Te,de,ne,K,0,he,le,null),ne>>=1,K>>=1}}else if(ke.length>0){if(U&&se){let ne=$e(ke[0]);t.texStorage2D(n.TEXTURE_2D,Se,de,ne.width,ne.height)}for(let ne=0,K=ke.length;ne<K;ne++)fe=ke[ne],U?ce&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,he,le,fe):t.texImage2D(n.TEXTURE_2D,ne,de,he,le,fe);T.generateMipmaps=!1}else if(U){if(se){let ne=$e(te);t.texStorage2D(n.TEXTURE_2D,Se,de,ne.width,ne.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,le,te)}else t.texImage2D(n.TEXTURE_2D,0,de,he,le,te);d(T)&&f(q),Ee.__version=Z.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function j(I,T,z){if(T.image.length!==6)return;let q=Je(I,T),Q=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+z);let Z=i.get(Q);if(Q.version!==Z.__version||q===!0){t.activeTexture(n.TEXTURE0+z);let Ee=Ke.getPrimaries(Ke.workingColorSpace),oe=T.colorSpace===li?null:Ke.getPrimaries(T.colorSpace),ye=T.colorSpace===li||Ee===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let be=T.isCompressedTexture||T.image[0].isCompressedTexture,te=T.image[0]&&T.image[0].isDataTexture,he=[];for(let K=0;K<6;K++)!be&&!te?he[K]=x(T.image[K],!0,s.maxCubemapSize):he[K]=te?T.image[K].image:T.image[K],he[K]=vt(T,he[K]);let le=he[0],de=r.convert(T.format,T.colorSpace),fe=r.convert(T.type),ke=y(T.internalFormat,de,fe,T.colorSpace),U=T.isVideoTexture!==!0,se=Z.__version===void 0||q===!0,ce=Q.dataReady,Se=S(T,le);ge(n.TEXTURE_CUBE_MAP,T);let ne;if(be){U&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,ke,le.width,le.height);for(let K=0;K<6;K++){ne=he[K].mipmaps;for(let Te=0;Te<ne.length;Te++){let Fe=ne[Te];T.format!==mn?de!==null?U?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,0,0,Fe.width,Fe.height,de,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,ke,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,0,0,Fe.width,Fe.height,de,fe,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,ke,Fe.width,Fe.height,0,de,fe,Fe.data)}}}else{if(ne=T.mipmaps,U&&se){ne.length>0&&Se++;let K=$e(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,ke,K.width,K.height)}for(let K=0;K<6;K++)if(te){U?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,he[K].width,he[K].height,de,fe,he[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ke,he[K].width,he[K].height,0,de,fe,he[K].data);for(let Te=0;Te<ne.length;Te++){let lt=ne[Te].image[K].image;U?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,0,0,lt.width,lt.height,de,fe,lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,ke,lt.width,lt.height,0,de,fe,lt.data)}}else{U?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,de,fe,he[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ke,de,fe,he[K]);for(let Te=0;Te<ne.length;Te++){let Fe=ne[Te];U?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,0,0,de,fe,Fe.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,ke,de,fe,Fe.image[K])}}}d(T)&&f(n.TEXTURE_CUBE_MAP),Z.__version=Q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function xe(I,T,z,q,Q,Z){let Ee=r.convert(z.format,z.colorSpace),oe=r.convert(z.type),ye=y(z.internalFormat,Ee,oe,z.colorSpace),be=i.get(T),te=i.get(z);if(te.__renderTarget=T,!be.__hasExternalTextures){let he=Math.max(1,T.width>>Z),le=Math.max(1,T.height>>Z);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,ye,he,le,T.depth,0,Ee,oe,null):t.texImage2D(Q,Z,ye,he,le,0,Ee,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),_e(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,Q,te.__webglTexture,0,Ne(T)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,Q,te.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(I,T,z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let q=T.depthTexture,Q=q&&q.isDepthTexture?q.type:null,Z=v(T.stencilBuffer,Q),Ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=Ne(T);_e(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,Z,T.width,T.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Z,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Z,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,I)}else{let q=T.textures;for(let Q=0;Q<q.length;Q++){let Z=q[Q],Ee=r.convert(Z.format,Z.colorSpace),oe=r.convert(Z.type),ye=y(Z.internalFormat,Ee,oe,Z.colorSpace),be=Ne(T);z&&_e(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,ye,T.width,T.height):_e(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,ye,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ye,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);let Q=q.__webglTexture,Z=Ne(T);if(T.depthTexture.format===Ds)_e(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Xs)_e(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function He(I){let T=i.get(I),z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=q}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let q=I.texture.mipmaps;q&&q.length>0?ve(T.__webglFramebuffer[0],I):ve(T.__webglFramebuffer,I)}else if(z){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=n.createRenderbuffer(),Ie(T.__webglDepthbuffer[q],I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ie(T.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(I,T,z){let q=i.get(I);T!==void 0&&xe(q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&He(I)}function L(I){let T=I.texture,z=i.get(I),q=i.get(T);I.addEventListener("dispose",C);let Q=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Ee=Q.length>1;if(Ee||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=T.version,a.memory.textures++),Z){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let ye=0;ye<T.mipmaps.length;ye++)z.__webglFramebuffer[oe][ye]=n.createFramebuffer()}else z.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)z.__webglFramebuffer[oe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let oe=0,ye=Q.length;oe<ye;oe++){let be=i.get(Q[oe]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&_e(I)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let ye=Q[oe];z.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);let be=r.convert(ye.format,ye.colorSpace),te=r.convert(ye.type),he=y(ye.internalFormat,be,te,ye.colorSpace,I.isXRRenderTarget===!0),le=Ne(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,he,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),ge(n.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)xe(z.__webglFramebuffer[oe][ye],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye);else xe(z.__webglFramebuffer[oe],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);d(T)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let oe=0,ye=Q.length;oe<ye;oe++){let be=Q[oe],te=i.get(be),he=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),ge(he,be),xe(z.__webglFramebuffer,I,be,n.COLOR_ATTACHMENT0+oe,he,0),d(be)&&f(he)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,q.__webglTexture),ge(oe,T),T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)xe(z.__webglFramebuffer[ye],I,T,n.COLOR_ATTACHMENT0,oe,ye);else xe(z.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,oe,0);d(T)&&f(oe),t.unbindTexture()}I.depthBuffer&&He(I)}function nt(I){let T=I.textures;for(let z=0,q=T.length;z<q;z++){let Q=T[z];if(d(Q)){let Z=_(I),Ee=i.get(Q).__webglTexture;t.bindTexture(Z,Ee),f(Z),t.unbindTexture()}}}let J=[],ee=[];function re(I){if(I.samples>0){if(_e(I)===!1){let T=I.textures,z=I.width,q=I.height,Q=n.COLOR_BUFFER_BIT,Z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(I),oe=T.length>1;if(oe)for(let be=0;be<T.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let ye=I.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let be=0;be<T.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);let te=i.get(T[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,z,q,0,0,z,q,Q,n.NEAREST),c===!0&&(J.length=0,ee.length=0,J.push(n.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(J.push(Z),ee.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<T.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);let te=i.get(T[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ne(I){return Math.min(s.maxSamples,I.samples)}function _e(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pe(I){let T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function vt(I,T){let z=I.colorSpace,q=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Ji&&z!==li&&(Ke.getTransfer(z)===it?(q!==mn||Q!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function $e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=G,this.setTexture3D=N,this.setTextureCube=O,this.rebindTextures=_t,this.setupRenderTarget=L,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=_e}function Ux(n,e){function t(i,s=li){let r,a=Ke.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===ua)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ic)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tc)return n.BYTE;if(i===nc)return n.SHORT;if(i===Hs)return n.UNSIGNED_SHORT;if(i===ha)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===Gs)return n.HALF_FLOAT;if(i===rc)return n.ALPHA;if(i===oc)return n.RGB;if(i===mn)return n.RGBA;if(i===Ds)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===ac)return n.RED;if(i===da)return n.RED_INTEGER;if(i===lc)return n.RG;if(i===pa)return n.RG_INTEGER;if(i===ma)return n.RGBA_INTEGER;if(i===Ur||i===Nr||i===Fr||i===Or)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ga||i===xa||i===_a||i===va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ya||i===ba||i===Ma)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ya||i===ba)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ma)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sa||i===wa||i===Ta||i===Ea||i===Aa||i===Ca||i===Ra||i===Ia||i===Pa||i===La||i===Da||i===Ua||i===Na||i===Fa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ta)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ea)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Aa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ca)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ra)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ia)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===La)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Da)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ua)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Na)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fa)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oa||i===Ba||i===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Oa)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===za||i===Va||i===Ha||i===Ga)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===za)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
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

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dt({vertexShader:Nx,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends si{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,p=null,h=null,m=null,g=null,x=typeof XRWebGLBinding<"u",d=new Ic,f={},_=t.getContextAttributes(),y=null,v=null,S=[],w=[],C=new ze,R=null,b=new en;b.viewport=new ct;let M=new en;M.viewport=new ct;let A=[b,M],P=new Qo,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=S[Y];return j===void 0&&(j=new ks,S[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=S[Y];return j===void 0&&(j=new ks,S[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=S[Y];return j===void 0&&(j=new ks,S[Y]=j),j.getHandSpace()};function H(Y){let j=w.indexOf(Y.inputSource);if(j===-1)return;let xe=S[j];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,l||a),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",N);for(let Y=0;Y<S.length;Y++){let j=w[Y];j!==null&&(w[Y]=null,S[Y].disconnect(j))}F=null,D=null,d.reset();for(let Y in f)delete f[Y];e.setRenderTarget(y),m=null,h=null,p=null,s=null,v=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",G),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ie=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=_.stencil?Xs:Ds,Ie=_.stencil?Ws:Ii);let He={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new pn(h.textureWidth,h.textureHeight,{format:mn,type:Gn,depthTexture:new Er(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let xe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new pn(m.framebufferWidth,m.framebufferHeight,{format:mn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function N(Y){for(let j=0;j<Y.removed.length;j++){let xe=Y.removed[j],Ie=w.indexOf(xe);Ie>=0&&(w[Ie]=null,S[Ie].disconnect(xe))}for(let j=0;j<Y.added.length;j++){let xe=Y.added[j],Ie=w.indexOf(xe);if(Ie===-1){for(let He=0;He<S.length;He++)if(He>=w.length){w.push(xe),Ie=He;break}else if(w[He]===null){w[He]=xe,Ie=He;break}if(Ie===-1)break}let ve=S[Ie];ve&&ve.connect(xe)}}let O=new V,$=new V;function ae(Y,j,xe){O.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(xe.matrixWorld);let Ie=O.distanceTo($),ve=j.projectionMatrix.elements,He=xe.projectionMatrix.elements,_t=ve[14]/(ve[10]-1),L=ve[14]/(ve[10]+1),nt=(ve[9]+1)/ve[5],J=(ve[9]-1)/ve[5],ee=(ve[8]-1)/ve[0],re=(He[8]+1)/He[0],Ne=_t*ee,_e=_t*re,Pe=Ie/(-ee+re),vt=Pe*-ee;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(vt),Y.translateZ(Pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ve[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let $e=_t+Pe,I=L+Pe,T=Ne-vt,z=_e+(Ie-vt),q=nt*L/I*$e,Q=J*L/I*$e;Y.projectionMatrix.makePerspective(T,z,q,Q,$e,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function me(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,xe=Y.far;d.texture!==null&&(d.depthNear>0&&(j=d.depthNear),d.depthFar>0&&(xe=d.depthFar)),P.near=M.near=b.near=j,P.far=M.far=b.far=xe,(F!==P.near||D!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,D=P.far),P.layers.mask=Y.layers.mask|6,b.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let Ie=Y.parent,ve=P.cameras;me(P,Ie);for(let He=0;He<ve.length;He++)me(ve[He],Ie);ve.length===2?ae(P,b,M):P.projectionMatrix.copy(b.projectionMatrix),ge(Y,P,Ie)};function ge(Y,j,xe){xe===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Us*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(P)},this.getCameraTexture=function(Y){return f[Y]};let Je=null;function Qe(Y,j){if(u=j.getViewerPose(l||a),g=j,u!==null){let xe=u.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let Ie=!1;xe.length!==P.cameras.length&&(P.cameras.length=0,Ie=!0);for(let L=0;L<xe.length;L++){let nt=xe[L],J=null;if(m!==null)J=m.getViewport(nt);else{let re=p.getViewSubImage(h,nt);J=re.viewport,L===0&&(e.setRenderTargetTextures(v,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(v))}let ee=A[L];ee===void 0&&(ee=new en,ee.layers.enable(L),ee.viewport=new ct,A[L]=ee),ee.matrix.fromArray(nt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(nt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(J.x,J.y,J.width,J.height),L===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ie===!0&&P.cameras.push(ee)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let L=p.getDepthInformation(xe[0]);L&&L.isValid&&L.texture&&d.init(L,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),p=i.getBinding();for(let L=0;L<xe.length;L++){let nt=xe[L].camera;if(nt){let J=f[nt];J||(J=new Ar,f[nt]=J);let ee=p.getCameraImage(nt);J.sourceTexture=ee}}}}for(let xe=0;xe<S.length;xe++){let Ie=w[xe],ve=S[xe];Ie!==null&&ve!==void 0&&ve.update(Ie,j,l||a)}Je&&Je(Y,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let Be=new gf;Be.setAnimationLoop(Qe),this.setAnimationLoop=function(Y){Je=Y},this.dispose=function(){}}},ss=new Vn,Ox=new yt;function Bx(n,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,pc(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,_,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(d,f):f.isMeshToonMaterial?(r(d,f),p(d,f)):f.isMeshPhongMaterial?(r(d,f),u(d,f)):f.isMeshStandardMaterial?(r(d,f),h(d,f),f.isMeshPhysicalMaterial&&m(d,f,v)):f.isMeshMatcapMaterial?(r(d,f),g(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),x(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?c(d,f,_,y):f.isSpriteMaterial?l(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Ft&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Ft&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let _=e.get(f),y=_.envMap,v=_.envMapRotation;y&&(d.envMap.value=y,ss.copy(v),ss.x*=-1,ss.y*=-1,ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),d.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(ss)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,_,y){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*_,d.scale.value=y*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function p(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function h(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,_){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ft&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function x(d,f){let _=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kx(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function l(_,y){let v=s[_.id];v===void 0&&(g(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",d));let S=y.program;i.updateUBOMapping(_,S);let w=e.render.frame;r[_.id]!==w&&(h(_),r[_.id]=w)}function u(_){let y=p();_.__bindingPointIndex=y;let v=n.createBuffer(),S=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function p(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let y=s[_.id],v=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,C=v.length;w<C;w++){let R=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,M=R.length;b<M;b++){let A=R[b];if(m(A,w,b,S)===!0){let P=A.__offset,F=Array.isArray(A.value)?A.value:[A.value],D=0;for(let H=0;H<F.length;H++){let G=F[H],N=x(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,P+D,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,D),D+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(_,y,v,S){let w=_.value,C=y+"_"+v;if(S[C]===void 0)return typeof w=="number"||typeof w=="boolean"?S[C]=w:S[C]=w.clone(),!0;{let R=S[C];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return S[C]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(_){let y=_.uniforms,v=0,S=16;for(let C=0,R=y.length;C<R;C++){let b=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,A=b.length;M<A;M++){let P=b[M],F=Array.isArray(P.value)?P.value:[P.value];for(let D=0,H=F.length;D<H;D++){let G=F[D],N=x(G),O=v%S,$=O%N.boundary,ae=O+$;v+=$,ae!==0&&S-ae<N.storage&&(v+=S-ae),P.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=N.storage}}}let w=v%S;return w>0&&(v+=S-w),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function d(_){let y=_.target;y.removeEventListener("dispose",d);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Za=class{constructor(e={}){let{canvas:t=Vu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),d=null,f=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=Nt;let w=0,C=0,R=null,b=-1,M=null,A=new ct,P=new ct,F=null,D=new Ye(0),H=0,G=t.width,N=t.height,O=1,$=null,ae=null,me=new ct(0,0,G,N),ge=new ct(0,0,G,N),Je=!1,Qe=new wr,Be=!1,Y=!1,j=new yt,xe=new V,Ie=new ct,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function _t(){return R===null?O:1}let L=i;function nt(E,B){return t.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ne,!1),L===null){let B="webgl2";if(L=nt(B,E),L===null)throw nt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,ee,re,Ne,_e,Pe,vt,$e,I,T,z,q,Q,Z,Ee,oe,ye,be,te,he,le,de,fe,ke;function U(){J=new ig(L),J.init(),de=new Ux(L,J),ee=new $0(L,J,e,de),re=new Lx(L,J),ee.reversedDepthBuffer&&h&&re.buffers.depth.setReversed(!0),Ne=new og(L),_e=new vx,Pe=new Dx(L,J,re,_e,ee,de,Ne),vt=new j0(v),$e=new ng(v),I=new fp(L),fe=new Z0(L,I),T=new sg(L,I,Ne,fe),z=new lg(L,T,I,Ne),te=new ag(L,ee,Pe),oe=new K0(_e),q=new _x(v,vt,$e,J,ee,fe,oe),Q=new Bx(v,_e),Z=new bx,Ee=new Ax(J),be=new Y0(v,vt,$e,re,z,m,c),ye=new Ix(v,z,ee),ke=new kx(L,Ne,ee,re),he=new J0(L,J,Ne),le=new rg(L,J,Ne),Ne.programs=q.programs,v.capabilities=ee,v.extensions=J,v.properties=_e,v.renderLists=Z,v.shadowMap=ye,v.state=re,v.info=Ne}U();let se=new Pc(v,L);this.xr=se,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(G,N,!1))},this.getSize=function(E){return E.set(G,N)},this.setSize=function(E,B,W=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,N=B,t.width=Math.floor(E*O),t.height=Math.floor(B*O),W===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(G*O,N*O).floor()},this.setDrawingBufferSize=function(E,B,W){G=E,N=B,O=W,t.width=Math.floor(E*W),t.height=Math.floor(B*W),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,B,W,X){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,B,W,X),re.viewport(A.copy(me).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(ge)},this.setScissor=function(E,B,W,X){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,B,W,X),re.scissor(P.copy(ge).multiplyScalar(O).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(E){re.setScissorTest(Je=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){ae=E},this.getClearColor=function(E){return E.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,W=!0){let X=0;if(E){let k=!1;if(R!==null){let ie=R.texture.format;k=ie===ma||ie===pa||ie===da}if(k){let ie=R.texture.type,pe=ie===Gn||ie===Ii||ie===Hs||ie===Ws||ie===ua||ie===fa,we=be.getClearColor(),Me=be.getClearAlpha(),De=we.r,Ue=we.g,Ae=we.b;pe?(g[0]=De,g[1]=Ue,g[2]=Ae,g[3]=Me,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=De,x[1]=Ue,x[2]=Ae,x[3]=Me,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}B&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),be.dispose(),Z.dispose(),Ee.dispose(),_e.dispose(),vt.dispose(),$e.dispose(),z.dispose(),fe.dispose(),ke.dispose(),q.dispose(),se.dispose(),se.removeEventListener("sessionstart",On),se.removeEventListener("sessionend",ih),Fi.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Ne.autoReset,B=ye.enabled,W=ye.autoUpdate,X=ye.needsUpdate,k=ye.type;U(),Ne.autoReset=E,ye.enabled=B,ye.autoUpdate=W,ye.needsUpdate=X,ye.type=k}function ne(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function K(E){let B=E.target;B.removeEventListener("dispose",K),Te(B)}function Te(E){Fe(E),_e.remove(E)}function Fe(E){let B=_e.get(E).programs;B!==void 0&&(B.forEach(function(W){q.releaseProgram(W)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,W,X,k,ie){B===null&&(B=ve);let pe=k.isMesh&&k.matrixWorld.determinant()<0,we=ld(E,B,W,X,k);re.setMaterial(X,pe);let Me=W.index,De=1;if(X.wireframe===!0){if(Me=T.getWireframeAttribute(W),Me===void 0)return;De=2}let Ue=W.drawRange,Ae=W.attributes.position,We=Ue.start*De,rt=(Ue.start+Ue.count)*De;ie!==null&&(We=Math.max(We,ie.start*De),rt=Math.min(rt,(ie.start+ie.count)*De)),Me!==null?(We=Math.max(We,0),rt=Math.min(rt,Me.count)):Ae!=null&&(We=Math.max(We,0),rt=Math.min(rt,Ae.count));let xt=rt-We;if(xt<0||xt===1/0)return;fe.setup(k,X,we,W,Me);let ht,ot=he;if(Me!==null&&(ht=I.get(Me),ot=le,ot.setIndex(ht)),k.isMesh)X.wireframe===!0?(re.setLineWidth(X.wireframeLinewidth*_t()),ot.setMode(L.LINES)):ot.setMode(L.TRIANGLES);else if(k.isLine){let Re=X.linewidth;Re===void 0&&(Re=1),re.setLineWidth(Re*_t()),k.isLineSegments?ot.setMode(L.LINES):k.isLineLoop?ot.setMode(L.LINE_LOOP):ot.setMode(L.LINE_STRIP)}else k.isPoints?ot.setMode(L.POINTS):k.isSprite&&ot.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))ot.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Re=k._multiDrawStarts,pt=k._multiDrawCounts,je=k._multiDrawCount,nn=Me?I.get(Me).bytesPerElement:1,ms=_e.get(X).currentProgram.getUniforms();for(let sn=0;sn<je;sn++)ms.setValue(L,"_gl_DrawID",sn),ot.render(Re[sn]/nn,pt[sn])}else if(k.isInstancedMesh)ot.renderInstances(We,xt,k.count);else if(W.isInstancedBufferGeometry){let Re=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,pt=Math.min(W.instanceCount,Re);ot.renderInstances(We,xt,pt)}else ot.render(We,xt)};function lt(E,B,W){E.transparent===!0&&E.side===Vt&&E.forceSinglePass===!1?(E.side=Ft,E.needsUpdate=!0,eo(E,B,W),E.side=En,E.needsUpdate=!0,eo(E,B,W),E.side=Vt):eo(E,B,W)}this.compile=function(E,B,W=null){W===null&&(W=E),f=Ee.get(W),f.init(B),y.push(f),W.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),E!==W&&E.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();let X=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ie=k.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){let we=ie[pe];lt(we,W,k),X.add(we)}else lt(ie,W,k),X.add(ie)}),f=y.pop(),X},this.compileAsync=function(E,B,W=null){let X=this.compile(E,B,W);return new Promise(k=>{function ie(){if(X.forEach(function(pe){_e.get(pe).currentProgram.isReady()&&X.delete(pe)}),X.size===0){k(E);return}setTimeout(ie,10)}J.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let et=null;function Yn(E){et&&et(E)}function On(){Fi.stop()}function ih(){Fi.start()}let Fi=new gf;Fi.setAnimationLoop(Yn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(E){et=E,se.setAnimationLoop(E),E===null?Fi.stop():Fi.start()},se.addEventListener("sessionstart",On),se.addEventListener("sessionend",ih),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(B),B=se.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,B,R),f=Ee.get(E,y.length),f.init(B),y.push(f),j.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Qe.setFromProjectionMatrix(j,Tn,B.reversedDepth),Y=this.localClippingEnabled,Be=oe.init(this.clippingPlanes,Y),d=Z.get(E,_.length),d.init(),_.push(d),se.enabled===!0&&se.isPresenting===!0){let ie=v.xr.getDepthSensingMesh();ie!==null&&fl(ie,B,-1/0,v.sortObjects)}fl(E,B,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort($,ae),He=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,He&&be.addToRenderList(d,E),this.info.render.frame++,Be===!0&&oe.beginShadows();let W=f.state.shadowsArray;ye.render(W,E,B),Be===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=d.opaque,k=d.transmissive;if(f.setupLights(),B.isArrayCamera){let ie=B.cameras;if(k.length>0)for(let pe=0,we=ie.length;pe<we;pe++){let Me=ie[pe];rh(X,k,E,Me)}He&&be.render(E);for(let pe=0,we=ie.length;pe<we;pe++){let Me=ie[pe];sh(d,E,Me,Me.viewport)}}else k.length>0&&rh(X,k,E,B),He&&be.render(E),sh(d,E,B);R!==null&&C===0&&(Pe.updateMultisampleRenderTarget(R),Pe.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,B),fe.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],Be===!0&&oe.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function fl(E,B,W,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Qe.intersectsSprite(E)){X&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);let pe=z.update(E),we=E.material;we.visible&&d.push(E,pe,we,W,Ie.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Qe.intersectsObject(E))){let pe=z.update(E),we=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ie.copy(pe.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(we)){let Me=pe.groups;for(let De=0,Ue=Me.length;De<Ue;De++){let Ae=Me[De],We=we[Ae.materialIndex];We&&We.visible&&d.push(E,pe,We,W,Ie.z,Ae)}}else we.visible&&d.push(E,pe,we,W,Ie.z,null)}}let ie=E.children;for(let pe=0,we=ie.length;pe<we;pe++)fl(ie[pe],B,W,X)}function sh(E,B,W,X){let k=E.opaque,ie=E.transmissive,pe=E.transparent;f.setupLightsView(W),Be===!0&&oe.setGlobalState(v.clippingPlanes,W),X&&re.viewport(A.copy(X)),k.length>0&&Qr(k,B,W),ie.length>0&&Qr(ie,B,W),pe.length>0&&Qr(pe,B,W),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function rh(E,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new pn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Gs:Gn,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let ie=f.state.transmissionRenderTarget[X.id],pe=X.viewport||A;ie.setSize(pe.z*v.transmissionResolutionScale,pe.w*v.transmissionResolutionScale);let we=v.getRenderTarget(),Me=v.getActiveCubeFace(),De=v.getActiveMipmapLevel();v.setRenderTarget(ie),v.getClearColor(D),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),He&&be.render(W);let Ue=v.toneMapping;v.toneMapping=ai;let Ae=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Be===!0&&oe.setGlobalState(v.clippingPlanes,X),Qr(E,W,X),Pe.updateMultisampleRenderTarget(ie),Pe.updateRenderTargetMipmap(ie),J.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let rt=0,xt=B.length;rt<xt;rt++){let ht=B[rt],ot=ht.object,Re=ht.geometry,pt=ht.material,je=ht.group;if(pt.side===Vt&&ot.layers.test(X.layers)){let nn=pt.side;pt.side=Ft,pt.needsUpdate=!0,oh(ot,W,X,Re,pt,je),pt.side=nn,pt.needsUpdate=!0,We=!0}}We===!0&&(Pe.updateMultisampleRenderTarget(ie),Pe.updateRenderTargetMipmap(ie))}v.setRenderTarget(we,Me,De),v.setClearColor(D,H),Ae!==void 0&&(X.viewport=Ae),v.toneMapping=Ue}function Qr(E,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ie=E.length;k<ie;k++){let pe=E[k],we=pe.object,Me=pe.geometry,De=pe.group,Ue=pe.material;Ue.allowOverride===!0&&X!==null&&(Ue=X),we.layers.test(W.layers)&&oh(we,B,W,Me,Ue,De)}}function oh(E,B,W,X,k,ie){E.onBeforeRender(v,B,W,X,k,ie),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(v,B,W,X,E,ie),k.transparent===!0&&k.side===Vt&&k.forceSinglePass===!1?(k.side=Ft,k.needsUpdate=!0,v.renderBufferDirect(W,B,X,k,E,ie),k.side=En,k.needsUpdate=!0,v.renderBufferDirect(W,B,X,k,E,ie),k.side=Vt):v.renderBufferDirect(W,B,X,k,E,ie),E.onAfterRender(v,B,W,X,k,ie)}function eo(E,B,W){B.isScene!==!0&&(B=ve);let X=_e.get(E),k=f.state.lights,ie=f.state.shadowsArray,pe=k.state.version,we=q.getParameters(E,k.state,ie,B,W),Me=q.getProgramCacheKey(we),De=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?$e:vt).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,De===void 0&&(E.addEventListener("dispose",K),De=new Map,X.programs=De);let Ue=De.get(Me);if(Ue!==void 0){if(X.currentProgram===Ue&&X.lightsStateVersion===pe)return lh(E,we),Ue}else we.uniforms=q.getUniforms(E),E.onBeforeCompile(we,v),Ue=q.acquireProgram(we,Me),De.set(Me,Ue),X.uniforms=we.uniforms;let Ae=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=oe.uniform),lh(E,we),X.needsLights=hd(E),X.lightsStateVersion=pe,X.needsLights&&(Ae.ambientLightColor.value=k.state.ambient,Ae.lightProbe.value=k.state.probe,Ae.directionalLights.value=k.state.directional,Ae.directionalLightShadows.value=k.state.directionalShadow,Ae.spotLights.value=k.state.spot,Ae.spotLightShadows.value=k.state.spotShadow,Ae.rectAreaLights.value=k.state.rectArea,Ae.ltc_1.value=k.state.rectAreaLTC1,Ae.ltc_2.value=k.state.rectAreaLTC2,Ae.pointLights.value=k.state.point,Ae.pointLightShadows.value=k.state.pointShadow,Ae.hemisphereLights.value=k.state.hemi,Ae.directionalShadowMap.value=k.state.directionalShadowMap,Ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ae.spotShadowMap.value=k.state.spotShadowMap,Ae.spotLightMatrix.value=k.state.spotLightMatrix,Ae.spotLightMap.value=k.state.spotLightMap,Ae.pointShadowMap.value=k.state.pointShadowMap,Ae.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ue,X.uniformsList=null,Ue}function ah(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Js.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function lh(E,B){let W=_e.get(E);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function ld(E,B,W,X,k){B.isScene!==!0&&(B=ve),Pe.resetTextureUnits();let ie=B.fog,pe=X.isMeshStandardMaterial?B.environment:null,we=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ji,Me=(X.isMeshStandardMaterial?$e:vt).get(X.envMap||pe),De=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ue=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ae=!!W.morphAttributes.position,We=!!W.morphAttributes.normal,rt=!!W.morphAttributes.color,xt=ai;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(xt=v.toneMapping);let ht=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ot=ht!==void 0?ht.length:0,Re=_e.get(X),pt=f.state.lights;if(Be===!0&&(Y===!0||E!==M)){let Gt=E===M&&X.id===b;oe.setState(X,E,Gt)}let je=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==pt.state.version||Re.outputColorSpace!==we||k.isBatchedMesh&&Re.batching===!1||!k.isBatchedMesh&&Re.batching===!0||k.isBatchedMesh&&Re.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Re.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Re.instancing===!1||!k.isInstancedMesh&&Re.instancing===!0||k.isSkinnedMesh&&Re.skinning===!1||!k.isSkinnedMesh&&Re.skinning===!0||k.isInstancedMesh&&Re.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Re.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Re.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Re.instancingMorph===!1&&k.morphTexture!==null||Re.envMap!==Me||X.fog===!0&&Re.fog!==ie||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==oe.numPlanes||Re.numIntersection!==oe.numIntersection)||Re.vertexAlphas!==De||Re.vertexTangents!==Ue||Re.morphTargets!==Ae||Re.morphNormals!==We||Re.morphColors!==rt||Re.toneMapping!==xt||Re.morphTargetsCount!==ot)&&(je=!0):(je=!0,Re.__version=X.version);let nn=Re.currentProgram;je===!0&&(nn=eo(X,B,k));let ms=!1,sn=!1,ir=!1,mt=nn.getUniforms(),hn=Re.uniforms;if(re.useProgram(nn.program)&&(ms=!0,sn=!0,ir=!0),X.id!==b&&(b=X.id,sn=!0),ms||M!==E){re.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),mt.setValue(L,"projectionMatrix",E.projectionMatrix),mt.setValue(L,"viewMatrix",E.matrixWorldInverse);let jt=mt.map.cameraPosition;jt!==void 0&&jt.setValue(L,xe.setFromMatrixPosition(E.matrixWorld)),ee.logarithmicDepthBuffer&&mt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&mt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,sn=!0,ir=!0)}if(k.isSkinnedMesh){mt.setOptional(L,k,"bindMatrix"),mt.setOptional(L,k,"bindMatrixInverse");let Gt=k.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),mt.setValue(L,"boneTexture",Gt.boneTexture,Pe))}k.isBatchedMesh&&(mt.setOptional(L,k,"batchingTexture"),mt.setValue(L,"batchingTexture",k._matricesTexture,Pe),mt.setOptional(L,k,"batchingIdTexture"),mt.setValue(L,"batchingIdTexture",k._indirectTexture,Pe),mt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&mt.setValue(L,"batchingColorTexture",k._colorsTexture,Pe));let un=W.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&te.update(k,W,nn),(sn||Re.receiveShadow!==k.receiveShadow)&&(Re.receiveShadow=k.receiveShadow,mt.setValue(L,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(hn.envMap.value=Me,hn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(hn.envMapIntensity.value=B.environmentIntensity),sn&&(mt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Re.needsLights&&cd(hn,ir),ie&&X.fog===!0&&Q.refreshFogUniforms(hn,ie),Q.refreshMaterialUniforms(hn,X,O,N,f.state.transmissionRenderTarget[E.id]),Js.upload(L,ah(Re),hn,Pe)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Js.upload(L,ah(Re),hn,Pe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&mt.setValue(L,"center",k.center),mt.setValue(L,"modelViewMatrix",k.modelViewMatrix),mt.setValue(L,"normalMatrix",k.normalMatrix),mt.setValue(L,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Gt=X.uniformsGroups;for(let jt=0,dl=Gt.length;jt<dl;jt++){let Oi=Gt[jt];ke.update(Oi,nn),ke.bind(Oi,nn)}}return nn}function cd(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function hd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,B,W){let X=_e.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),_e.get(E.texture).__webglTexture=B,_e.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let W=_e.get(E);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let ud=L.createFramebuffer();this.setRenderTarget=function(E,B=0,W=0){R=E,w=B,C=W;let X=!0,k=null,ie=!1,pe=!1;if(E){let Me=_e.get(E);if(Me.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Me.__webglFramebuffer===void 0)Pe.setupRenderTarget(E);else if(Me.__hasExternalTextures)Pe.rebindTextures(E,_e.get(E.texture).__webglTexture,_e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ae=E.depthTexture;if(Me.__boundDepthTexture!==Ae){if(Ae!==null&&_e.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(E)}}let De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(pe=!0);let Ue=_e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ue[B])?k=Ue[B][W]:k=Ue[B],ie=!0):E.samples>0&&Pe.useMultisampledRTT(E)===!1?k=_e.get(E).__webglMultisampledFramebuffer:Array.isArray(Ue)?k=Ue[W]:k=Ue,A.copy(E.viewport),P.copy(E.scissor),F=E.scissorTest}else A.copy(me).multiplyScalar(O).floor(),P.copy(ge).multiplyScalar(O).floor(),F=Je;if(W!==0&&(k=ud),re.bindFramebuffer(L.FRAMEBUFFER,k)&&X&&re.drawBuffers(E,k),re.viewport(A),re.scissor(P),re.setScissorTest(F),ie){let Me=_e.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,W)}else if(pe){let Me=B;for(let De=0;De<E.textures.length;De++){let Ue=_e.get(E.textures[De]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+De,Ue.__webglTexture,W,Me)}}else if(E!==null&&W!==0){let Me=_e.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Me.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(E,B,W,X,k,ie,pe,we=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){re.bindFramebuffer(L.FRAMEBUFFER,Me);try{let De=E.textures[we],Ue=De.format,Ae=De.type;if(!ee.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&W>=0&&W<=E.height-k&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+we),L.readPixels(B,W,X,k,de.convert(Ue),de.convert(Ae),ie))}finally{let De=R!==null?_e.get(R).__webglFramebuffer:null;re.bindFramebuffer(L.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(E,B,W,X,k,ie,pe,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me)if(B>=0&&B<=E.width-X&&W>=0&&W<=E.height-k){re.bindFramebuffer(L.FRAMEBUFFER,Me);let De=E.textures[we],Ue=De.format,Ae=De.type;if(!ee.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,We),L.bufferData(L.PIXEL_PACK_BUFFER,ie.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+we),L.readPixels(B,W,X,k,de.convert(Ue),de.convert(Ae),0);let rt=R!==null?_e.get(R).__webglFramebuffer:null;re.bindFramebuffer(L.FRAMEBUFFER,rt);let xt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Hu(L,xt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,We),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ie),L.deleteBuffer(We),L.deleteSync(xt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,W=0){let X=Math.pow(2,-W),k=Math.floor(E.image.width*X),ie=Math.floor(E.image.height*X),pe=B!==null?B.x:0,we=B!==null?B.y:0;Pe.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,pe,we,k,ie),re.unbindTexture()};let fd=L.createFramebuffer(),dd=L.createFramebuffer();this.copyTextureToTexture=function(E,B,W=null,X=null,k=0,ie=null){ie===null&&(k!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=k,k=0):ie=0);let pe,we,Me,De,Ue,Ae,We,rt,xt,ht=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(W!==null)pe=W.max.x-W.min.x,we=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,De=W.min.x,Ue=W.min.y,Ae=W.isBox3?W.min.z:0;else{let un=Math.pow(2,-k);pe=Math.floor(ht.width*un),we=Math.floor(ht.height*un),E.isDataArrayTexture?Me=ht.depth:E.isData3DTexture?Me=Math.floor(ht.depth*un):Me=1,De=0,Ue=0,Ae=0}X!==null?(We=X.x,rt=X.y,xt=X.z):(We=0,rt=0,xt=0);let ot=de.convert(B.format),Re=de.convert(B.type),pt;B.isData3DTexture?(Pe.setTexture3D(B,0),pt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Pe.setTexture2DArray(B,0),pt=L.TEXTURE_2D_ARRAY):(Pe.setTexture2D(B,0),pt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let je=L.getParameter(L.UNPACK_ROW_LENGTH),nn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ms=L.getParameter(L.UNPACK_SKIP_PIXELS),sn=L.getParameter(L.UNPACK_SKIP_ROWS),ir=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ht.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ht.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,De),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ue),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ae);let mt=E.isDataArrayTexture||E.isData3DTexture,hn=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let un=_e.get(E),Gt=_e.get(B),jt=_e.get(un.__renderTarget),dl=_e.get(Gt.__renderTarget);re.bindFramebuffer(L.READ_FRAMEBUFFER,jt.__webglFramebuffer),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,dl.__webglFramebuffer);for(let Oi=0;Oi<Me;Oi++)mt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.get(E).__webglTexture,k,Ae+Oi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.get(B).__webglTexture,ie,xt+Oi)),L.blitFramebuffer(De,Ue,pe,we,We,rt,pe,we,L.DEPTH_BUFFER_BIT,L.NEAREST);re.bindFramebuffer(L.READ_FRAMEBUFFER,null),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||_e.has(E)){let un=_e.get(E),Gt=_e.get(B);re.bindFramebuffer(L.READ_FRAMEBUFFER,fd),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,dd);for(let jt=0;jt<Me;jt++)mt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,un.__webglTexture,k,Ae+jt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,un.__webglTexture,k),hn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Gt.__webglTexture,ie,xt+jt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Gt.__webglTexture,ie),k!==0?L.blitFramebuffer(De,Ue,pe,we,We,rt,pe,we,L.COLOR_BUFFER_BIT,L.NEAREST):hn?L.copyTexSubImage3D(pt,ie,We,rt,xt+jt,De,Ue,pe,we):L.copyTexSubImage2D(pt,ie,We,rt,De,Ue,pe,we);re.bindFramebuffer(L.READ_FRAMEBUFFER,null),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else hn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(pt,ie,We,rt,xt,pe,we,Me,ot,Re,ht.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(pt,ie,We,rt,xt,pe,we,Me,ot,ht.data):L.texSubImage3D(pt,ie,We,rt,xt,pe,we,Me,ot,Re,ht):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ie,We,rt,pe,we,ot,Re,ht.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ie,We,rt,ht.width,ht.height,ot,ht.data):L.texSubImage2D(L.TEXTURE_2D,ie,We,rt,pe,we,ot,Re,ht);L.pixelStorei(L.UNPACK_ROW_LENGTH,je),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,nn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ms),L.pixelStorei(L.UNPACK_SKIP_ROWS,sn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ir),ie===0&&B.generateMipmaps&&L.generateMipmap(pt),re.unbindTexture()},this.initRenderTarget=function(E){_e.get(E).__webglFramebuffer===void 0&&Pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Pe.setTextureCube(E,0):E.isData3DTexture?Pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pe.setTexture2DArray(E,0):Pe.setTexture2D(E,0),re.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,re.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var{sin:Ks,cos:Dc,max:bf}=Math,Mf=Bn.map((n,e)=>({rate:n.rate,flex:e===10||e===11?1.65:e===5||e===8?.32:.83,sweep:.7+n.lift*.38,finRate:n.rate*(e<12?1.28:1.72),fan:1,turn:5+n.speed*.084,coast:n.coast,cycle:1.1+n.rate*.2,lift:n.lift}));function Sf(n,e,t,i,s){let r=n.clock,a=n.beat,o=Bn[e-12],c=s?563:325,l=bf(0,Dc(a))**3;if(Zn(e)){let u=c-n.bed*11;if(gs(e))return{dx:0,dy:(u-n.y)*5};let p=.07+.93*(.5+.5*Ks(r*o.rate*.34))**2,h=e===42?bf(0,Ks(a))**3*19:e===40?l*8:e===29?l*14:0;t=n.feeding?Math.max(-44,Math.min(44,t)):n.dir*o.speed*(e===42?l*4:e===45||e===47?p+.42:p*1.6),i=(u-h-n.y)*6}else n.feeding||(s||(i+=(147+(o.lane-150)*.38-n.y)*.41),e>=33&&e<=35?(t=t*.55+7*Ks(.65*r),i=i*.36+10-54*l+(s?o.lane-n.y:223-n.y)*.48):e===36||e===37?(t*=.48+2.2*l,i+=Ks(a*.5)*19):e===26||e===27?(t*=.74,i+=18*Dc(1.9*r)):e===24||e===32?(t*=.76+.62*l,i+=17*Ks(a-.45)):e===30||e===28?(t*=.55+2*l,i-=22*l):e===22||e===23?i+=17*Ks(a):e===15||e===12?i+=22*Dc(r*2.3):e===46&&(i+=(s?182-n.y:164-n.y)*1.4,t*=.66));return{dx:t,dy:i}}var{sin:wf,cos:nM,abs:kr,exp:zx,hypot:Vx}=Math;function gn(n,e,t,i,s,r,a,o,c){return{rate:n,flex:e,sweep:t,finRate:i,fan:s,turn:r,coast:a,cycle:o,lift:c}}var Hx=[gn(8.7,.96,1,9.1,1,10,.43,3.4,1),gn(6.9,.73,1.22,5.8,.76,8,.39,2.1,.69),gn(5.4,.57,.74,8.7,1.35,7.6,.22,2.3,.87),gn(11,1.14,1.03,10,.86,12,.68,3.9,.8),gn(9.6,.79,1.23,4.5,.55,10,.53,2,.43),gn(9.1,1.12,1.15,8.1,1,11,.47,3,1.13),gn(5.1,.65,.81,6.2,1.1,6.6,.27,1.55,.81),gn(5,.34,.56,17.3,1.4,9,.29,2.6,.76),gn(3.8,.71,.73,3.3,1.24,5.8,.48,1.27,.54),gn(5.7,.64,.79,7.5,1.65,7.4,.41,2.2,.84),gn(8.2,.45,1.35,4.1,.48,10,.81,1.64,.27),gn(8.5,.78,.94,10.6,1.13,10.4,.39,3.6,1.04),...Mf],zr=n=>Hx[At(n)];function $a(n){let e=zr(n.k),t=.5+.5*wf(n.clock*e.cycle);return 1-e.coast*(1-t*t)}function Tf(n,e){let t=zr(n.k),i=Vx(n.vx,n.vy),s=(u,p,h)=>u+(p-u)*(1-zx(-e*h)),r=t.turn*(n.feeding?1.32:1)/Math.sqrt(n.size),a=n.trapped?n.dir:Math.tanh(n.vx/(n.feeding?15:At(n.k)>=12?1.95:10));n.face=s(n.face,a,r),n.trunk=s(n.trunk,n.face,r*1.42),n.tailFace=s(n.tailFace,n.trunk,r*1.13),n.tipFace=s(n.tipFace,n.tailFace,r*1.28),n.turn=n.face-n.tailFace;let o=n.dir*n.vx<0&&!n.trapped&&!n.air;n.coil=s(n.coil,o?1:Math.min(1,kr(n.turn)),r*(o?1.2:.76)),n.wing=s(n.wing,n.air?1:0,15),n.effort=s(n.effort,Math.min(1,i/100+kr(n.turn)*.65+n.fear),9);let c=(1-$a(n))*(1-Math.max(n.effort**2,n.pulse));n.beat+=e*(t.rate*(.69+n.effort*.97)*(1-.73*c)+n.pulse*19)*(1-.84*n.wing)/n.size,n.finBeat+=e*(t.finRate*(1.12-.25*n.effort+.36*kr(n.turn))+n.pulse*13)*(1-.86*n.wing)/Math.sqrt(n.size);let l=Math.atan2(n.vy,kr(n.vx)+(n.air?1:23))*n.face;n.pitch=s(n.pitch,l,n.air?25:9),n.tailPitch=s(n.tailPitch,n.pitch,n.air?15:7)}function Ef(n){let e=zr(n.k),t=n.beat,s=(.48+n.effort*.97+n.pulse*2.1)*(1-(1-$a(n))*(1-n.effort**2))*(1-.88*n.wing),r=Math.min(1,.73*n.coil+.67*kr(n.turn)),a=Math.tanh((n.pitch-n.tailPitch)*3)*n.trunk,o=(6.3*r+2.35*a)*(.39+.61*e.flex);function c(l){let u=Math.max(0,(6-l)/19);return u*u*(o+1.86*e.flex*s*wf(t-2.25*u))}return{offset:c,push:s,bend:r,g:e}}var as=(n,e,t)=>Math.min(t,Math.max(e,n)),{sin:Vr,cos:Hr,abs:Af,random:Ka,hypot:Gx}=Math,ja=class{constructor(e,t,i,s){this.k=e;this.x=t;this.y=i;this.dir=s;this.trunk=this.tipFace=this.tailFace=this.face=s,this.vx=gs(At(e))?0:s*32}k;x;y;dir;density=1;bed=Math.random();feeding;chomp=0;vx=0;vy=0;face=1;beat=Ka()*6;clock=Ka()*8;fear=0;air=!1;next=2.2;launch=!1;recovery=0;pitch=0;tailFace=1;wing=0;effort=0;caughtTime=0;pulse=0;turn=0;coil=0;trunk=1;tipFace=1;tailPitch=0;finBeat=this.beat*1.3;pose(e){Tf(this,e)}capture(){this.trapped=!0,this.launch=!1,this.caughtTime=0,this.dir=this.face>=0?1:-1}trapped=!1;size=.84+Ka()*.3;update(e,t,i,s){if(this.clock+=e,this.fear=Math.max(0,this.fear-e*1.4),this.trapped){this.caughtTime+=e;let f=this.caughtTime;this.pulse=Math.min(1,f*18)*Math.exp(-f*1.35)*(.35+.65*Math.pow(Hr(f*10/this.size),2)),this.vx*=Math.exp(-e*7),this.vy*=Math.exp(-e*7),this.pose(e);return}if(this.recovery=Math.max(0,this.recovery-e),this.air){this.vy+=386*e,this.y+=this.vy*e,this.x+=this.vx*e,this.y>=106&&(this.air=!1,this.recovery=.72,s(this.x,106)),this.pose(e);return}let r=At(this.k),a=Jn[r],o=r===4&&i,c=i?106:135,l=i?594:330;o&&(this.next-=e),this.x<58+Math.max(0,-this.vx)*.16&&(this.dir=1),this.x>347-Math.max(0,this.vx)*.16&&(this.dir=-1),o&&this.next<0&&!this.fear&&Af(this.vx)>20&&this.dir*this.vx>0&&(this.dir===1?this.x>101&&this.x<199:this.x<304&&this.x>206)&&(this.launch=!0);let u=this.clock,p=zr(this.k),h=!i&&t.length>5;this.density+=(Math.max(.67,1-.052*Math.max(0,t.length-5))-this.density)*(1-Math.exp(-4*e))*(i?0:1);let m=$a(this)-1+p.coast*.625,g=this.dir*(a.speed*(1+m*.86)+5*Hr(u*.78)),x=p.lift*(25*Vr(u*p.cycle*.64)+16*Hr(u*.8));for(let f of t){if(f===this||f.trapped||f.air)continue;let _=this.x-f.x,y=this.y-f.y,v=Gx(_,y*(h?1.55:1))||1;h&&v<75?(g+=_/v*(75-v)*1.85,x+=y/v*(75-v)*3.1):v<51?(g+=_/v*(51-v)*2,x+=y/v*(51-v)*2):!h&&v<130&&At(f.k)===r&&(x+=f.vy*.2-y*.25,g-=_*.18)}i&&(x+=(a.lane-this.y)*.58),r===7&&(g*=.65+.32*Vr(u*2),x*=.7),r===10&&(x*=.56),r===11&&(x+=25*Vr(u*2.9)),r===9&&(x+=20*Vr(u*1.6)),o&&(x=(163-this.y)*1.8+x*.35),this.launch?(g=125*this.dir,x=-183):(this.y<c+44&&(x+=(c+44-this.y)*3),this.y>l-38&&(x-=(this.y-l+38)*3)),this.feeding&&(g=this.feeding.x,x=this.feeding.y,Af(g)>8&&(this.dir=Math.sign(g))),r>=12&&({dx:g,dy:x}=Sf(this,r,g,x,i));let d=1-Math.exp(-e*(this.feeding||this.launch?7:this.recovery>.5?6:this.fear?3:4));this.vx+=(g-this.vx)*d,this.vy+=(x-this.vy)*d,this.x=as(this.x+this.vx*e,26,379),this.y=as(this.y+this.vy*e,c,l),this.launch&&this.y<=106&&(this.launch=!1,this.air=!0,this.next=6+Ka()*4,s(this.x,106)),this.pose(e)}flee(e,t){this.launch=!1;let i=Math.atan2(this.y-t,this.x-e);this.dir=Hr(i)>0?1:-1,this.vx=Hr(i)*182,this.vy=Vr(i)*150,this.fear=1}};function Uc(n,e,t,i,s){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,s),r.addColorStop(1,s.slice(0,7)+"00"),n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}var{sin:Rn,cos:Rf,abs:Wx}=Math,Qa=["#ff648f","#ffbc58","#fbff97","#42ffd0","#52cdff","#8971ff","#ee74ff"],Xx=["#ffbc47","#62deff","#ff9269","#7df3ce"];function If(){let n=document.createElement("canvas");return n.width=192,n.height=160,n.getContext("2d")}var Pi,xn;function Cf(n,e,t,i,s){i<.38||(Uc(n,e,t,i*2.7,s+"74"),n.fillStyle=s,n.fillRect(e-.38,t-i,.76,2*i),n.fillRect(e-i*.78,t-.38,i*1.56,.76),n.fillStyle="#ffffed",n.fillRect(e-.57,t-.57,1.14,1.14))}function qx(n,e,t,i,s){let r=e*.86+t*.48,a=Rn(r)*7;xn??=If(),xn.save(),xn.translate(96,80),xn.scale(2,2);let o=9+5*Rn(r*.83),c=i?xn.createLinearGradient(-75+a,-27-o,75+a,2*o+9):xn.createLinearGradient(-25+a,-9,25+a,o);if(i){let h=e*.23%1;for(let m=-21;m<=21;m++){let g=(1+m/7+h)/3;g>=0&&g<=1&&c.addColorStop(g,Qa[(m+21)%7])}}else{let h=Xx[t%4];["#563998",h,"#fff6c5",h,"#8562bf","#feebaf",h].forEach((m,g)=>c.addColorStop(g/6,m))}xn.fillStyle=c,xn.fillRect(-48,-40,96,80),xn.globalCompositeOperation="luminosity",xn.drawImage(n.canvas,-48,-40,96,80),xn.restore(),n.globalCompositeOperation="source-atop",n.globalAlpha=i?.91:.82,n.drawImage(xn.canvas,-48,-40,96,80),n.globalAlpha=1;let l=Rn(r*1.48)*29+s*4,u=n.createLinearGradient(l-9,-4,l+9,4),p=[[0,"#ffe3a300"],[.27,"#fff4c42e"],[.42,"#fff4c483"],[.48,"#ffffefce"],[.53,"#fffff580"],[.66,"#a4faff00"],[.76,"#b6fcff7e"],[.82,"#adfaff00"],[1,"#ffffff00"]];for(let[h,m]of p)u.addColorStop(h,m);n.fillStyle=u,n.globalAlpha=i?.56:.86,n.fillRect(-48,-40,96,80);for(let h=0;h<(i?3:1);h++){n.fillStyle=i?["#95ffff","#fff8e2","#ffb9f5"][h]:"#fff4c0";for(let m=-29;m<29;m++){n.globalAlpha=.14+.28*(.5+.5*Rf(m*.32-r*4+h));let g=-5+h*5+Rn(m*.19-r*2+h*.75)*2+s*m*.08;n.fillRect(m,g,1,.78)}}n.globalAlpha=1}function Pf(n,e,t,i,s,r){let a=e.k,o=At(a),c=sr(a)===3,l=e.clock,u=e.size*s;if(u<=0)return;Pi??=If(),Pi.clearRect(0,0,192,160),Pi.save(),Pi.setTransform(2,0,0,2,96,80);let p=e.size;try{e.k=o,e.size=1,r(Pi,e,0,0,1)}finally{e.k=a,e.size=p}if(qx(Pi,l,o,c,e.turn),Pi.restore(),n.save(),n.translate(t,i),n.scale(u,u),n.imageSmoothingEnabled=!1,u>1&&Uc(n,0,0,29,c?"#87aaff54":"#ffe69938"),c&&u>1){let h=Zn(o),m=o>=33&&o<=35;for(let g=0;g<13;g++){let x=(l*.68+g*.383)%1,d=g*17.41,f=h||m?Rn(d)*15+3*Rn(x*4):-(13+x*23)*e.trunk,_=h?-x*19:m?7+x*15:Rn(d)*4+3*Rn(x*5-e.beat*.52)-x*4,y=Rn(x*Math.PI);n.fillStyle=Qa[g%7]+"bf",n.fillRect(f,_,y*1.3,y*1.3),g%4===0&&Cf(n,f,_,y*1.6,Qa[g%7])}}n.drawImage(Pi.canvas,-48,-40,96,80);for(let h=0;h<(u>1?7:2);h++){let m=l*(1.9+h*.09)+h*13.71+o,g=Math.max(0,Rn(m))**5,x=Rn(h*3.84+o)*(10+9*Wx(e.trunk));Cf(n,x,Rf(h*4.53+o)*10-2*g,g*(h%2?2.7:1.85),c?Qa[h%7]:"#ffed9b")}n.restore()}var{sin:gM,cos:xM,PI:Yx}=Math,Zx=["065375 61efdd fff4c9 e9ffff","25152e fcbc31 64351c ffffaa","331b77 3181f6 56ffff ffffff","ad4258 ffb279 fffff3 fff1b0","9b265c f469a1 ffd063 fff8de","783979 ff74a8 79e7fd ffeabe","92254e fa674e ffe3af fffff5","8b361e fda733 ffe263 fffacb","723275 ec88ae ffe4ba fffbe7","855565 f6d8b5 a65c6e ffffff","b5395e ff8594 ffe9bf ffffea","004c6e 01c18c f4b443 c4fff1","5669a0 b3daff 89fff8 ffffff","8f1452 ff536c fdbf57 fffcd4","9b2043 ff6261 b1306c ffc8ae","871526 ef472f ffad3b fff296","172563 4b93e7 203667 a3fff5","682eb0 982da8 ffd837 fffda2","342ba4 664bee 81ffda fffade","0c1e40 3e6286 152348 77f6dc","9d4527 df9155 856739 fff3ac","982768 db4e97 ff9e65 ffe0be","81388e ff9fda f95376 fffffd","a7571d ff9731 c2ed58 fffdd5","077083 29e5c5 f1ff92 fffff0","a73832 ff625b 42e3ec ffff75","1c3379 5fa6ff 72ffff eaffff","7e2d61 fc4289 ffc61a fff09b","8b2443 e5416a ff924e ffe691","4a2e82 9b76ff 3a78c6 f7d8ff","92225a f4447e ff89c3 ffe0c6","115275 39fbd7 334dea e4fff4","1b183e 384e71 67d8c6 aedafa","381687 7658ff 46bdff f8f5ff","852734 ff7138 ffcb41 ffffaa","9b496f ffb3cd 812759 fffffe"].map(n=>n.split(" ").map(e=>"#"+e)),_n="#081a3a",In="#fffef0";function Lf(n,e,t,i){let[s,r,a,o]=i?Zx[t-12]:Bn[t-12].colors,c=e.beat,l=e.finBeat,u=e.clock;function p(v,S){n.fillStyle=v,n.fill(),S&&(n.lineWidth=S,n.strokeStyle=_n,n.stroke())}function h(v,S,w,C,R,b=0,M=0){n.beginPath(),n.ellipse(v,S,Math.abs(w),Math.abs(C),b,0,2*Yx),p(R,M)}function m(v){n.beginPath();for(let S=0;S<v.length;S+=2)n.lineTo(v[S],v[S+1])}function g(v,S,w=.85){m(S),n.closePath(),p(v,w)}function x(v,S,...w){m(w),n.strokeStyle=v,n.lineWidth=S,n.stroke()}function d(v,S,w,C){h(v,S,w,w,C)}function f(v,S,w=r,C=o,R=s){let b=n.createLinearGradient(0,v,0,S);return b.addColorStop(0,C),b.addColorStop(.38,w),b.addColorStop(1,R),b}function _(v,S,w=2){d(v,S,w+.6,_n),d(v,S,w,o),d(v+.16*w,S,.78*w,_n),d(v-.16*w,S-.35*w,.29*w,In)}function y(v,S,w,C,R,b=a,M=0){let A=Math.hypot(w,C)||1,P=-C/A*R,F=w/A*R;g(b+"dc",[v,S,v+.46*w+P*.6,S+.46*C+F*.6,v+w+P,S+C+F,v+w*1.14+M,S+C*1.14,v+w-P,S+C-F,v+.4*w-P*.6,S+.4*C-F*.6],.68);for(let D=-2;D<=2;D++)x(D===2?o:s+"a0",.48,v,S,v+w+P*D/2,S+C+F*D/2)}return{c:n,f:e,id:t,d:s,b:r,a,h:o,w:c,l,t:u,oval:h,poly:g,line:x,dot:d,grad:f,eye:_,fin:y}}var{sin:It,cos:Li,abs:el,PI:Jx}=Math,$x=[[17,13,8,11,2],[13,12,10,10,6],[16,13,12,9,1],[14,12,11,7,0],[19,15,6,11,6],[15,11,10,6,-1],[17,13,8,12,4],[22,18,5,12,8],[12,9,13,3,0],[23,16,6,11,5]];function Df(n){let{id:e,f:t,c:i,d:s,b:r,a,h:o,w:c,l,oval:u,poly:p,line:h,dot:m,grad:g,eye:x,fin:d}=n,[f,_,y,v,S]=$x[e-12],w=It(c-2.7),C=t.turn*4,R=2.2*w+C+t.coil*3,b=R+It(c-3.6)*3+t.turn*3,M=e===18?18:e===19?11:9,A=-_-M*(1-.5*el(t.turn))+2*w*w,P=N=>Math.pow(Math.max(0,-N/_),2)*R;if(e!==20){let N=[-_+3,R-2];for(let O=-8;O<=8;O++){let $=O/8;N.push(A+S*(1-el($))+(e===21?$*4:0)+.85*It($*3+c),b+v*$*(1+.1*Li(c)))}N.push(-_+3,R+2),p(g(b-v,b+v,e===14?r:a),N);for(let O=2;O<36;O+=4)h(O%8===2?o:s,.58,-_,R,N[O],N[O+1]);if(e===12||e===16)for(let O=-2;O<3;O++)m(A+3,b+O*3,1.1,r)}if(e===20){for(let N of[-1,1])d(-5,N*7,-4+It(l)*4,N*15,4,a);for(let N=-3;N<=3;N++)u(-10+el(N),N*2.5,2.3,2.1,a,0,.65)}else if(e===21||e===19)p(g(-16,-2),[-10,-3,-4,-9,-4,e===21?-15:-11,6,-4,13,-3]),p(r,[-15,R,-15,-7+R,-8,R]),e===19&&p(r,[8,-3,36,-3.4,15,.3]);else if(e===17)d(-7,-6,-3+It(l),-6,2,o),d(-8,6,-3+Li(l),5,2,o);else{let N=e===13?13:e===12?9:5,O=[-_,R-1,-_-2+It(l),-y-.5,-6,-y-N*.54,1,-y-N,6,-y*.73,9,-y*.42];e===13&&O.splice(4,2,-8,-y-3,-15+3*It(l*.6),-y-N,0,-y-4),p(g(-y-N,-2,e===14?r:a),O);for(let $=-9;$<=2;$+=2)h(o,.6,$,-y*.54,$-2,-y-N*.55-$*.22);d(-4,y*.59,-8,y*.5,3,e===14?r:a)}if(e===18||e===13)for(let N of[-1,1]){let O=[];for(let $=0;$<=20;$++)O.push(4-$*1.62,y*.72+N*$*.45+2.6*It(c-$*.25));h(a,1.8,...O),h(o,.68,...O)}let F=[];for(let N=0;N<48;N++){let O=N*Jx/24,$=(f+_)/2*Li(O)+(f-_)/2,ae=e===17||e===14,me=e===21||e===19,ge=It(O),Je=Math.sign(ge)*el(ge)**(ae?.48:.95)*y*(.86+.22*Math.tanh(($+5)/6))*(me?.85:1);F.push($,Je+P($))}p(g(-y,y),F,1.2),i.save(),i.clip();for(let N=-4;N<=4;N++)for(let O=-6;O<=6;O++)(O+N)%2===0&&h(In+"47",.54,O*2.3,N*2,O*2.3-.8,N*2+.7,O*2.3,N*2+1.5);switch(e){case 12:for(let N=-2;N<=2;N++){let O=[];for(let $=-15;$<13;$++)O.push($,N*4+2*It($*.51+N));h(s,3.6,...O),h(a,1.9,...O)}for(let N of[-6,2,11])m(N,-3,2.3,s),m(N,-3,1.3,o);break;case 13:for(let N of[-9,1,9]){h(a,4,N-3,-13,N+1,10);for(let O=-2;O<=2;O++)m(N+O*.55-1,O*3,.76,o)}break;case 14:for(let N=-5;N<=5;N++)h(a,1.43,-17,N*2.45+3,-6,N*2.45+1,4,N*2.35-1,12,N*2.3-2);h(o,7,6,-11,11,5),h(s,5,6,-11,11,5);break;case 15:p(a,[0,-14,15,-13,18,2,8,0],0),h(o,2,3,-12,11,3),m(-7,5,2.6,_n),m(-7,5,1.4,o);break;case 16:for(let N=-3;N<=3;N++)h(a,1,-20,2*N,7,N*1.6,12,N*.5,20,2*N);u(-10,0,3,5,o);break;case 17:for(let N=-2;N<=2;N++)for(let O=-2;O<=2;O++)m(N*5+O%2*2.3,O*4,1.14,a);break;case 18:for(let N=0;N<7;N++)u(-11+N*3.5,3*It(N*4),2+Li(N),3.1,N%2?o:a,N);break;case 19:case 21:p(o,[-20,0,23,.5,25,9,-22,8],0);for(let N=-4;N<=4;N++)e===21?(m(N*4,-2.5,1.22,a),m(N*4-1,0,.68,a)):h(a,.81,N*4,-6,N*4-1,-1);break;case 20:for(let N=0;N<38;N++)m(10*Li(N*4)*It(N),10*It(N*3),.38+N%3*.34,o+"9e")}h(In+"8c",1,-12,-y*.55,0,-y*.78,10,-y*.59),i.restore(),e===15&&p(r,[10,-2,22,2,22,4,10,3]);let D=f-(e===20?3:5);e!==17&&h(s,.83,D-3,-y*.5,D-4,0,D-2,y*.54);let H=It(l)*2;if(d(D-3,1,-6-.25*y+H,3.7+Li(l)*2,e===21?1.7:3.3,e===13||e===17?o:r),e===21)for(let N=0;N<4;N++)h(s,.6,10+N,-2,9+N,1);x(D,-y*.26,e===21||e===19?1.55:2.1);let G=e===15?22:f;h(_n,.82,G-2,1,G,1.5+t.chomp),e===18&&h(a,.65,G,2,G+3,5,G-3,7+2*Li(l))}function Nc(n){let{id:e,f:t,d:i,b:s,a:r,h:a,w:o,l:c,poly:l,line:u,eye:p,dot:h,grad:m}=n,g=e===22,x=S=>It(o-S*.18)*(1+S*.155)+t.turn*S*.11,d=[],f=[],_=[],y=[];for(let S=0;S<=42;S++){let w=19-S*1.17,C=x(S),R=(g?3.6:5.2)*(1-S/51);d.push(w,C-R),f.unshift(w,C+R),_.push(w,C-R-(g?2:1)-.6*It(S*.6-o)),y.push(w,C-R*.2)}l(r,[..._,...f],.6),l(s,[...d,...f],.86),u(i,1.45,...y),u(a,.6,...d);for(let S=3;S<42;S++){let w=19-S*1.17,C=x(S),R=1-S/51;if(g)u(a,.66,w,C+R*2,w-.7,C-R*2),S%5===0&&h(w,C,.77,i);else{let b=1.3*It(S*1.7)*R;h(w,C+b,2*R,S%3?a:r),h(w+.5,C-b+2*R,R,i),h(w+.6,C-3*R,R,a)}}let v=x(0);if(n.oval(17,v,7,5,m(-5,6),0,.9),g)for(let S=0;S<3;S++)u(r,1.2,15+S*2,v-4,11+S*3,-13,-4+S*3,-13+It(c+S)*2);else for(let S=0;S<6;S++)h(12+S,v-3+Li(S),.65,a);l(_n,[18,v+1,24,v,24,v+2+It(c)],0),p(19,v-1.6,1.65)}var{sin:Ze,cos:Zt,PI:Di,abs:Uf}=Math;function Fc(n){let{id:e,b:t,a:i,d:s,h:r,w:a,line:o,eye:c,dot:l,poly:u,grad:p,oval:h}=n,m=e===24,g=[];for(let x=0;x<25;x++)g.push(-6-x,2+3*Ze(a-x*.19));o(s,1.8,...g),o(r,.52,...g);for(let x of[-1,1]){let d=[13,0];for(let f=0;f<=18;f++){let _=f/18,y=_*2*Di,v=m?1-Uf(_*2-1):Ze(Di*_),S=13-25*_-v*(m?10:3),w=x*v*((m?13:12)+5*Ze(a-v*1.6+y*.2));d.push(S,w)}u(p(-15,15,t,m?t:i,s),d);for(let f=1;f<9;f++){let _=10-f*2.2;l(_-4,x*(5+3*Ze(f*.37)),f%2?.7:1.2,r),o(i+"85",.62,_,x*2,_-3,x*(5+3*Ze(f*.35)))}}h(1,0,14,5.4,p(-6,6),0,.6);for(let x of[-1,1]){if(m){o(t,2.7,12,x*2,18,x*4,18,x*2),o(r,.74,12,x*2,18,x*4),o(i,1,-9,x*3,-1,x*2,4,x*3);for(let d=0;d<7;d++)l(-7+d*1.3,x*(4+Ze(d)),.52,r)}else for(let d=0;d<7;d++)l(-10+3*d,x*2.3,1+Ze(a+d)*.43,i);c(10,x*3.3,1.3)}}function Oc(n){let{id:e,d:t,b:i,a:s,h:r,w:a,l:o,t:c,fin:l,line:u,dot:p,oval:h,grad:m,eye:g}=n,x=e===27,d=[];for(let f=0;f<38;f++){let _=f*.21+.8,y=x?-5-f*.55+4*Ze(_*.6+c):-3+(8-f*.18)*Zt(_+2.8),v=x?8+f*.19+Ze(_*.7+c)*4:12+(8-f*.18)*Ze(_+2.8);d.push(y,v),x&&f%8===0&&l(y,v,-6,5*Ze(f)+Ze(a),2.4,i)}u(t,3.1,...d),u(i,1.8,...d);for(let f=0;f<d.length;f+=6)p(d[f],d[f+1],.74,r);u(t,5,2,-12,-4,-7,-3,3,d[0],d[1]),u(i,3,2,-12,-4,-7,-3,3,d[0],d[1]),l(-4,-2,-6+Ze(o)*2,1,4,x?i:r),h(-1,2,5.3,8.7,m(-6,10),-.3,.85);for(let f=-4;f<=4;f++)u(r,.65,-3,f*1.6+1,1,f*1.6+1,3,f*1.6),p(-4,f*1.9,1,s),x&&f%2===0&&l(-3,f*2,-7+Zt(f),-4+Ze(c+f)*3,2.5,i);for(let f=0;f<4;f++)l(1+f,-13,-5+f,-4-f%2*3,1.2,x?i:s);h(3,-11,6,5,m(-16,-5),0,1),u(t,4,6,-10,15,-7),u(i,2.3,6,-10,15,-7),p(15,-7,1.3,s),g(5,-12,2.1)}function Bc(n,e,t,i){let{b:s,a:r,d:a,h:o,grad:c,line:l,oval:u}=n;u(e,t,i,i,c(t-i,t+i),0,1);let p=[];for(let h=0;h<=64;h++){let m=h*Di/16,g=i*(.06+h*h/4300);p.push(e+g*Zt(m),t+g*Ze(m)),h>36&&h%2===0&&l(h%4?a:r,1.6,e+g*Zt(m),t+g*Ze(m),e+i*Zt(m+.19),t+i*Ze(m+.19))}l(a,1.65,...p),l(o,.76,...p),l(o,1.3,e-i*.7,t-i*.53,e-i*.4,t-i*.78,e,t-i*.84)}function Gr(n){let{id:e,b:t,d:i,a:s,h:r,w:a,l:o,oval:c,grad:l,line:u,eye:p,dot:h,poly:m,fin:g}=n,x=e===29,d=e===31,f=e===30,_=1+.08*Ze(a);if(d)Bc(n,-4,-3,13);else if(x){c(-2,-5,10*_,10/_,l(-16,5),0,1);for(let v=0;v<7;v++)h(-3+6*Zt(v*2.4),-6+5*Ze(v*2.4),1.95,s),h(-3+6*Zt(v*2.4),-6+5*Ze(v*2.4),.95,i)}else{if(f)for(let v of[-1,1])g(8,0,5,v*(7+2*Ze(o)),5,t);else for(let v of[-1,1])for(let S=0;S<24;S++)c(-8+S,v*(6+Ze(a-S*.48)*1.5)*Ze(Di*S/24),2.5,3,S%3?s:r,.3);m(l(-8,8),[-9,-5,0,-8*_,11,-6*_,21,0,11,6*_,0,8*_,-9,5]);for(let v=0;v<7;v++)u(v%2?s:r,1,-4+v*2.7,-4,-2+v*2.7,0,-4+v*2.7,3)}for(let v=0;v<(d?12:8);v++){let S=[];for(let w=0;w<=14;w++){let C=w/14,R=o*.62+v*2.38-w*.34,b=x?(v-3.5)*(1.4+4*C)+C*4*Ze(R):d?7+12*C+3*C*Zt(R):-8-C*(13+(f&&v%4===0?10:0)),M=x?2+C*(12+4*Zt(R)):(v-3.5)*(d?.91:1.1)+Ze(R)*C*3+(d?4:0);S.push(b,M)}if(u(i,d?1.15:x?3.4:2.1,...S),u(v%2?r:t,d?.62:x?2.2:1.2,...S),x||f)for(let w=8;w<=28;w+=8)h(S[w],S[w+1],x?1.15:.85,s)}let y=x?4:d?8:-6;c(y,0,6,5.3,l(-6,6),0,.75),p(y+1,-1,2.6),!d&&!x&&u(_n,1,y-1,-1,y+3,-1)}function Nf(n){let{d:e,b:t,a:i,h:s,w:r,fin:a,oval:o,line:c,dot:l,grad:u,eye:p}=n;for(let h of[-1,1]){a(-8,0,-9,h*(9+Ze(r+.7)*2),3,t);let m=Ze(r)*8;a(7,h*4,m-3,h*(12+3*Zt(r)),3.9,t);for(let g=1;g<4;g++)l(7+(m-3)*g/4,h*(4+(12+3*Zt(r))*g/4),1.15,s)}o(15,0,6.4,4.7,u(-5,5),0,.92);for(let h=0;h<5;h++)l(12+Zt(3*h)*2,Ze(3*h)*3,1,e);p(17,-1.6,1.5),c(_n,.72,18,1,21,1),o(-1,0,14,9.5,u(-10,10,i,s,e),0,1);for(let h=-1;h<=1;h++)for(let m=-1;m<=1;m++){let g=-1+m*(h?6:7),x=5.4*h;o(g,x,3.7,h?2.2:3.3,h?t:e,.22*h*m,.67),c(s,.65,g-2,x,g-1,x-1,g+1,x-1)}}function tl(n){let{id:e,w:t,l:i,t:s,d:r,b:a,a:o,h:c,oval:l,poly:u,dot:p,line:h,grad:m}=n,g=e===35,x=e===34,d=(1+Ze(t))*.5,f=(x?16:14)-d*(g?2.5:4),_=-2-4*d,y=g?6:10+3*d;for(let S=-5;S<=5;S++){let w=[],C=(g?10:x?14:24)*(1-.08*Uf(S)+.13*Zt(S*4));for(let R=0;R<=16;R++){let b=R/16,M=S*f*.155+b*(2.5*Ze(s*2.6-R*.32+S)+Ze(i*.5-R)*.7),A=_+b*C;w.push(M,A),R%3===1&&S%2===0&&p(M,A,g?2.15:1.1,g?o:a+"aa")}h(S%2?c+"ac":o+"cc",g?2.2:x?1.05:.86,...w),x||p(w[32],w[33],g?1.5:1,c)}g&&l(0,_-4,7.2,7.3,m(-16,-6,a,c,r));let v=[];for(let S=-20;S<=20;S++){let w=Di*S/40;v.push(Ze(w)*f,_-y*Zt(w))}for(let S=20;S>=-20;S--)v.push(S*f/20,_+1.4*Ze(S*.87+i*.31));u(m(_-y,_,g?c+"cb":a+"b0",c+"d9",r+"96"),v,.68);for(let S=-4;S<=4;S++){let w=S*f/4.5;h(c+"8a",.64,w*.3,_-y*.85,w*.93,_-y*.5,w,_),p(w,_+Ze(i*.31+S)*.76,g?1.5:1,S%2?c:o)}if(x)for(let S=0;S<4;S++)l(3.6*Zt(S*Di/2),_-5+2.3*Ze(S*Di/2),2.6,1.5,o+"b8",S*Di/2);l(-f*.33,_-y*.75,3.8,1.2,In+"aa",-.29)}var{sin:st,cos:Pn,PI:kc,abs:Kx,max:zc}=Math;function nl(n){let{id:e,d:t,b:i,a:s,h:r,l:a,w:o,fin:c,line:l,dot:u,oval:p,eye:h,grad:m}=n,g=e===37,x=e===38,d=st(o)*(.8+n.f.effort);for(let f of[-1,1]){let _=[];for(let y=0;y<=14;y++)_.push(11+y*(x?1.85:1.2),-4-y*(f<0?x?1.65:1.1:.52)+y*y*.038+y*.16*st(a*.34-y*.13+f));l(x?s:r,x?1.12:.7,..._)}if(x)for(let f=0;f<4;f++){let _=5-f*4;l(t,2.5,_,1,_-3,5,_-10+st(a+f)*2,10+f*.9),l(s,1,_,1,_-3,5,_-10+st(a+f)*2,10+f*.9)}for(let f=0;f<6;f++){let _=8-f*3,y=st(a-f*1.4);l(t,1.7,_,1,_+3+y,7,_+1+y*3,12-2*Pn(a-f*1.4)),l(f%2?s:r,.85,_,1,_+3+y,7,_+1+y*3,12-2*Pn(a-f*1.4))}for(let f=7;f>=0;f--){let _=3-2.8*f,y=-4+.19*f*f+d*f*f*.071;if(f===7)for(let v=-1;v<=1;v++)c(_,y,-6+v*v*2,v*5+d,2.1,v?i:s);p(_,y,3.4,5.8-.4*f,m(y-5,y+5,f%2&&g?s:i),f*.095,.8),l(x?s:r,1,_-1,y-3,_,y+1,_-1,y+2)}p(6,-2,9,6,m(-9,5),.2,.9);for(let f=0;f<8;f++)u(f*1.7,-3+st(4*f)*1.8,.82,x?s:r);for(let f of[-1,1]){let _=12+f*2+st(o+f),y=-7+f;l(t,2.5,10,-3,_,y),h(_,y,g?2.4:1.6);let v=g?zc(0,Pn(o*.43))**9*8:0;l(t,2.5,9,1,13,6,18+v,4+f*2+st(a*.52)),l(s,1.23,9,1,13,6,18+v,4+f*2+st(a*.52)),g&&p(17+v,3+f*2,3.6,2,s,-.65,.88)}if(x)for(let f=0;f<5;f++)n.poly(s,[f*2,-5,f*2-2,-10+Pn(f),f*2+2,-6],.45);!g&&!x&&l(r,1.8,-14,-1,-6,-6,5,-7,14,-4)}function il(n){let{id:e,d:t,b:i,a:s,h:r,t:a,l:o,w:c,oval:l,dot:u,eye:p,poly:h,line:m,grad:g}=n,x=e===41,d=e===40;x&&Bc(n,-4,-5,12);let f=x?5:0;for(let y of[-1,1])for(let v=0;v<4;v++){let S=c*1.2+v*2.5+y,w=y*(22-v*3.7)+2*st(S),C=13-3*zc(0,Pn(S)),R=[f+5*y,3,f+y*(16-v*2),1+v*1.4,f+w,C];m(_n,2.55,...R),m(v%2?s:i,1.48,...R),u(R[2],R[3],1,r),d&&!v&&l(w,C-2,3.8,1.7,i,y*st(c),.72)}let _=x?7:d?15:11;h(g(-8,9),[f-_,0,f-_*.67,-6,f+_*.67,-6,f+_,0,f+_*.54,8,f-_*.54,8],1);for(let y=-3;y<=3;y++)u(f+y*_*.23,1.5*Pn(y*3),1.14,y%2?r:s);for(let y of[-1,1]){let v=y===-1&&e===39,S=f+y*(v?17:x?10:18),w=v?-9+5*st(a*2):-2+2*st(c*.6+y);m(t,4,f+y*5,4,S,5,S,w),m(i,2,f+y*5,4,S,5,S,w);let C=v?7:4;l(S,w,C,C*.85,g(w-C,w+C,v?s:i),y*.4,.9),m(v?s:i,2.6,S+y*C*.6,w,S+y*C*.68,w-C,S,w-C*1.4),m(r,1.75,S-y*C*.4,w,S-y*C*.5,w-C*(1+.3*st(o*.5)));let R=f+y*4,b=-7.4+(x?st(c)*2:0);m(i,2.8,R,-3,R,b),p(R,b,1.8)}m(t,.85,f-2,4,f,5,f+2,4)}function sl(n){let{id:e,d:t,b:i,a:s,h:r,l:a,w:o,t:c,poly:l,dot:u,oval:p,line:h,grad:m}=n,g=e===43,x=e===44,d=(g?3+st(o):x?5+3*st(o):3+3*st(o+.45))-n.f.chomp*3,f=g?19:15,_=S=>Math.sqrt(zc(0,1-S*S))*(g?1+Pn(5*kc*S)*.22:1);p(0,7,f,6,m(1,14),0,1);let y=[-7,9,-f,3];for(let S=-24;S<=24;S++){let w=S/24;y.push(w*f,3-(9+d)*_(w)+.5*Pn(S*1.57))}y.push(f,3,7,9),l(m(-16,9,x?t:i,r,t),y);for(let S=-10;S<=10;S++){let w=S*.095;h(S%2?t:r,.84,w*4,8,w*f,3-(8+d)*_(w))}if(x){p(0,1,13,7,m(-7,9,r,In,s),0,.75);let S=5+st(c)*.35;u(0,1,S+.6,t),u(0,1,S,m(-4,6,r,In,i)),u(-2,-1,1.45,In),u(1,-2.5,.65,In),h(r,.76,1,4,3,3,4,1)}if(g)for(let S=-2;S<=2;S++){let w=S*6;p(w,-1+Pn(S*a*.05),4,3.6+d*.55,i,S*.21,.72);for(let C=-1;C<=1;C++)u(w+1.7*C,-3+st(c+S+C),.9,C?s:r)}let v=[];for(let S=-16;S<=16;S++){let w=S/16,C=3+(d-2)*_(w);v.push(w*f,C)}l(m(1,14,g?r:i,r,t),[...v,9,12,0,14,-9,12]),h(r,1.3,...v);for(let S=-6;S<=6;S++)h(s,1,S*1.15,12-Kx(S)*.3,S*2.23,5+_(S/7)*(d-2))}function Ff(n){let{b:e,a:t,h:i,w:s,d:r,poly:a,grad:o,line:c,dot:l}=n;for(let u=0;u<5;u++){let p=u*kc*.4-kc*.5+st(s*.28)*.14,h=Pn(p),m=st(p)*.72,g=st(s-u*2)*2,x=h*20-m*g,d=m*20+h*g;a(o(-14,15),[-m*7,h*6,h*12-m*3,m*12+h*3,x,d,h*12+m*3,m*12-h*3,m*7,-h*6]),c(t,2,0,0,x*.86,d*.86);for(let f=2;f<=5;f++)l(x*f/6,d*f/6,1,i)}l(0,0,5,e),l(0,0,2.9,t),l(0,0,1,r)}function Vc(n){let{id:e,d:t,b:i,a:s,h:r,t:a,w:o,line:c,dot:l,oval:u,eye:p,grad:h,fin:m}=n;if(e===46){for(let g=0;g<3;g++)for(let x of[-1,1])for(let d=0;d<6;d++){let f=9-g*8,_=d*2.6-8+st(o-d*.3+g)*2,y=x*(16-g*3-d*.85);m(f,0,_,y,1.2,d%2?i:s),l(f+_,.93*y,1,t)}for(let g=0;g<=30;g++)l(14-g,2*st(o-g*.2),4-g*.12,g%2?r:i);p(12,-1,1.3)}else{for(let g=0;g<8;g++)u(-10,0,1.6,7,r,g*.5+st(o)*.25,.62);u(0,3,16,8,h(-6,12,i,r,t),0,.92);for(let g=0;g<17;g++)l(11*st(7*g),2+4*Pn(g*4),.62,s);for(let g=-6;g<=6;g++)u(g*2,9+st(o-g*.87),2.25,1.5,r);for(let g of[-1,1]){let x=9+4*g;c(r,3,x,0,x+g*2,-10),u(x+g*2,-10,2.4,5,s,g*.32+st(a+g)*.22,.6),l(x,-10,.8,r)}p(12,1,1.2)}}var jx=[...Array.from({length:10},()=>Df),Nc,Nc,Fc,Fc,Oc,Oc,Gr,Gr,Gr,Gr,Nf,tl,tl,tl,nl,nl,nl,il,il,il,sl,sl,sl,Ff,Vc,Vc],Hc;function Of(n,e,t,i,s,r,a){if(!Hc){let y=document.createElement("canvas");y.width=176,y.height=128,Hc=y.getContext("2d")}let o=Hc;o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,176,128),o.setTransform(2,0,0,2,88,64),o.lineJoin="round",o.lineCap="round";let c=e.trunk,l=t===24||t===25||t===32,u=l||t===29||t>=33&&t<=35||t>=39&&t<=45,p=c<0?-1:1,h=t===26||t===27,m=Math.abs(c),g=t===28||t===30?-1:1,x=t===19||t===21||t===22||t===23?.83:t===33||h?.91:1,d=a*e.size*x,f=e.pulse*.32*Math.sin(e.beat)+(t===43||t===44?0:.035*Math.sin(e.finBeat*.41));o.save(),o.scale(u?1:p*g*(.21+.79*m),1),u||(o.globalAlpha=Math.min(1,.08+m*4.4));let _=Lf(o,e,t,i);if(jx[t-12](_),o.restore(),!u&&m<.48){o.save(),o.globalAlpha=Math.min(1,(.48-m)*3);let y=t===24||t===25?3.7:t===20?11:t===22?4.8:6,v=h?-9:0;_.oval(0,v,5.7,y,_.grad(v-y,v+y),0,.9);for(let S of[-1,1])_.eye(4*S,v-1.4,1.28);_.line(_.d,1,-1.6,v+1,1.6,v+1),o.restore()}if(i)for(let y=0;y<4;y++){let v=Math.max(0,Math.sin(e.clock*3+y*4));if(v>.25){let S=14*Math.sin(y*5),w=8*Math.cos(y*2);_.line("#fffacb",.72,S-v*2,w,S+v*2,w),_.line("#fffacb",.72,S,w-v*2,S,w+v*2)}}n.save(),n.translate(s,r),n.rotate((l?Math.acos(Math.max(-1,Math.min(1,c))):0)+f+(Zn(t)?0:e.pitch*(u||h?.23:.9))),n.imageSmoothingEnabled=!1,n.drawImage(o.canvas,-44*d,-32*d,88*d,64*d),n.restore()}var{sin:js,cos:Wr,abs:Le}=Math,ls=[["#cc351c","#ff791b","#ffcb64","#ff7224",10,1],["#1141b4","#1765ef","#42dcff","#ffdc27",11,1.06],["#fb9912","#ffe32a","#fff6a0","#ffb91a",13,.94],["#6b2bc9","#aa44ec","#ffabf4","#ffac20",7.6,1.04],["#0d779c","#5ce4ef","#f2ffff","#41b6e7",6,1.21],["#cf2350","#ff545d","#ffd481","#ff994b",8,.96],["#344576","#fff8d9","#fae3ad","#ffcf39",13,.91],["#996237","#f4c26c","#fff7c7","#f59038",12,.81],["#841934","#e96540","#ffb95f","#ff6034",11,1.06],["#0a8098","#18c7a4","#96f2ca","#7870ee",10,1.13],["#304e77","#8dc8e4","#edfbff","#3b8cbc",5,1.45],["#b01844","#fa5032","#ffaf38","#294894",12,.94]],Xr=[["#3870be","#9ce1ff","#ffffff","#ff9140"],["#5940da","#09dec4","#ffbcfb","#ff70ce"],["#7978aa","#fff5e6","#aaddff","#98f9ff"],["#c12e83","#ff9329","#ffec87","#c44580"],["#342176","#835cff","#e9f2ff","#34deed"],["#c6488e","#ff97be","#fff1f9","#ffe093"],["#a54808","#ffc637","#fff1c1","#ff7622"],["#b95102","#ff9731","#ffdc7a","#ffe542"],["#3d50af","#75d5ff","#ddf8ff","#b992ff"],["#07587b","#0ba88d","#f4eb77","#e3fa58"],["#412a93","#4675dd","#6cf9ee","#ab64fc"],["#6531b5","#148bdc","#96fff1","#ed70e4"]],Jt="#0c173a",rl=[-14,-11,-7,-2,3,7,11,14,16,18],Qx=[[.23,.39,.7,.93,1,.96,.82,.6,.41,.15],[.16,.36,.73,.94,1,.96,.78,.56,.31,.1],[.21,.53,.82,1,.97,.8,.53,.26,.14,.09],[.29,.47,.72,.91,1,.99,.8,.6,.4,.1],[.23,.38,.53,.75,.93,1,.94,.67,.46,.14],[.21,.37,.66,.95,1,.9,.72,.53,.28,.09],[.17,.47,.74,1,.96,.77,.51,.29,.16,.08],[.14,.28,.68,.94,1,.97,.83,.61,.41,.19],[.22,.5,.73,.91,1,.9,.69,.58,.36,.15],[.24,.43,.7,.91,1,.98,.88,.68,.41,.12],[.24,.48,.7,.87,1,.93,.71,.41,.28,.13],[.19,.51,.82,.96,1,.94,.77,.55,.33,.1]];function e1(n){return parseInt(n.slice(1),16)}function Pt(n,e,t){let i=1-t;return i*(n>>16)+t*(e>>16)<<16|i*(n>>8&255)+t*(e>>8&255)<<8|(i*(n&255)+t*(e&255)|0)}var Ln=3,Bf=new Map;function Gc(n,e=!1){let t=e?~n:n,i=Bf.get(t);if(i)return i;let s=At(n),r=n>=Ut,a=ls[s][4],[o,c,l,u]=(r?Xr[s]:ls[s]).slice(0,4).map(b=>e1(String(b))),p=document.createElement("canvas"),h=p.width=36*Ln,m=p.height=30*Ln,g=p.getContext("2d"),x=g.createImageData(h,m),d=x.data,f=r?16776689:16775654,_=r?2496839:792892,y=Pt(_,o,.42),v=Qx[s],S=r?16774087:12778239;function w(b,M,A){let P=A<-.72?o:A<-.39?Pt(o,c,.56):A<-.19?Pt(o,c,.83):A>.54?l:A>.35?Pt(c,l,.66):A>.17?Pt(c,l,.28):c;if(e){let D=Le(b-2);return s===0&&D>10?f:s===6&&D<3?_:s===7&&A<-.48&&Le(D-5)<1.6?y:s===8&&Le(D-3+M*.24)<1.1?f:s===2&&D>9?_:P}let F=b+.024*M*M;switch(s){case 0:{let D=Math.min(Le(b+11-.1*M)-1.1,Le(F+1)-1.55-Math.max(0,1-Le(M)/3)*1.6,Le(b-7.1-.13*M-.018*M*M)-1.35);if(D<1.04)return D<0?A>.38?12443125:f:r?3232133:_;if(r&&b<6&&Le(A)<.2)return 15728383;if(r&&b>9)return A>.48?l:u;break}case 1:if(r&&Le(M-3.1+js(b*.38)*1.6)<.51)return 16774578;if(b<-9&&Le(M)<(-b-8)*.68)return u;if((b+2)**2/32+(M+2.6)**2/4.4>1&&((M+3+.02*(b-1)**2)**2/21+(b-2)**2/109<1||b<1&&Le(M+1+.18*b)<1.6))return _;if(r&&Le(M-3+Wr(b*.46)*1.4)<.8)return l;break;case 2:{let D=Math.hypot(b+6,M+5);if(D<3.65)return D<2.36?_:D<2.98?f:r?u:16287760;if(Le(b-11.4-M*.27)<2.6)return Le(b-11.4-M*.27)<1.65?_:f;if(b<7&&Le((b+.55*Le(M-1)+24)%3.6-1.8)<.48)return r?o:16030234;break}case 3:if(Le(M+1.5+.024*b*b)<.35&&b>0)return r?16769685:7727871;if(b<-3+1.3*js(M*.6)+.23*M)return A<-.4?Pt(u,o,.33):A>.4?Pt(u,f,.43):u;if(Le(M+2.7+.02*(b-6)**2)<.78&&b>2)return _;if(r&&A<-.24&&b<10)return 15286140;break;case 4:if(M>1&&M<2&&b<10)return r?10660863:10158079;if(Le(M+.4+.009*b*b)<.65)return f;if(M<0&&M>-2.1-.009*b*b)return _;if(r&&M<0&&Wr(b*2.1+M*1.2)>.85)return l;break;case 5:if(b<6&&Le(M+.026*b*b)<.38&&Wr(2*b)>.06)return 16774320;if(Le(M-2+.53*(b-6))<.8&&b>2)return r?15357083:12265575;if(b<7&&Le(M+2+.022*b*b)<.72)return r?f:16759626;if(r&&A<-.52)return 15361690;break;case 6:if(P=r?P:f,Le(b+6-.34*M)<2.17&&r)return 12407335;if(Le(b-8-.32*M)<1.72&&r)return 12079386;if(!r&&b<-6&&A<-.58)return u;if(Le(b+6-.34*M)<3.2||Le(b-8-.32*M)<2.7)return r?8663341:_;if(b<-7&&M>1)return u;if(r&&Le(b-.32*M)<1)return f;break;case 7:{if(A>.08+.09*Wr(b*.64))return l;let D=Math.hypot((b+24+Math.floor((M+15)/4)%2*2.6)%5.2-2.6,(M+15)%4-2);if(D<1.5)return D>1.22?16768640:r?D<.84?f:o:D<.85?_:y;break}case 8:{let D=(b+24-M*.39+js(M*.65+b*.3)*.62)%5.2;return D<.85||D>4.7?f:D>2.35&&D<2.81?l:D<1.56||D>3.72?o:P}case 9:{if(b>15)return M<.6?f:9952220;if(b>8&&Le(M-3+.19*b)<.41)return 16762473;if(b>7){if(Le(M-2.2*js((b-7)*.7))<.72||Le(M+5-.39*(b-9))<.6)return u}else{let D=(M+16)%4-2,H=(b+28+Math.floor((M+16)/4)%2*2.1)%4.2;if(Le(H-1-.42*D*D)<.68)return o;if(Le(H-2-.42*D*D)<.57)return r?l:7339990}break}case 10:if(b<10&&Le(M-.63)<.38)return 16056319;if(b<9&&Le(M+.7+.004*b*b)<.72)return _;if(M<0&&b<8&&(b+26-M*.45)%3.3<1.22)return y;if(b>10&&Le(M-.7)<.36)return _;break;case 11:if(b<9&&A<.47&&Le((b+23-M*.16)%4.75-2.37)<1.05-.74*A&&M<3+2*js(b*1.3))return r?4268921:_;if(b<-7&&Le(M)>3.7&&Wr(b*2.5+M)>.25)return r?16766975:7724287;if(b<-8&&Le(M)>2)return u;if(Le(b-1)<7&&Le(A)<.38)return r?4781803:16749351}return P}function C(b,M,A){let P=4*(M*h+b);d[P]=A>>16,d[P+1]=A>>8&255,d[P+2]=A&255,d[P+3]=255}let R=new Uint8Array(h*m);for(let b=0;b<h;b++){let M=(b+.5)/Ln-16;if(M<-14||M>18)continue;let A=rl.findIndex($=>$>=M),P=(M-rl[A-1])/(rl[A]-rl[A-1]),F=v[A-1],D=v[A],H=(D-(v[A-2]??F))*.5,G=((v[A+1]??D)-F)*.5,N=a*(e?Math.sqrt(1-((M-2)/16)**2):F+(D-F)*P*P*(3-2*P)+P*(1-P)*(H*(1-P)-G*P)),O=e?0:(s===7?.25:s===10?.48:s===6||s===2?1.58:1)*Math.max(0,(M-9)/9);for(let $=0;$<m;$++){let ae=($+.5)/Ln-15,me=(ae-O)/N;if(Le(me)>1)continue;let ge=w(M,ae,me),Je=e?Le(M-2)/16:Math.abs(M-3)/19,Qe=me*.73+Je*.32;if(Qe>.35&&(ge=Pt(ge,2564182,Qe>.74?.4:Qe>.56?.24:.115)),me>.89&&(ge=Pt(ge,7786239,.39)),me<-.79&&(ge=Pt(ge,8511487,me<-.92?.61:.26)),!e&&Le(me)<.74&&M<6&&s!==7&&s!==9){let Y=ae+.016*(M-1)**2,j=Math.floor((Y+30)/2),xe=(Y+30)%2-1,ve=(M+30+1.24*(j%2))%2.48-.78*xe*xe,He=js(j*7+Math.floor((M+30+1.24*(j%2))/2.48)*4.3);ve>.13&&ve<.49?ge=Pt(ge,y,.135):ve>.54&&ve<1.16&&xe<.15&&xe>-.65&&(ge=Pt(ge,S,He>.78?.41:He>0?.19:.085))}if(!e&&M>5&&M<12&&Le(ae)<a*.56){let Y=M-6.1-.08*(ae+.65)**2;Le(Y)<.32?ge=Pt(ge,y,.6):Y>.32&&Y<.96&&(ge=Pt(ge,f,.52)),(M-10)**2/5+(ae-1.6)**2/1.4<1&&s!==10&&(ge=Pt(ge,r?16756703:16746616,.37)),Le(M-10+.48*ae)<1.82&&Le(ae-1)<.3&&(ge=Pt(ge,f,.65))}let Be=me+.64+.003*(M-2)**2;Le(Be)<.12&&M>-8&&M<12&&me<-.26&&(ge=Pt(ge,S,Le(Be)<.058?.37:.14)),me<-.84&&M>-3&&M<10&&(ge=Pt(ge,16777215,.39)),!e&&r&&M<6&&Le(me)<.68&&(b*17+$*37)%197===0&&(ge=16775340),C(b,$,ge),R[$*h+b]=1}}for(let b=2;b<m-2;b++)for(let M=2;M<h-2;M++){let A=b*h+M;R[A]||(R[A+1]||R[A-1]||R[A+h]||R[A-h]?C(M,b,Pt(_,o,b<m/2?.52:.29)):(R[A+2]||R[A-2]||R[A+h*2]||R[A-h*2]||R[A+1+h]||R[A+1-h]||R[A-1+h]||R[A-1-h])&&C(M,b,_))}return g.putImageData(x,0,0),Bf.set(t,p),p}var kf=[[[10,5,6,11,3,12,-1,11,-3,10,-6,12,-9,12,-12,10,-13,5],[4,7,-5,11,-9,10,-12,7,-12,3]],[[11,6,7,10,2,12,-5,13,-10,12,-13,8,-14,4],[9,5,4,10,-4,12,-10,11,-13,8,-13,3]],[[9,6,4,13,0,16,-5,18,-9,17,-12,14,-13,9,-13,4],[7,6,0,13,-6,15,-11,13,-13,8,-13,4]],[[10,4,5,8,-1,9,-6,10,-12,10,-10,7,-13,4],[4,4,-3,9,-11,10,-10,6,-12,3]],[[-3,3,-7,7,-10,9,-14,9,-12,6,-13,2],[-5,2,-10,6,-14,7,-12,4,-12,1]],[[9,4,6,9,4,10,2,14,1,16,0,11,-3,9,-8,10,-12,9,-12,4],[4,4,-2,9,-9,12,-12,13,-10,8,-12,3]],[[9,5,3,12,-2,16,-6,18,-10,16,-13,11,-14,4],[6,6,0,14,-6,16,-10,14,-12,10,-12,4]],[[-5,5,-8,11,-11,13,-14,12,-12,8,-11,3],[-6,4,-9,8,-12,9,-11,3]],[[12,3,11,10,7,11,4,14,0,13,-5,15,-11,13,-14,10,-13,4],[7,4,1,11,-6,15,-11,16,-14,12,-12,4]],[[11,4,8,9,4,12,-3,13,-9,13,-13,12,-12,7,-14,3],[6,4,0,10,-7,11,-13,10,-12,3]],[[-4,2,-7,6,-11,7,-14,7,-11,2],[-4,2,-10,7,-14,7,-12,3]],[[11,4,8,11,4,14,-2,15,-7,15,-11,14,-13,11,-14,6,-13,3],[8,5,3,12,-3,14,-8,14,-12,12,-13,7,-13,3]]],zf=new Map;function Hf(n){let e=zf.get(n);if(e)return e;let t=At(n),i=n>=Ut,[s,r,a,o]=i?Xr[t]:ls[t],c=[0,1,2,6,9,11].includes(t),l=[0,1,2,9].includes(t)?r:o,u=t===11||t===9||t===1?i?"#ffbdf6":"#57efff":t===0?"#ffedcf":a,p=document.createElement("canvas");p.width=102,p.height=126;let h=p.getContext("2d");h.translate(51,63),h.scale(3,3);function m(g,x){h.save(),h.scale(1,x);let d=new Path2D;d.moveTo(g[0],g[1]);for(let y=2;y<g.length;y+=2)d.lineTo(g[y],g[y+1]);d.lineTo(g[g.length-2]+1.55,.55),d.lineTo(g[0]-.45,.55),d.closePath();let f=Math.max(...g.filter((y,v)=>v%2)),_=h.createLinearGradient(-2,f*.38,-2,f);_.addColorStop(0,Jt),_.addColorStop(.38,s),_.addColorStop(.81,l),_.addColorStop(1,u),h.fillStyle=_,h.fill(d),h.lineJoin="round",h.strokeStyle=Jt,h.lineWidth=1.34,h.stroke(d),h.clip(d);for(let y=-15;y<=11;y+=1.62)h.beginPath(),h.moveTo(y+6,2),h.quadraticCurveTo(y+1,f*.8,y,f+1),h.lineWidth=.38,h.strokeStyle=a+"b8",h.stroke(),h.translate(.48,0),h.strokeStyle=Jt+"55",h.stroke(),h.translate(-.48,0);if(t===11||t===9||t===8||t===2){h.fillStyle=u;for(let y=0;y<7;y++)h.fillRect(-12+y*2,f-2.4-(y-4)**2*.175,.74,.74)}c&&(h.lineWidth=2.15,h.strokeStyle=t===9?o:Jt,h.stroke(d)),h.strokeStyle=u,h.lineWidth=c?.84:1.16,h.stroke(d),x>0&&(h.fillStyle="#15165142",h.fillRect(-17,0,34,20)),h.restore()}return m(kf[t][0],-1),m(kf[t][1],1),t===10&&m([6,3,2,8,-2,10,0,7,-2,3],-1),zf.set(n,p),p}var Vf=new Map;function Gf(n){let e=Vf.get(n);if(e)return e;let t=At(n),s=n>=Ut?"#59ffef":["#ffb02c","#ffce6f","#ffb031","#63e9ff","#9affff","#ffb344","#ffc72b","#47ecff","#ffab38","#ff7750","#ffde79","#57cbff"][t],r=document.createElement("canvas");r.width=r.height=20;let a=r.getContext("2d");for(let o=0;o<20;o++)for(let c=0;c<20;c++){let l=c-9.5,u=o-9.5,p=Math.hypot(l,u);if(p>9.7)continue;let h=Math.hypot(l-.75,u+.4),m=p>8.58?Jt:p>7.64?u<0?"#713854":"#fff3ce":u<-3?"#584266":u>4?"#ffeb99":s;h<6.05&&(m=u>3?"#193970":"#04122f"),h<6.2&&u>3.8&&l<1&&(m="#377db1"),Math.hypot(l+2.25,u+3.25)<2.75&&(m="#ffffff"),Math.hypot(l-3.4,u-2.6)<1.26&&(m="#92faff"),a.fillStyle=m,a.fillRect(c,o,1,1)}return Vf.set(n,r),r}var{sin:bt,cos:qr,abs:cs}=Math;function Xf(n,e,t,i,s){if(e.k>=Ut*2)return Pf(n,e,t,i,s,Wf);Wf(n,e,t,i,s)}function Wf(n,e,t,i,s){let r=At(e.k),a=e.k>=Ut;if(r>=12)return Of(n,e,r,a,t,i,s);let[o,c,l,u]=a?Xr[r]:ls[r],[,,,,p,h]=ls[r],{g:m,offset:g,bend:x,push:d}=Ef(e),f=e.trunk,_=cs(f),y=f<0?-1:1,v=e.beat,S=bt(v)*e.pulse,w=e.finBeat,C=bt(w*.5),R=.5+.5*_,b=J=>g(J)*_,M=s*e.size>.66;n.save(),n.translate(t+S*2,i+s*e.size*(C*.31*m.lift+bt(v)*.18*d)+S*3),n.rotate(e.pitch+.024*bt(v-.8)*d*m.flex+.59*S),n.scale(s*e.size*h,s*e.size),n.imageSmoothingEnabled=!1,n.lineJoin="round";let A=n.globalAlpha;function P(J,ee,re=0){n.beginPath();for(let Ne=0;Ne<ee.length;Ne+=2)n.lineTo(ee[Ne],ee[Ne+1]);n.closePath(),n.fillStyle=J,n.fill(),re&&(n.lineWidth=re,n.strokeStyle=Jt,n.stroke())}function F(J,ee,re,Ne,_e,Pe=.55){n.strokeStyle=J,n.lineWidth=Pe,n.beginPath(),n.moveTo(ee,re),n.lineTo(Ne,_e),n.stroke()}let D=2*f-15*y*R,H=_*D+(1-_)*(-9*e.tailFace),G=b(-13),N=(e.tailFace+e.tipFace)*.5,O=as(cs(N)*1.65,0,1),$=d*m.sweep*O;n.save(),n.globalAlpha=A*as(cs(N)*4-.68,0,1);let ae=bt(v-3.6),me=H-6*e.tailFace-6*e.tipFace+N*1.55*$*ae*ae,ge=G*.94+3.05*$*ae+3.1*x*O,Je=[-1,2,1,3,5,5.5,2,-1,-1,2,6,0][r],Qe=[6,7,6,6,6,8,6,4,8,7,7,6][r]*(.16+.84*O**2)*(.93+.12*x+.07*qr(v-3.22)),Be=J=>me+N*(Je*(1-cs(J))*(.55+.45*O)+(Je<1?3*J*J:0)+J*(ge-G)*.33),Y=J=>ge+Qe*J+.66*$*(bt(v-3.6-cs(J)*.84)-ae),j=H-3.4*N,xe=G+1.43*$*bt(v-2.91)+1.8*x*O,Ie=[H+f*1.4,G-1.82,j,xe-2.24];for(let J=-4;J<=4;J++)Ie.push(Be(J/4),Y(J/4));Ie.push(j,xe+2.24,H+f*1.4,G+1.82);let ve=n.createLinearGradient(H,G,me,ge);if(ve.addColorStop(0,o),ve.addColorStop(.31,u),ve.addColorStop(.72,u+"ec"),ve.addColorStop(1,l+"e6"),P(ve,Ie,.95),n.save(),n.clip(),M)for(let J=-4;J<4;J++){let ee=J/4,re=ee+.25,Ne=.8*N;F(l+"d9",Be(ee)+Ne,Y(ee),Be(re)+Ne,Y(re),.63),(r===8||r===7||r===2||r===11||a)&&(n.fillStyle=a?"#fffad1":r===11?"#73f8ff":Jt+"bc",n.fillRect(H+(Be(ee)-H)*.68-.4,G+(Y(ee)-G)*.68-.4,.86,.86))}if(M){for(let J=-3;J<=3;J++){let ee=J/4;n.beginPath(),n.moveTo(H,G+ee),n.quadraticCurveTo(j,xe+ee*1.9,Be(ee),Y(ee)),n.lineWidth=.64,n.strokeStyle=J%2?"#fffbc68f":"#24185066",n.stroke()}if([0,1,8,9].includes(r))for(let J=-4;J<4;J++){let ee=J/4,re=ee+.25;F(r===9?l:Jt,Be(ee)+N*1.35,Y(ee)*.91+ge*.09,Be(re)+N*1.35,Y(re)*.91+ge*.09,.82)}}n.restore(),n.restore(),n.save(),n.scale(y*Math.max(_,.075),1);let He=(r===7?1.3:.42)*bt(w-1.2);if(n.transform(1,-b(-11)/14,.045*bt(v-1.45)*_,1+.047*He+.05*x,0,b(-4)),n.drawImage(Hf(e.k),-17,-21,34,42),r===6){let J=2.5*bt(w*.73-1.6)+1.4*bt(v-2.8)+x*3,ee=n.createLinearGradient(0,-13,0,-26);ee.addColorStop(0,u),ee.addColorStop(.46,l),ee.addColorStop(1,"#fffef3"),n.beginPath(),n.moveTo(-.6,-p+1),n.bezierCurveTo(-4,-22,-6,-27,-15,-26+J*.6),n.quadraticCurveTo(-21,-25+J,-24,-27+J),n.bezierCurveTo(-19,-22+J,-14,-25+J,-10,-21),n.quadraticCurveTo(-8,-19,-8,-10),n.closePath(),n.lineWidth=1.15,n.strokeStyle=Jt,n.stroke(),n.fillStyle=ee,n.fill(),n.beginPath(),n.moveTo(-5,-14),n.quadraticCurveTo(-6,-24,-14,-25+J*.72),n.lineWidth=.78,n.strokeStyle=u,n.stroke(),F("#ffffffdc",-3,-16,-6,-21,.57)}if(r===8)for(let J=-3;J<=3;J++){let ee=J*5.5-3+bt(w-.4*J)*1.6,re=-22+cs(J)*2+bt(v*.4+J);P(u,[J*3-2,-6,ee,re,J*3+2,-7],1),F(l,J*3,-8,ee,re,.8);for(let Ne of[.44,.69,.85]){let _e=J*3+(ee-J*3)*Ne,Pe=-7+(re+7)*Ne;F(Ne===.69?o:l,_e-.74,Pe,_e+.74,Pe,.88)}F(Jt,(J*3+ee)*.5-1,(re-7)*.5,(J*3+ee)*.5+1,(re-7)*.5,1.2)}n.restore();let _t=as((_-.07)*2.55,0,1);if(n.save(),n.translate(2*f,0),n.scale(y*R,1),_t<1&&(n.globalAlpha=A*(1-_t**12),n.drawImage(Gc(e.k,!0),-18,-15,36,30)),_t>0){n.globalAlpha=A*_t;let J=Gc(e.k);if(!M)n.drawImage(J,-18,-15,36,30);else{let ee=s*e.size>1.45?2:4;for(let re=0;re<24*Ln;re+=ee){let Ne=re/Ln-16;n.drawImage(J,re,0,ee+1,J.height,Ne,b(Ne+.5*ee/Ln)-15,(ee+1)/Ln,30)}n.drawImage(J,24*Ln,0,12*Ln,J.height,8,-15,12,30)}}n.restore();let L=f+.34*(e.face-f),nt=.57+e.chomp*(1.4+bt(v*2));P(Jt,[16*L-1.65,1.5,16*L+1.65,1.53-.1*_,16*L+1,1.6+nt,16*L-1,1.5+nt]),e.chomp>.25&&F("#ff9877",16*L-.8,1.7+nt*.6,16*L+.8,1.7+nt*.6);for(let J of[-1,1]){let ee=as(1+Math.min(0,J*L)*3.3+.28,0,1);if(!ee)continue;n.globalAlpha=A;let re=J*L<0?J*(5+cs(L)*9):(r===2||r===6?5:6)*L+J*5,Ne=-p*.29;n.save(),n.translate(re,Ne);let _e=r===10?1.81:r===7?3.15:2.57;n.scale(ee*_e/2.5,(.65+.35*ee)*_e/2.5),n.drawImage(Gf(e.k),-2.86,-2.86,5.72,5.72),n.restore();let Pe=e.wing,vt=[.89,1,.82,.79,1.75,.86,.9,.7,1.74,.98,.7,.95][r],$e=5*f+J*(1-_)*5,I=w+.55*J*(1-_)+.41*J*e.turn,T=bt(I+.22*bt(I)),z=m.fan*(1-.36*e.effort+.46*x)*(1-Pe),q=-(8+Pe*8+1.45*z*qr(I))*f*vt+J*(1-_)*(8+2*T)*ee,Q=1.56+T*z*1.72+Pe*8+b(-4)*.47,Z=vt*(4.1+z*qr(I-.43)+Pe*2+1.16*x),Ee=[0,1,5,7,8,9].includes(r)?u:c,oe=r===4||r===10,ye=le=>$e+q*(oe?1-.66*le:1-.35*le*le+.07*bt(le*3)),be=le=>Q+Z*(oe?le*.62:le)+z*.94*(bt(I-le*1.28)-bt(I)),te=[$e,.6,$e+q*.72,Q-.47];for(let le=0;le<=5;le++)te.push(ye(le/5),be(le/5));te.push($e+q*.34,be(1)-.55,$e,2.85),n.globalAlpha=A*ee*.88;let he=n.createLinearGradient($e,0,$e+q,Q+Z*.68);if(he.addColorStop(0,o),he.addColorStop(.37,Ee),he.addColorStop(.81,(r===4?u:Ee)+"c0"),he.addColorStop(1,l+"da"),P(he,te,.62),M)for(let le=0;le<5;le++){let de=le/5;F(r===0?Jt:l+"ef",ye(de),be(de),ye(de+.2),be(de+.2),r===0?.65:.38)}if(M){for(let le=0;le<4;le++){let de=.1+.25*le;F(le%2?"#ffffff97":"#15254e66",$e,1+le*.34,ye(de),be(de),r===8?.76:.33)}F("#fffccebe",$e,.67,$e+q*.72,Q-.39,.57)}if(r===8)for(let le=0;le<5;le++){let de=le*.25;F(le%2?l:u,$e,1+le*.42,ye(de)+q*(.1+.09*qr(le)),be(de)+le*.91,1.14),F(Jt,ye(de)-q*.18,be(de)*.9,ye(de)-q*.13,be(de)*.94,.94)}}if(n.globalAlpha=A,a&&M)for(let J=0;J<3;J++){let ee=.12+1.07*(.5+.5*bt(e.clock*3+J*2))**3,re=qr(e.clock*.66+J*2.1)*21,Ne=bt(e.clock*.66+J*2.1)*17;n.fillStyle="#fffdba",n.fillRect(re-.45,Ne-ee,.9,2*ee),n.fillRect(re-ee,Ne-.45,2*ee,.9)}n.restore()}var{sin:Ce,cos:Ge,PI:Dn,pow:YM,sqrt:ZM,abs:t1,max:JM,min:$M}=Math,at=Dn*2,tn=(n,e,t)=>n+(e-n)*t;function Wc(n,e,t){return[16,8,0].reduce((i,s)=>i+(Math.round(tn(n>>s&255,e>>s&255,t))<<s),0)}function hs(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Yr(n,e,t){return[tn(n[0],e[0],t),tn(n[1],e[1],t),tn(n[2],e[2],t)]}var ci=class{p=[];rgb=[];attr=[];indices=[];grid(e,t,i){let s=this.p.length/3;for(let r=0;r<=t;r++)for(let a=0;a<=e;a++){let[o,c,l=0,u=0]=i(a/e,r/t);if(this.p.push(...o),this.rgb.push((c>>16)/255,(c>>8&255)/255,(c&255)/255),this.attr.push(l,u),a&&r){let p=s+r*(e+1)+a;this.indices.push(p-e-2,p-e-1,p,p-e-2,p,p-1)}}}oval(e,t,i,s=12,r=0,a=0){this.grid(s,Math.ceil(s*.55),(o,c)=>{let l=(c-.5)*Dn;return[[e[0]+t[0]*Ge(l)*Ge(o*at),e[1]+t[1]*Ce(l),e[2]+t[2]*Ge(l)*Ce(o*at)],i,r,a]})}tube(e,t,i,s,r,a=r,o=7,c=0){let l=new V(...t).sub(new V(...e)).normalize(),u=new V(0,0,1);t1(l.z)>.9&&u.set(0,1,0),u.cross(l).normalize();let p=u.clone().cross(l);this.grid(o,1,(h,m)=>{let g=Yr(e,t,m),x=u.clone().multiplyScalar(Ge(h*at)).addScaledVector(p,Ce(h*at)).multiplyScalar(tn(i,s,m));return[[g[0]+x.x,g[1]+x.y,g[2]+x.z],m?a:r,c]})}finish(){let e=new Yt;for(let[t,i,s]of[["position",this.p,3],["tint",this.rgb,3],["detail",this.attr,2]])e.setAttribute(t,new Et(i,s));return e.setIndex(this.indices),e.computeVertexNormals(),e}};var ol=n=>n===0?2:n===1?3:n===24?4:n===33?5:0;function qf(n,e,t){for(let i of t){let s=e.x+(i.x-.5)*(e.w-.45),r=e.z+(i.y-.71)*e.d*2.2,a=i.size*.45;if(i.kind%3===2){n.oval([s,.88,r],[a*.45,a*.39,a*.34],i.kind===2?4421518:10784390,9,2);continue}for(let o=-2;o<=2;o++){let c=[s+o*.16*a,.86+a*(1-.15*Math.abs(o)),r+.066*Ge(o)];i.kind%3===0?(n.tube([s,.86,r],c,.04,.019,i.kind===0?16734058:16226598,16764302,6,2),n.tube([s+o*.08*a,.86+a*.35,r],[c[0]+.08,c[1]-.07,r],.027,.014,16746624,16772243,5,2)):n.grid(1,6,(l,u)=>[[s+(c[0]-s)*u+Ce(u*4+o)*.05+.125*(l-.5)*Ce(u*Math.PI),.85+(c[1]-.85)*u,r+.05*o],i.kind===1?3205794:5814639,2,.058*u])}}}function Yf(n){let e=new Map;return(t,i,s,r,a)=>{let o=e.get(s);if(!o){let p=document.createElement("canvas");p.width=144,p.height=114;let h=p.getContext("2d"),m=new ja(s,0,0,1);m.size=1;let g=new ji(p);g.colorSpace=Nt,g.magFilter=kt,g.minFilter=Xt,g.generateMipmaps=!1,e.set(s,g),o=g;let x=-1;n.push(d=>{let f=Math.floor(d*15);f!==x&&(x=f,m.clock=d,m.beat=d*4,m.finBeat=d*6,m.pulse=.76,h.clearRect(0,0,144,114),h.save(),Xf(h,m,72,57,1.93),h.restore(),g.needsUpdate=!0)})}let c=new tt(new zt,new An({map:o,transparent:!0,depthWrite:!1,side:Vt}));c.onBeforeRender=(p,h,m)=>{c.quaternion.copy(m.quaternion),c.updateMatrixWorld()},c.renderOrder=2,c.layers.set(1),t.add(c);let l=gs(s%48),u=Zn(s%48);return n.push(p=>{let h=r*2.41+p*(u?.29:.63),m=l?(r+.5)/a*2-1:Ce(h);c.position.set(i.x+m*(i.w*.5-.51),u?1.053:.92+i.h*(.22+.54*((r+.5)/a))+.078*Ce(h*2),i.z+.27*Ge(h)),c.scale.set(l?1.04:1.15*Math.tanh(6*Ge(h)),.89,1)}),c}}var $t=n=>document.getElementById(n);function Zf(n,e,t,i,s){let r=e.save,a=e.state,o=$t("panel"),c=$t("content"),l=document.querySelector("main"),u=r.wing??0,p="",h=-1,m="";function g(A,P){l.classList.remove("hide"),p==="tank"&&P!=="tank"&&(s(h,-1),t(null)),p=P,o.hidden=!1,$t("title").textContent=A,c.replaceChildren(),c.scrollTop=0}function x(){p==="tank"&&(s(h,-1),t(null)),p="",o.hidden=!0,c.replaceChildren()}function d(A,P=""){let F=document.createElement("div");return F.className=P,F.innerText=A,c.append(F),F}function f(A,P,F=!1){let D=document.createElement("button");D.innerText=A,D.className=F?"gold":"",D.onclick=()=>{try{P()}catch(H){_(String(H))}},c.append(D)}function _(A){let P=d(A,"warning");c.prepend(P),c.scrollTop=0}function y(A){n.write(A)?location.reload():_(n.error)}function v(A,P=[]){g("\u786E\u8BA4\u9986\u85CF\u526F\u672C","confirm");let F=A.save,D=F.exhibits.reduce((H,G)=>H+G.residents.length,0);d("Lv."+F.rank+"   \xB7   "+F.coins+" \u91D1\u5E01","highlight"),d(F.tanks.length+" \u53E3\u5C55\u7F38   /   "+D+" \u53EA\u5728\u5C55   /   "+(F.individuals.length-D)+" \u53EA\u6682\u517B"),d("\u5C06\u66FF\u6362\u5F53\u524D 3D \u8FDB\u5EA6\u5E76\u4FDD\u7559\u4E0A\u6B21\u5FEB\u7167\u3002\u539F\u7248\u4E0D\u53D7\u5F71\u54CD\uFF0C\u4E24\u8FB9\u8FDB\u5EA6\u72EC\u7ACB\u3002"),f("\u786E\u8BA4\u8F7D\u5165",()=>y(A),!0),f("\u53D6\u6D88",x),P.length&&d(P.join(`
`))}function S(A){if(A&&JSON.parse(A)?.format)v(ar(A));else{let P=Ch(A);v(P.record,P.notes)}}function w(){g("\u6211\u7684\u6C34\u65CF\u9986","library"),d((e.sample?"\u793A\u4F8B\u9986":"\u72EC\u7ACB\u9986\u85CF")+"   \xB7   "+r.tanks.length+" \u7F38   \xB7   "+r.individuals.length+" \u53EA","highlight"),f("\u8BFB\u53D6\u539F\u7248\u526F\u672C",()=>S(Rh()),!0),f("\u5BFC\u5165 JSON",()=>$t("file").click()),d("\u53EA\u8BFB\u5BFC\u5165\uFF0C\u786E\u8BA4\u524D\u53EF\u9884\u89C8\u3002\u4E24\u7248\u8FDB\u5EA6\u72EC\u7ACB\u3002\u82E5\u672A\u627E\u5230\u540C\u6E90\u5B58\u6863\uFF0C\u8BF7\u7528\u539F\u6D4F\u89C8\u5668\u6253\u5F00\u539F\u7248\u5730\u5740\u5E76\u5728\u672B\u5C3E\u52A0 #export-3d\u3002");let A=document.createElement("a");A.href="../index.html#export-3d",A.target="_blank",A.rel="noopener",A.innerText="\u6253\u5F00\u539F\u7248\u53EA\u8BFB\u5BFC\u51FA\u9875 \u2197",c.append(A),d("3D \u5B58\u6863","highlight"),f("\u5BFC\u51FA\u8FDB\u5EA6",()=>Ih(n.record)),f("\u6062\u590D\u5907\u4EFD",()=>v(n.backup())),f(e.sample?"\u7EE7\u7EED\u6211\u7684\u9986":"\u4F53\u9A8C\u793A\u4F8B\u9986",()=>y(n.alternate())),n.error&&(_(n.error),f("\u91CD\u8BD5\u4FDD\u5B58",()=>{n.write()?x():_(n.error)})),d("\u5C55\u5385\u4E0E\u9986\u85CF","highlight");for(let D=0;D<bn(r.rank);D++){let H=D;f(rr[H].name,()=>{if(H===u)return w();n.switchWing(H)?location.reload():_(n.error)},D===u)}for(let D of e.floor.tanks)f(r.tankIds[D.index]+"  \xB7  "+r.exhibits[D.index].residents.length+" \u53EA",()=>C(D.index));let P=new Set(r.exhibits.flatMap(D=>D.uids)),F=r.individuals.filter(D=>!P.has(D.uid));d("\u6682\u517B\u7BB1   \xB7   "+F.length+" \u53EA","highlight");for(let D of F)d("#"+D.uid+"  "+$n[D.kind]+"  "+D.score+" \u5206")}function C(A){if(A<0){g("\u9CB8\u9CA8\u5168\u666F\u7F38","feature"),d("\u516C\u5171\u5C55\u666F \xB7 \u4E0D\u5360\u7528\u9986\u85CF\u540D\u989D"),f("\u6F5C\u5165\u73CA\u745A\u6D45\u6E7E",()=>i(1),!0);return}h=A,g(r.tankIds[A]+"   "+rr[u].tank+"   Lv."+r.tanks[A].level,"tank"),t(A);let P=r.exhibits[A];d("\u5C45\u6C11 "+P.residents.length+" / "+to(r.tanks[A],r.rank)+"     \u9020\u666F "+P.decor.length+" \u4EF6","highlight"),P.residents.length||d("\u8FD9\u53E3\u5C55\u7F38\u6682\u65F6\u6CA1\u6709\u5C45\u6C11\u3002"),P.residents.length&&d("\u70B9\u9009\u4E2A\u4F53\u72EC\u8D4F\uFF0C\u518D\u70B9\u4E00\u6B21\u6062\u590D\u7FA4\u6E38"),P.residents.forEach((F,D)=>{let H=document.createElement("button");H.className="resident",c.append(H),H.innerText=$n[F]+"   #"+P.uids[D]+`
`+hh(F)+"  \xB7  "+P.scores[D]+" \u5206"+(ol(F)?"":"  \xB7  \u50CF\u7D20\u9884\u89C8"),H.setAttribute("aria-pressed","false"),H.onclick=()=>{let G=H.getAttribute("aria-pressed")!=="true";c.querySelectorAll(".resident").forEach(N=>N.setAttribute("aria-pressed","false")),H.setAttribute("aria-pressed",String(G)),s(A,G?D:-1)},H.style.borderLeftColor=ch[sr(F)]}),e.sample&&f("\u6F5C\u5165\u73CA\u745A\u6D45\u6E7E",()=>i(A===0?2:5),!0),f("\u8FD4\u56DE\u5C55\u5385",x,!0),f("\u5168\u90E8\u5C55\u7F38",w)}function R(){g("\u4ECA\u65E5\u8425\u4E1A","report");let A=a.daily,P=e.rep;d(a.day+"   \xB7   \u5168\u9986\u95E8\u7968","highlight"),d("\u5165\u9986 "+A.sold+" \u4EBA   \xB7   \u6536\u5165 "+A.revenue+" \u91D1","sum"),d("\u57FA\u7840 "+A.base+"   +   \u4EBA\u6C14 "+A.premium+"   +   \u88C5\u4FEE "+A.decor),d("\u62CD\u7167 "+A.photos+" \u6B21    \u4F11\u606F "+A.rests+" \u6B21    \u79BB\u9986 "+A.departed+" \u4EBA"),d("\u5F53\u524D\u7968\u4EF7 "+P.price+" \u91D1 / \u4EBA","highlight"),d("\u57FA\u7840 "+P.base+"   +   \u4EBA\u6C14 "+P.premium+"   +   \u88C5\u4FEE "+P.decor.fee),d("\u4EBA\u6C14 "+P.value+" / 100   \xB7   \u6392\u961F "+a.people.filter(Hi).length+" \u4EBA"),d("\u4EC5\u7ED3\u7B97\u5F53\u524D\u5C55\u5385\u5728\u7EBF\u95E8\u7968\u3002\u67E5\u770B\u62A5\u8868\u65F6\u6682\u505C\u8425\u4E1A\u3002"),f("\u8FD4\u56DE\u8425\u4E1A",x,!0)}$t("close").onclick=x,$t("library").onclick=w,$t("report").onclick=R,$t("warning").onclick=w;let b=0;c.addEventListener("touchstart",A=>{b=A.touches[0].clientX}),c.addEventListener("touchmove",A=>{if(innerWidth<innerHeight){let P=A.touches[0].clientX;c.scrollTop+=P-b,b=P}});let M=$t("file");return M.onchange=async()=>{let A=M.files?.[0];if(M.value="",!!A)try{if(A.size>8*1024*1024)throw Error("\u6587\u4EF6\u8FC7\u5927");S(await A.text())}catch(P){_(String(P))}},$t("name").textContent=(e.sample?"\u793A\u4F8B\u9986":rr[u].name)+" Lv."+r.rank,{close:x,tank:C,get selected(){return p==="tank"?h:null},get open(){return!!p},get frozen(){return!!p&&p!=="tank"},update(){let A=r.coins+" \u91D1  \xB7  "+e.count+" \u4EBA\u5728\u9986";m!==A&&(m=A,$t("stats").textContent=A),$t("warning").hidden=!n.error,$t("gain").style.opacity=String(Math.min(1,a.flash*3)),$t("gain").style.transform="translateY("+(-1.5+a.flash)+"em)",a.flash>0&&($t("gain").textContent="\u95E8\u7968 +"+a.amount)}}}function n1(){let e=new Uint8Array(262144),t=hs(427),i=Array.from({length:64},()=>[t()*.8+.1,t()*.8+.1]);for(let r=0;r<256*256;r++){let a=r%256/256,o=Math.floor(r/256)/256,c=8*a+.28*Ce(at*o*2+Ce(a*at*3))+.08*Ge(o*at*7),l=8*o+.24*Ge(a*at*2)+.18*Ce(at*(a*4+o*3)),u=99,p=99;for(let h=Math.floor(l)-1;h<=Math.floor(l)+1;h++)for(let m=Math.floor(c)-1;m<=Math.floor(c)+1;m++){let g=i[(h+16)%8*8+(m+16)%8],x=(m+g[0]-c)**2+(h+g[1]-l)**2;x<u?(p=u,u=x):x<p&&(p=x)}e[r*4]=255*Math.exp(-16*(p-u)),e[r*4+1]=128+55*Ce(Dn*6*a+Ge(o*at*4))+53*Ge(at*(a*4+o*2)),e[r*4+2]=128+70*Ce(Dn*8*o+Ce(a*at*5))+42*Ce(at*(o*8+a*7)),e[r*4+3]=t()*255}let s=new Ki(e,256,256);return s.wrapS=s.wrapT=Ls,s.minFilter=s.magFilter=Xt,s.needsUpdate=!0,s}var Un={clock:{value:0},waves:{value:n1()},aspect:{value:1.78},sun:{value:1},shadows:{value:Array.from({length:5},()=>new ct)}},i1=`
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
`;var Qs=i1;var gt=1652054,us=1667970,Lt=15841377,Kt=16772030,hi=8519674,Fn={value:1},Nn=class extends ci{box(e,t,i,s,r,a,o,c=0){let l=[s,r,a];for(let u=0;u<3;u++)for(let p of[-1,1])this.grid(1,1,(h,m)=>{let g=[e,t,i],x=(u+1)%3,d=(u+2)%3;return g[u]+=p*l[u]/2,g[x]+=(h-.5)*l[x],g[d]+=(m-.5)*l[d],[g,o,c]})}drum(e,t,i,s,r,a,o=0,c=40){this.tube([e,t-r/2,i],[e,t+r/2,i],s,s,a,a,c,o),this.grid(c,1,(l,u)=>[[e+s*u*Ge(at*l),t+r/2,i+s*u*Ce(at*l)],a,o])}},Zr=new dt({uniforms:{...Un,day:Fn},side:Vt,vertexShader:`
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
if(detail.x==3.)col+=vec3(.38,.32,.2)*pow(1.-abs(dot(N,V)),3.)+vec3(.17,.1,.04);
gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:"varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}"});function er(n){return new tt(n.finish(),Zr)}var s1=new dt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.015,.045,.12,.62*pow(max(0.,1.-dot(q,q)),2.));}"}),r1=new zt;function fs(n,e,t,i){let s=new tt(r1,s1);return s.rotation.x=-Math.PI/2,s.position.set(n,.012,e),s.scale.set(t,i,1),s.renderOrder=-2,s.layers.set(1),s}var Xc=[15750469,5495242,16756277,16222381,7180799,16774105,9655477],o1=[3744570,6568497,16297810,2105656,11161649];function qc(n){let e=new Nn,t=Xc[n%7],i=[16761751,16767662,12481618,16758145][n%4],s=o1[n%5],r=n%2?gt:4611201,a=1643820,o=e.box.bind(e);o(0,.727,0,.44,.517,.32,t),o(0,.98,0,.24,.115,.24,i),o(0,.58,0,.46,.059,.335,n%2?Kt:gt),n%3===0&&o(0,.532,0,.52,.164,.398,t),o(0,1.267,0,.562,.523,.498,i),o(0,1.52,-.026,.62,.183,.571,s),o(0,1.307,-.197,.59,.36,.22,s);for(let u of[-1,1]){o(u*.119,1.235,.255,.059,.093,.028,a),o(u*.13,1.26,.274,.022,.026,.012,Kt),o(u*.178,1.158,.252,.088,.039,.011,16025714),o(u*.287,1.35,0,.067,.225,.45,s),o(u*.284,1.206,-.025,.076,.12,.116,i);let p=u===1?4:5,h=u===1?6:7;o(u*.124,.308,0,.175,.428,.212,r,p),o(u*.124,.094,.039,.199,.161,.309,n%2?7222336:a,p),o(u*.124,.042,.039,.204,.069,.315,Kt,p),o(u*.289,.848,0,.147,.212,.257,t,h),o(u*.286,.666,.024,.139,.203,.171,i,h),o(u*.154,.832,.172,.052,.267,.031,gt)}o(0,.765,-.207,.361,.383,.183,gt),o(0,.721,-.304,.302,.18,.037,Xc[(n+2)%7]),o(0,.82,-.332,.086,.056,.025,Kt);for(let u=0;u<4;u++)o(.077*u-.172,1.444-u%2*.04,.24,.094,.152,.069,s);n%3===0?(o(0,1.601,0,.661,.162,.602,Xc[(n+2)%7]),o(0,1.544,.295,.633,.064,.298,Kt),o(0,1.705,0,.113,.052,.117,Kt)):n%3===1?(o(0,1.32,-.331,.26,.28,.226,t),o(0,1.12,-.422,.28,.431,.21,s)):o(.161,1.62,0,.239,.111,.398,s),o(0,.67,.232,.29,.156,.125,a,8),o(0,.67,.31,.122,.114,.059,9627115,8);let c=Zr.clone();c.uniforms={...Zr.uniforms,motion:{value:new ct}},c.vertexShader=`uniform vec4 motion;
`+Zr.vertexShader.replace("vec3 N=",`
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
 vec3 N=`);let l=new tt(e.finish(),c);return l.scale.setScalar(n%5===2?.69:.9+.048*(n%4)),l}var al=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function a1(n,e){let t=qc(n),i=fs(0,0,1.35,.99),s=new tt(new Rr(.16),new An({color:16776424}));return t.add(s),s.position.set(0,1.16,.51),e.add(t,i),{body:t,foot:i,flash:s}}function Jf(n,e){let t=new Map;return{update(i){let s=new Set(e.state.people.map(r=>r.id));for(let[r,{body:a,foot:o,flash:c}]of t)s.has(r)||(n.remove(a,o),a.geometry.dispose(),a.material.dispose(),c.geometry.dispose(),c.material.dispose(),t.delete(r));for(let r of e.state.people){t.has(r.id)||t.set(r.id,a1(r.id,n));let{body:a,foot:o,flash:c}=t.get(r.id),l=r.age,u=r.phase==="rest"?al((l-.17)*1.7)*al((4.2-l)*1.7):0,p=r.phase==="photo"?al(l*2.6)*al((1.5-l)*2.4):0,h=r.phase==="pay"?Math.sin(Math.min(Dn,l*3.35)):0,m=r.target?.seat,g=r.distance*8.6/a.scale.x,x=tn(r.x+r.sideX,m?.x??r.x,u),d=tn(r.z+r.sideZ,m?.z??r.z,u),f=.043*r.pace*Ce(g)**2+.009*Ce(i*3+r.id);a.position.set(x,.018+f+u*(.56-.51*a.scale.x),d),o.position.set(x,.014,d),a.rotation.y=r.angle,a.rotation.z=.031*r.pace*Ge(g),a.material.uniforms.motion.value.set(.63*r.pace*Ce(g),p-h,.046*Ce(i*2+r.id)+.26*(r.look??0),u),c.visible=p>.9&&Math.abs(l-.68)<.094,c.scale.setScalar(Math.max(0,1-Math.abs(l-.68)*10))}}}}function $f(n,e,t){let s=t+1.43;n.add(fs(-3.02,s,3.5,2.42)),e.box(-3.02,.39,s,1.77,.8,1.46,us);for(let u of[.12,.73])e.box(-3.02,u,s,1.87,.083,1.54,Lt,3);e.box(-3.02,.84,s,1.98,.14,1.57,Kt);for(let u of[-1,1])e.box(-3.02-.8,1.52,s+.63*u,.096,1.66,.096,Lt,3),e.box(-3.02+.74,1.52,s+.63*u,.081,1.66,.081,gt);for(let u=-4;u<=4;u++){let p=u%2?Kt:15948102;e.box(-3.02+u*.24,2.25,s,.243,.157,1.94,p),e.box(-3.02+u*.24,2.12,s+.91,.243,.21,.118,p)}let r=qc(5);r.position.set(-3.02,.35,s),r.rotation.y=1.21,n.add(r),e.box(-3.02,.42,s+.78,1.19,.36,.04,gt);let a=document.createElement("canvas");a.width=192,a.height=54;let o=a.getContext("2d");o.font="bold 46px Microsoft YaHei,sans-serif",o.textAlign="center",o.fillStyle="#ffe596",o.fillText("\u552E \u7968 \u5904",96,44);let c=new ji(a);c.colorSpace=Nt;let l=new tt(new zt(1.16,.33),new An({map:c,transparent:!0}));l.position.set(-3.02,.435,s+.81),n.add(l);for(let u=0;u<4;u++){let p=-1.46+.94*u;e.drum(p,.024,s,.246,.024,gt,0,8),e.drum(p,.041,s,.201,.011,Lt,3,8)}for(let u=0;u<2;u++){let p=u?3.58:2.16;for(let h of[-1,1])e.box(p+h*.12,.036,t+2.32,.2,.044,.15,u?16750953:hi,1);e.box(p,.036,t+2.32+(u?.15:-.15),.16,.044,.167,u?16750953:hi,1)}}function Kf(n,e,t,i){let{extra:s,front:r,items:a}=t,o=hs(331),c=new Nn;c.box(0,-.39,0,23.1,.76,16.1,gt),c.box(0,-.17,0,23.18,.09,16.18,Lt,3);let l=er(c);l.scale.z=1+s/16,l.position.z=s/2,l.layers.set(1),n.add(l);function u(g,x,d){n.add(fs(g,x,d*3.8,d*3.6)),e.drum(g,.36,x,d,.72,Kt,0,10),e.drum(g,.69,x,d+.045,.13,Lt,3,10),e.drum(g,.77,x,d*.85,.05,gt,0,10),e.drum(g,.15,x,d+.02,.16,us,0,10);for(let f=0;f<24;f++){let _=f*2.4,y=d*(.69+o()*1.31),v=d*(1.1+o()*1.84);e.grid(2,10,(S,w)=>{let C=(S-.5)*d*.73*Ce(w*3.14);return[[g+y*w*Ge(_)-C*Ce(_),.78+v*Ce(w*2.09)+.06*(S===.5?1:0),x+y*w*Ce(_)+C*Ge(_)],S===0?681819:f%2?3520377:9689455,0,.041*w]})}}function p(g,x,d){e.drum(g,.12,x,.3,.24,gt,0,8),e.drum(g,d/2,x,.082,d,Lt,3,8);for(let y of[-1,1])e.drum(g,d+.29*y,x,.26,.095,gt,0,8);e.drum(g,d,x,.215,.53,16768915,1,8),e.oval([g,d+.38,x],[.13,.14,.13],Lt,8,3);for(let y=0;y<4;y++)e.box(g+.16*Ge(y*1.57+.78),d,x+.16*Ce(y*1.57+.78),.033,.54,.033,Lt,3);let f=new dt({transparent:!0,depthWrite:!1,blending:Vs,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(p*3.6,0.,0.));}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(1.,.52,.14,.48*exp(-dot(p,p)*21.));}"}),_=new tt(new zt,f);_.position.set(g,d,x),_.renderOrder=6,n.add(_)}for(let g of[-1,1]){for(let x=-3;x<4+Math.floor(s/2.3);x++){let d=x*2.3;e.box(11.26*g,.3,d,.32,.6,2.3,us),e.box(11.26*g,.62,d,.42,.08,2.3,Lt,3),e.box(11.26*g,.51,d,.45,.044,1.7,hi,1)}for(let x of[-6.7,-3.22]){e.box(8.07*g,3.17,x,.87,6.34,.84,gt);for(let d of[-1,1])e.box(8.07*g,3.17,x+.43*d,.46,5.78,.04,us),e.box(8.07*g,3.17,x+.47*d,.11,5.63,.05,16768913,1),e.box(8.07*g+.43*d,3.17,x,.06,5.9,.42,Lt,3);for(let d of[.22,.57,5.98,6.25])e.box(8.07*g,d,x,1.09,.15,1.1,Lt,3);e.drum(8.07*g,6.42,x,.49,.18,gt,0,8),e.oval([8.07*g,6.55,x],[.28,.29,.28],Kt,10,1)}u(9.55*g,-3.7,.73),u(8.76*g,-2.96,.51),u(g*9.82,r+1.45,.77),i&&u(g*10.62,.26,.39),p(4.99*g,r+1.5,2.24),i&&p(g*10.48,-.84,2.55),u(8.48*g,r+1.37,.48)}for(let g of t.seats){let{x,z:d}=g.seat,f=g.angle===0?-1:1;n.add(fs(x,d,3,1.2));for(let _=0;_<4;_++)e.box(x,.53,d+(_-1.5)*.15,2.11,.1,.136,_%2?14251586:16759661);for(let _=0;_<3;_++)e.box(x,.73+_*.16,d+.29*f,2.11,.134,.085,15178068);for(let _ of[-1,1])e.box(x+_*.92,.53,d+.26*f,.1,1.06,.106,gt),e.box(x+_*.92,.25,d-.23*f,.11,.5,.12,gt),e.box(x+_*.92,.64,d,.1,.1,.61,Lt,3)}for(let g of a){let x=ki(g.col),d=zi(g.row);g.kind<3&&u(x,d,.295),g.kind>=6&&p(x,d,1.86)}$f(n,e,r);let h=new Nn;h.box(0,3.02,-7.64,22.75,6.04,.34,gt);for(let g=-11;g<=11;g++)h.box(g,3.1,-7.46,.87,6.12,.1,us),h.box(g,6.34,-7.63,.86,.36,.5,2516102),h.box(g,6.32,-7.35,.43,.09,.09,hi,1);h.box(0,6.57,-7.63,23,.12,.57,Lt,3);let m=er(h);return n.add(er(e),m),m}var ui=1054769,l1=16774858;function Yc(n,e,t,i=0){n.grid((e.length-1)*3,30,(s,r)=>{let a=s*(e.length-1),o=Math.min(e.length-2,Math.floor(a)),c=e[o],l=e[o+1],u=a-o;return[[tn(c[0],l[0],u),tn(c[1],l[1],u)+tn(c[2],l[2],u)*Ce(r*at),tn(c[3],l[3],u)*Ge(r*at)],i,t]})}function vn(n,e,t,i,s,r,a=0,o=0){n.grid((i.length-1)*6,9,(c,l)=>{let u=Yr(e,t,c),p=c*(i.length-1),h=Math.min(i.length-2,Math.floor(p)),m=Yr(i[h],i[h+1],p-h),g=Yr(u,m,l);return g[2]+=.012*Ce(l*Dn)*Ge(c*at*6),[g,l>.91?r:Wc(s,r,.12+.18*Ge(c*at*9)*l+.17*l),o,a*l]})}function Zc(n,e,t,i,s,r){for(let a of[-1,1]){for(let[o,c]of[1,.88,.63].entries())n.oval([e,t,a*(i+o*s*.13)],[s*c,s*c,s*.48],[ui,r,331809][o],14,6);n.oval([e+s*.21,t+s*.28,a*(i+s*.75)],[s*.22,s*.22,s*.09],16777215,8,6)}}function jf(n){let e=new ci,t=n===2,i=t?16742422:2644205;Yc(e,[[.81,-.063,.022,.026],[.731,.015,.146,.094],[.57,.057,.255,.161],[.36,.041,.351,.217],[.04,.012,.407,.233],[-.24,.013,.389,.205],[-.45,.007,.287,.137],[-.68,0,.116,.065],[-.79,0,.091,.032]],n),vn(e,[-.68,.08,0],[-.68,-.08,0],t?[[-.98,.256,0],[-1.12,.214,0],[-1.166,.08,0],[-1.166,-.12,0],[-1.08,-.24,0],[-.96,-.245,0]]:[[-1.19,.317,0],[-1.056,.13,0],[-1.017,0,0],[-1.066,-.14,0],[-1.205,-.31,0]],t?i:16768035,ui),vn(e,[.46,.21,0],[-.65,.07,0],[[.34,.398,0],[.2,.505,0],[-.09,.53,0],[-.24,t?.4:.51,0],[-.4,.456,0],[-.53,.37,0],[-.66,.11,0]],i,ui),vn(e,[-.03,-.28,0],[-.65,-.075,0],[[-.16,-.39,0],[-.4,-.412,0],[-.548,-.36,0],[-.63,-.08,0]],i,ui);for(let s of[-1,1])vn(e,[.25,.007,s*.216],[.19,-.14,s*.203],[[.048,-.011,s*.395],[-.112,-.09,s*.456],[-.153,-.197,s*.45],[-.074,-.277,s*.408],[.07,-.247,s*.326]],t?16750867:16768582,ui,1),vn(e,[.29,-.245,s*.094],[.13,-.25,s*.105],[[.178,-.421,s*.173],[.043,-.473,s*.185],[-.012,-.318,s*.112]],i,ui,.42),e.tube([.819,-.062,0],[.744,-.096,s*.079],.012,.008,ui),e.tube([.744,-.096,s*.079],[.678,-.085,s*.129],.009,.005,ui),e.oval([.783,-.088,0],[.033,.022,.063],t?16356422:2386900,12);return Zc(e,.538,.099,.166,.103,t?16758571:13692415),e.finish()}function c1(){let n=new ci;Yc(n,[[.846,-.044,.042,.196],[.826,-.012,.088,.242],[.738,-.005,.142,.302],[.54,0,.183,.303],[.282,.01,.195,.256],[.04,.014,.18,.211],[-.255,.018,.147,.154],[-.57,.015,.091,.085],[-.841,.012,.046,.037],[-.936,0,.027,.019]],1),n.oval([.843,-.047,0],[.015,.023,.199],465201,28),n.oval([.84,-.073,0],[.016,.009,.182],13754847,20);for(let e of[-1,1])vn(n,[.29,-.038,e*.18],[-.056,-.109,e*.101],[[.175,-.153,e*.402],[-.12,-.296,e*.642],[-.197,-.319,e*.66],[-.119,-.182,e*.421],[-.14,-.097,e*.122]],2642289,12313304,.22,8),vn(n,[-.4,-.046,e*.088],[-.56,-.037,e*.065],[[-.61,-.127,e*.203],[-.646,-.103,e*.162],[-.579,-.054,e*.091]],2642289,9746115);return Zc(n,.736,.001,.299,.021,11917258),vn(n,[.12,.149,0],[-.28,.104,0],[[-.045,.285,0],[-.206,.388,0],[-.254,.387,0],[-.193,.24,0],[-.309,.115,0]],2376802,8636116,0,8),vn(n,[-.489,.078,0],[-.69,.048,0],[[-.661,.173,0],[-.658,.096,0],[-.721,.05,0]],2376802,7050141),vn(n,[-.85,.041,0],[-.849,-.034,0],[[-1.164,.462,0],[-1.177,.38,0],[-1.048,.08,0],[-1.033,-.009,0],[-1.155,-.286,0],[-1.147,-.326,0]],2442084,10207959,0,8),n.finish()}function h1(){let n=new ci;for(let e of[-1,1])n.grid(26,30,(t,i)=>{let s=i*1.37,r=.51-.21*i-.51*i*i,a=-.606+.38*i+.013*i*i;return[[tn(r,a,t),.092*Ce(t*Dn)*(1-i)+.032*i,s*e],0,4]}),n.oval([.49,.01,e*.235],[.109,.066,.085],2380153),vn(n,[.39,0,e*.26],[.46,-.054,e*.113],[[.68,.04,e*.28],[.779,.021,e*.302],[.692,-.042,e*.161]],12379881,2177890);Zc(n,.525,.036,.305,.028,l1),Yc(n,[[.534,-.01,.025,.17],[.423,-.004,.08,.268],[.09,.001,.135,.356],[-.32,.012,.105,.261],[-.59,0,.029,.057]],4),n.oval([.529,-.021,0],[.018,.025,.148],ui);for(let e=0;e<16;e++)n.tube([-.57-.065*e,0,0],[-.635-.065*e,0,0],.02-e*.001,.019-e*.001,1586513);return vn(n,[-.283,.073,0],[-.51,.04,0],[[-.47,.22,0],[-.447,.079,0],[-.53,.032,0]],2310756,9887207),n.finish()}function u1(){let n=new ci;n.grid(64,18,(e,t)=>{let i=e*at,s=t*Dn*.56,r=.664*Ce(s)*(1+.024*Ge(i*16));return[[r*Ge(i),.24+.63*Ge(s)+.03*Ce(i*16)*t,r*Ce(i)],0,5]});for(let e=0;e<19;e++){let t=e*2.4,i=e<5?.16:.54,s=e<5?1.12:.97+.55*(Ce(e*3.8)*.5+.5);n.grid(5,25,(r,a)=>{let o=t+.25*Ce(a*8+e),c=(e<5?.064+.023*Ge(a*43+e):.018)*(1.05-a*.88);return[[i*Ge(o)+c*Ge(r*at)+.072*Ce(a*11+e),.21-a*s,i*Ce(o)+c*Ce(r*at)],Wc(e<5?16756187:10877695,9657321,a),0,a]})}return n.finish()}var Qf=[null,c1(),jf(2),jf(3),h1(),u1()];function ed(n=0,e=!1){return new dt({uniforms:{...Un,kind:{value:n},visibility:{value:1},beat:{value:0},turn:{value:0},tankDepth:{value:0},tankCenter:{value:0}},side:Vt,transparent:e,depthWrite:!e,vertexShader:`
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
 }`,fragmentShader:Qs+`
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
 }`})}function td(n,e){let t=n.focus===5,i=new tt(t?new Cr(.5,.5,1,56):new Ei,new dt({uniforms:{...Un,day:Fn,kind:{value:n.focus}},side:e?En:Ft,transparent:e,depthWrite:!e,vertexShader:"varying vec3 P,L,N;void main(){L=position;N=normal;P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:Qs+`
 varying vec3 P,L,N;uniform float day,kind;
 void main(){
 vec3 V=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
 float fres=pow(1.-abs(dot(V,normalize(N))),3.);
 float h=L.y+.5;vec2 q=P.xz+vec2(.31,.15)*h;
 float u=q.x+q.y*.72;
 float ca=ripple(q+vec2(0.,2.5*h));
 float rays=texture2D(waves,vec2(u*.047+clock*.006,.43+clock*.003)).g;
 vec3 deepC=kind==5.?vec3(.12,.035,.37):vec3(.008,.085,.26);
 vec3 surf=kind==5.?vec3(.64,.41,1.):kind==2.?vec3(.09,1.,.77):vec3(.03,.92,1.);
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
 float glint=fres*.62+edge*.42+line*.49+seam*.21+flare*.29+sheen*(.053+.11*day);
 if(abs(N.y)>.95){
 gl_FragColor=vec4(surf*.71+ca*.51+sheen*.11,.32+ca*.38);
 }else{
 gl_FragColor=vec4(mix(surf,vec3(.85,1.,1.),min(1.,glint*2.6))+.29*ca,.092+.23*rays*rays*h+glint);}
 #endif
 }`,defines:e?{}:{BACK_WALL:1}}));return i.position.set(n.x,.72+n.h/2,n.z),i.scale.set(n.w,n.h,n.d),i.renderOrder=4,i.userData.focus=n.focus,i}function f1(n,e){let{x:t,z:i,w:s,d:r,h:a,focus:o}=e;function c(l,u,p,h,m=0){o===5?n.drum(t,l,i,s/2+p,u,h,m,56):n.box(t,l,i,s+2*p,u,r+2*p,h,m)}c(.34,.68,.13,gt),c(.08,.16,.25,1056825),c(.18,.046,.21,hi,1),c(.43,.32,.16,2646137),c(.64,.13,.21,Lt,3),c(.72,.07,.14,Kt,1),c(.79,.11,-.01,o===5?4466563:2123144,2);for(let l=0;l<2;l++){let u=a+.69+l*.14,p=l?Lt:gt;if(o===5)n.tube([t,u-.06,i],[t,u+.06,i],s/2+.04,s/2+.04,p,p,56,3);else for(let h of[-1,1])if(n.box(t,u,i+h*r/2,s+.18,.13,.12,p,3),n.box(t+h*s/2,u,i,.14,.13,r,p,3),!l)for(let m of[-1,1])n.box(t+h*s/2,.72+a/2,i+m*r/2,.085,a,.085,Lt,3)}if(o!==5)for(let l=-Math.floor(s/2);l<=s/2;l++)for(let u of[-1,1])n.box(t+l,.42,i+u*(r/2+.171),.73,.19,.035,gt),n.box(t+l,.42,i+u*(r/2+.196),.29,.048,.03,hi,1)}function d1(n,e){let t=hs(301+e.focus);for(let i=0;i<e.w*6;i++){let s=t()-.5,r=e.x+s*(e.w-.98),a=e.z+(t()-.5)*(e.d-1.37)*(e.focus===5?.67:1),o=(.31+t()*.51)*(1+Math.abs(s)*1.45);n.oval([r,.847,a],[.6,.03,.49],1258339,8,2),n.oval([r,.89,a],[.46,o*.58,.36],i%2?2184316:3307403,7,2);for(let c=0;c<5;c++){let l=t()*at,u=o*(.67+.54*t()),p=i%3===0,h=[r,.97,a],m=[r+.43*Ge(l),.97+u,a+.38*Ce(l)];if(p){let g=i%2?16738408:16751416;n.tube(h,m,.065,.043,g,16758650,5,2);for(let x of[-1,1]){let d=[r+.21*Ge(l),.97+u*.45,a+.17*Ce(l)];n.tube(d,[d[0]+x*.16,d[1]+.24,d[2]],.045,.026,g,16751763,5,2)}n.oval(m,[.06,.077,.06],16765322,5,2)}else n.grid(1,6,(g,x)=>[[r+.4*Ge(l)*x+.13*Ce(x*6+l)+(g-.5)*.18*Ce(Math.PI*x),.88+u*x,a+.37*Ce(l)*x],x>.7?8645548:1160600,2,x*.075])}}}function nd(n,e){let t=[],i=[],s=new Map,r=Yf(i),a=new Map,o=[{x:0,z:-5,w:15,d:4.8,h:5.35,focus:1,index:-1},...e.floor.tanks];for(let l of o){let f=function(_,y,v,S,w,C,R){let b=ed(_,_===5),M=new tt(Qf[_],b);b.uniforms.sun={value:.91},b.uniforms.tankDepth.value=l.d/2,b.uniforms.tankCenter.value=l.z,M.scale.setScalar(y),y<.62&&M.layers.set(1),u.add(M),s.get(l.index)?.push(M),i.push(A=>{let P=S+A*R;M.position.set(l.x+Ce(P)*w,v+(l.index<0?.19:.071)*Ce(P*2+A*.37+S),l.z+Ge(P)*C),M.rotation.y=_===5?P:Math.atan2(Ce(P)*C,Ge(P)*w),M.rotation.z=_===5?.13*Ce(P):.064*Ge(P*2),b.uniforms.beat.value=A*(_===1?2:_===5?2.8:5.3)+S,b.uniforms.turn.value=_===5?0:-.31*Math.pow(Ce(P),8)})};var c=f;let u=new dn,p=new Nn;a.set(l.index,u),n.add(u),f1(p,l),l.index<0||e.sample?d1(p,l):qf(p,l,e.save.exhibits[l.index].decor),u.add(er(p));let h=[],m=hs(39);for(let _=0;_<12*l.w;_++)h.push((_%2?1:-1)*(.29+.11*m())*l.w,m(),(m()-.5)*l.d*.44);let g=new Yt().setAttribute("position",new Et(h,3)),x=new Tr(g,new dt({transparent:!0,depthWrite:!1,uniforms:{...Un,h:{value:l.h}},vertexShader:`uniform float clock,h;varying float alpha;
 void main(){vec3 p=position;float v=fract(p.y+clock*(.081+.061*fract(p.x*51.)));
 p.y=.91+v*(h-.26);p.x+=.117*sin(v*11.+clock+p.z);alpha=.64*sin(3.14*v);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=clamp((14.+24.*fract(position.y*21.))*projectionMatrix[1][1],1.,11.);} `,fragmentShader:"varying float alpha;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.81,1.,1.,alpha*smoothstep(.12,.38,d)*(1.-smoothstep(.39,.5,d)));}"}));x.position.set(l.x,0,l.z),x.frustumCulled=!1,x.layers.set(1),u.add(x);let d=td(l,!0);if(d.userData.index=l.index,t.push(d),u.add(d,td(l,!1)),l.focus===1){f(1,2.64,3.63,-.1,4.03,.57,.184);for(let _=0;_<10;_++)f(_%4?3:2,.25+_%3*.062,1.95+_%4*.28,_*.31+.31,6,.94,.28)}else{s.set(l.index,[]);let _=e.save.exhibits[l.index].residents;_.forEach((y,v)=>{let S=ol(y),w=S===5;if(!S){s.get(l.index).push(r(u,l,y,v,_.length));return}let C=e.sample?w?.54:v?.41:.63:w?.39:.305;f(S,C,.89+l.h*(.28+.48*(v+.5)/_.length),v*2.41,l.w*(w?.234:.265),l.d*.192,w?.24:.54)})}}return{panes:t,groups:a,solo(l,u){s.get(l)?.forEach((p,h)=>p.visible=u===-1||u===h)},update(l){i.forEach(u=>u(l))}}}function id(n,e,t,i,s){let r=new Uint8Array(5336),a=[0,14127449,16775391,4832410,15189640,4353478];for(let p=0;p<1334;p++){let h=a[s?.tiles[p]??s?.base??0];h&&r.set([h>>16,h>>8&255,h&255,255],4*p)}let o=new Ki(r,29,46);o.needsUpdate=!0;let c=new pn(1,1),l=new ze,u=new tt(new zt(23,16+i),new dt({uniforms:{...Un,finishes:{value:o},extra:{value:i},day:Fn,size:{value:l},mirror:{value:c.texture}},vertexShader:"varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Qs+`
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
 }`}));return u.position.z=i/2,u.rotation.x=-Math.PI/2,u.layers.set(1),n.add(u),p=>{t.getDrawingBufferSize(l),c.setSize(Math.round(l.x*.55),Math.round(l.y*.55)),p.layers.disable(1),e.scale.y=-1,t.setRenderTarget(c),t.render(n,p),p.layers.enable(1),e.scale.y=1,t.setRenderTarget(null),t.render(n,p)}}var p1={yaw:.22,pitch:.5,zoom:1,x:0,z:0};function sd(n,e,t){let i={...p1,z:t/2,zoom:Math.max(.39,13.1/(13.85+t*.57))},s=new zs(-1,1,1,-1,.1,130),r={...i},a={...i},o=fc.clamp;function c(){Object.assign(r,i,{yaw:i.yaw+Math.round((a.yaw-i.yaw)/(2*Math.PI))*2*Math.PI})}function l(_){r.zoom=o(r.zoom*_,Math.min(.6,i.zoom),4.5)}let u=13,p=1.93,h=1.93;function m(_){for(let b of Object.keys(r))a[b]+=(r[b]-a[b])*(1-Math.exp(-_*14));p+=(h-p)*(1-Math.exp(-_*12));let y=n.width/n.height;u=Math.max(13.1,22/y)/a.zoom,s.top=u/2,s.bottom=-u/2,s.right=u/2*y,s.left=-s.right,s.updateProjectionMatrix();let{x:v,z:S,pitch:w,yaw:C}=a,R=50*Math.cos(w);s.position.set(v+R*Math.sin(C),p+50*Math.sin(w),S+R*Math.cos(C)),s.lookAt(v,p,S),s.updateMatrixWorld()}let g=new Map;function x(_){return innerWidth<innerHeight?new ze(_.clientY,innerWidth-_.clientX):new ze(_.clientX,_.clientY)}let d=new ze,f=!1;return n.oncontextmenu=_=>_.preventDefault(),n.onpointerdown=_=>{n.setPointerCapture(_.pointerId),d=x(_),g.set(_.pointerId,d),f=g.size===1&&_.button===0},n.onpointermove=_=>{let y=g.get(_.pointerId);if(!y)return;let v=x(_),S=v.x-y.x,w=v.y-y.y,C=n.clientHeight;if(v.distanceTo(d)>5&&(f=!1),g.size===1&&_.buttons!==2&&!_.shiftKey)r.yaw-=S*3.4/C,r.pitch=o(r.pitch+w*2/C,.2,1.34);else{let R=[...g].find(([F])=>F!==_.pointerId)?.[1];R&&l(Math.max(5,v.distanceTo(R))/Math.max(5,y.distanceTo(R)));let b=u/C/(R?2:1),M=Math.cos(a.yaw),A=Math.sin(a.yaw),P=w/Math.sin(a.pitch);r.x=o(r.x-b*(S*M+P*A),-10,10),r.z=o(r.z-b*(P*M-S*A),-7,7+t)}g.set(_.pointerId,v)},n.onpointerup=_=>{if(g.delete(_.pointerId),f){let y=x(_);e(new ze(2*y.x/n.clientWidth-1,1-2*y.y/n.clientHeight))}f=!1},n.onpointercancel=_=>{g.delete(_.pointerId),f=!1},n.onwheel=_=>{_.preventDefault(),l(Math.exp(-_.deltaY*.0014))},{view:a,goal:r,reset:c,zoom:l,update:m,camera:s,aimAt(_){h=_}}}var yn=document.querySelector("main"),Kr=document.querySelector("canvas"),jc=new URLSearchParams(location.search).has("capture");if(!Kr.getContext("webgl2",{alpha:!1,preserveDrawingBuffer:jc}))throw yn.textContent="\u89C2\u8D4F\u5927\u5385\u9700\u8981 WebGL 2\uFF0C\u8BF7\u5F00\u542F\u786C\u4EF6\u52A0\u901F",Error("WebGL2 unavailable");var tr=new Za({canvas:Kr,preserveDrawingBuffer:jc});tr.info.autoReset=!1;var cl=new Sr,hl=new dn,m1=new Nn;cl.add(hl);var Ni=new lo,$r=Ni.record,St=new oo($r.save,$r.shift,$r.sample),ul=new dn;hl.add(ul);var jr=nd(hl,St),g1=Jf(ul,St),x1=id(cl,hl,tr,St.floor.extra,St.save.rooms?.[St.save.wing]),_1=Kf(ul,m1,St.floor,St.sample),nr=n=>document.getElementById(n),fi=!1,ps=!1,ds=$r.shift.time,Mt=sd(Kr,n=>{if(qn.open){qn.close();return}let e=new Pr;e.setFromCamera(n,Mt.camera);let t=e.intersectObjects(jr.panes,!1)[0];if(!t){yn.classList.toggle("hide");return}qn.tank(t.object.userData.index)},St.floor.extra),Jr,qn=Zf(Ni,St,n=>{yn.classList.toggle("detail",n!==null),ul.visible=n===null;for(let[t,i]of jr.groups)i.visible=n===null||t===n;if(n===null){Mt.aimAt(1.93),Jr&&Object.assign(Mt.goal,Jr),Jr=void 0;return}Jr??={...Mt.goal};let e=St.floor.tanks.find(t=>t.index===n);Mt.aimAt((e.h+.92)/2),Object.assign(Mt.goal,{x:e.x+e.w*.53,z:e.z,yaw:.065,pitch:.23,zoom:Math.min(4.2,10.9/(e.h+1.13))})},n=>{if(!Ni.write())return;let e=[ds,+fi,+ps,...Object.values(Jr??Mt.view),qn.selected??-1].join(",");location.href="bay.html?focus="+n+"&night="+Number(fi)+"#"+e},jr.solo),Ui=location.hash.slice(1).split(",").map(Number);if((Ui.length===8||Ui.length===9)&&Ui.every(Number.isFinite)){let[n,e,t,i,s,r,a,o]=Ui;ds=n,fi=!!e,ps=!!t,Object.assign(Mt.goal,{yaw:i,pitch:s,zoom:r,x:a,z:o}),Object.assign(Mt.view,Mt.goal),Fn.value=fi?0:1,Ui[8]>=0&&St.sample&&Ui[8]<2&&Number.isInteger(Ui[8])&&qn.tank(Ui[8]),history.replaceState(null,"",location.pathname+location.search)}function Qc(){yn.classList.toggle("night",fi),yn.classList.toggle("pause",ps)}Qc();nr("sun").onclick=()=>{fi=!fi,Qc()};nr("pause").onclick=()=>{ps=!ps,Qc()};nr("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled?yn.requestFullscreen().catch(()=>yn.classList.toggle("hide")):yn.classList.toggle("hide")};var v1={\u5168\u666F:()=>{qn.close(),Mt.reset()},"\u21B6":()=>Mt.goal.yaw-=Math.PI/4,"\uFF0D":()=>Mt.zoom(.8),"\uFF0B":()=>Mt.zoom(1.25),"\u21B7":()=>Mt.goal.yaw+=Math.PI/4};for(let[n,e]of Object.entries(v1)){let t=document.createElement("button");t.innerText=n;let i={"\u21B6":"M8 2v4h6v2h3v3h2v5h-3v-4h-2V9H8v4L1 7z","\uFF0D":"M3 9h14v3H3z","\uFF0B":"M3 9h6V3h3v6h6v3h-6v6H9v-6H3z","\u21B7":"M12 2v4H6v2H3v3H1v5h3v-4h2V9h6v4l7-6z"};i[n]&&(t.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" style="display:block"><path d="'+i[n]+'"/></svg>'),t.onclick=e,t.title={"\u21B6":"\u5411\u5DE6\u65CB\u8F6C","\u21B7":"\u5411\u53F3\u65CB\u8F6C","\uFF0D":"\u7F29\u5C0F","\uFF0B":"\u653E\u5927"}[n]||"\u6062\u590D\u5168\u666F",t.setAttribute("aria-label",t.title),document.querySelector("nav").append(t)}window.onkeydown=n=>{n.key===" "&&(n.preventDefault(),nr("pause").click()),n.key==="Escape"&&(qn.close(),Mt.reset(),yn.classList.remove("hide")),n.key==="n"&&nr("sun").click()};var rd=680;function eh(){let n=Math.max(innerWidth,innerHeight),e=Math.min(innerWidth,innerHeight);yn.style.width=n+"px",yn.style.height=e+"px",yn.style.transform="translate(-50%,-50%) rotate("+(innerWidth<innerHeight?90:0)+"deg)";let t=Math.min(rd,Math.round(e*devicePixelRatio*.93));tr.setSize(Math.round(t*n/e),t,!1)}window.onresize=eh;eh();var y1=new Ye(266794),b1=new Ye(1595e3);cl.background=new Ye;var Jc=0;function od(){let n=new Date;return[n.getFullYear(),n.getMonth()+1,n.getDate()].join("-")}St.advance(0,od());function th(){Ni.record===$r&&!Ni.error&&Ni.write()}window.addEventListener("pagehide",th);window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});document.addEventListener("visibilitychange",()=>{Kc=performance.now(),document.hidden&&th()});function nh(n){if(!ps&&!qn.frozen&&!Ni.error){let e=St.state.lastSale;St.advance(n,od()),ds=St.state.time,Jc+=n,(Jc>6||e!==St.state.lastSale)&&(th(),Jc=0)}qn.update(),Un.clock.value=ds,Fn.value+=((fi?0:1)-Fn.value)*(1-Math.exp(-n*1.7)),cl.background.lerpColors(y1,b1,Fn.value),Mt.update(n),_1.visible=Math.cos(Mt.view.yaw)>0,jr.update(ds),g1.update(ds),tr.info.reset(),x1(Mt.camera)}Object.assign(window,{advanceTime:n=>nh(n/1e3),render_game_to_text:()=>JSON.stringify({scene:nr("name").textContent,time:ds,night:fi,paused:ps,day:Fn.value,visitors:St.count,people:St.state.people.map(n=>[n.id,n.phase,n.x,n.z]),selected:qn.selected,sample:St.sample,coins:St.save.coins,daily:St.state.daily,storage:Ni.error,view:Mt.view,axes:"x right y up z toward entrance",calls:tr.info.render.calls,triangles:tr.info.render.triangles,tanks:jr.panes.map(n=>n.position.clone().project(Mt.camera).toArray())})});var Kc=performance.now(),$c=0,ll=0;function ad(n){if(!document.hidden){let e=n-Kc;e>0&&e<750&&(ll+=e,$c++,ll>=3e3&&($c*1e3/ll<34&&Kr.height>400&&(rd=Math.max(400,Math.round(Kr.height*.8)),eh()),$c=0,ll=0)),nh(Math.max(0,Math.min(.1,e*.001)))}Kc=n,requestAnimationFrame(ad)}nh(0);jc||requestAnimationFrame(ad);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
