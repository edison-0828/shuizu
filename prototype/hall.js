"use strict";(()=>{var jh=(n,e)=>n?e?10:35:2.5;var Kh=(n=1)=>Math.floor(n/5),Qh=n=>Math.floor(Math.sqrt(Math.max(0,n-6)/4)),eu=n=>Math.max(0,Math.floor((n-2)/2)),tu=n=>Math.round(Math.sqrt(4+4*Math.max(0,n-2))-2),Zc=n=>Math.floor(Math.min(100,n)/20),nu=(n,e)=>1+.006*n+.025*e,Jc=3;function iu(n){return{fee:[80,200,400,600].filter(e=>n>=e).length,popularity:Math.min(18,Math.floor(Math.sqrt(n)*.8))}}var Ir=[0,30,50,75,120,180],Bs=[12,32,65,20,55,105,16,45,90];var Nv=8*3600;var _p=(n,e)=>n.items.filter(t=>t.kind===e).length;function Lr(n){return n.owned??={floors:Array.from(new Set([0,n.base,...Object.values(n.tiles)])),counts:Bs.map((e,t)=>_p(n,t))}}var os=29,wt=(n,e)=>n+e*os,as=n=>n>=3&&n<6;var Dr=["\u672C\u5385\u77F3\u7EB9","\u67DA\u6728","\u767D\u8D1D","\u78A7\u7389","\u661F\u7802","\u82B1\u7816"],ks=["\u68D5\u6988","\u7EE3\u7403","\u8568\u4E1B","\u957F\u6905","\u8F6F\u5EA7","\u82B1\u56ED\u6905","\u94DC\u706F","\u6C34\u6BCD\u706F","\u6676\u706F"];function su(n){let[e,t]=n.save.fleet.active;return n.sample&&e?.spec==="long"&&t?.spec==="cylinder"}function ru(n,e){let[t,i]=n.poses,s=n.room={items:[],base:0,tiles:{}},r=(o,a,l,c=0)=>s.items.push({kind:o,col:a,row:l,turn:c});if(e){Object.assign(t,{col:6,row:8,turn:1}),Object.assign(i,{col:22,row:7,turn:3});for(let o=0;o<10;o++)for(let a=11;a<=17;a++)s.tiles[wt(a,o)]=a===11||a===17||o===0||o===9?5:2;for(let o of[-1,1]){let a=14+4*o;r(3,a,5,o<0?1:3),r(7,a,2),r(6,a,8),r(1,14+o*5,8),r(0,14+o*5,2),r(0,14+o*12,5)}}else{Object.assign(t,{col:5,row:5,turn:0}),Object.assign(i,{col:23,row:5,turn:0});for(let o=0;o<10;o++)for(let a=0;a<29;a++){let l=Math.hypot(a-14,o-5);l>=3.6&&l<5.8&&(s.tiles[wt(a,o)]=l>=5.15?3:2),(a<9||a>19)&&(o===7||o===8)&&(s.tiles[wt(a,o)]=o===7?2:3)}for(let o of[-1,1])r(4,14+o*3,7),r(7,14+o*5,7),r(1,14+o*6,7),r(0,14+o*5,2),r(6,14+o*4,2),r(0,14+o*12,7)}}function Je(n,e,t,i,s,r,o,a,l,c,h,p){return{name:n,alt:e,zones:t,speed:i,lane:s,weight:r,points:o,rate:a,coast:l,lift:c,colors:h.split(" ").map(f=>"#"+f),habit:p}}var $n=[Je("\u9E92\u9E9F\u9C7C","\u9752\u74F7",[1],22,485,7,315,9.8,.66,.54,"143874 17bfb0 ff9c26 ffed92","\u6247\u52A8\u80F8\u9CCD\u8D34\u7901\u524D\u884C\uFF0C\u505C\u4E0B\u6765\u5544\u98DF\u5C0F\u866B\u3002"),Je("\u90A6\u76D6\u5929\u7AFA\u9CB7","\u9ED1\u91D1",[1,2],30,360,10,230,6.3,.51,.39,"172444 a3c4db 222749 fffff5","\u5728\u679D\u72B6\u73CA\u745A\u95F4\u7FA4\u6E38\uFF0C\u5E38\u5F20\u5F00\u957F\u9CCD\u60AC\u505C\u3002"),Je("\u7687\u5E1D\u795E\u4ED9","\u84DD\u7130",[1],39,335,4,360,6.7,.28,.62,"1b237e 236bc5 ffd845 fff7bb","\u5728\u7901\u58C1\u5916\u6CBF\u5DE1\u6E38\uFF0C\u8F6C\u5F2F\u65F6\u4FA7\u8EAB\u9732\u51FA\u91D1\u7EB9\u3002"),Je("\u957F\u543B\u8776\u9C7C","\u674F\u96EA",[0,1],28,436,11,205,7.7,.43,.78,"af5814 ffbd21 182448 fffbc7","\u7EC6\u957F\u7684\u543B\u7528\u6765\u63A2\u53D6\u7901\u7F1D\u91CC\u7684\u98DF\u7269\u3002"),Je("\u6708\u4EAE\u9686\u5934\u9C7C","\u6843\u91D1",[2],61,307,12,250,10.5,.57,.96,"00607d 24dbb2 f8418d c6ff75","\u5728\u6D77\u8349\u95F4\u5FEB\u901F\u7A7F\u68AD\uFF0C\u6362\u5411\u65F6\u6708\u7259\u5C3E\u53D1\u529B\u3002"),Je("\u9EC4\u7BB1\u9C80","\u8393\u51BB",[0],19,432,12,240,14.2,.38,.56,"bb6617 ffd034 562b43 fff5a4","\u9760\u7EC6\u5C0F\u7684\u9CCD\u5212\u6C34\uFF0C\u8F6C\u5F2F\u65F6\u8EAB\u4F53\u4ECD\u5F88\u7A33\u5B9A\u3002"),Je("\u6781\u5149\u9F99\u9CA4","\u7EEF\u4E91",[2],33,290,2,400,4.6,.34,1.1,"422584 8172ee 63fff1 fff5cb","\u5E7B\u60F3\u751F\u7269\uFF0C\u957F\u5C3E\u968F\u8EAB\u4F53\u8D77\u4F0F\u62D6\u51FA\u4E24\u9053\u6D41\u5149\u3002"),Je("\u84DD\u67AA\u9C7C","\u91D1\u950B",[0],83,186,3,360,8.3,.79,.23,"0b3270 1487cf 48ccfe e7ffff","\u6CBF\u5F00\u9614\u6C34\u9762\u75BE\u9A70\uFF0C\u51FA\u529B\u540E\u6536\u9CCD\u6ED1\u884C\u3002"),Je("\u7FFB\u8F66\u9C7C","\u871C\u6708",[0],18,244,4,350,2.8,.32,.44,"284568 789db5 45647a e1f7ff","\u80CC\u9CCD\u548C\u81C0\u9CCD\u534F\u540C\u5212\u6C34\uFF0C\u5E38\u5728\u4E0A\u5C42\u7F13\u7F13\u6F02\u6E38\u3002"),Je("\u8C79\u7EB9\u9CA8","\u767D\u6C99",[0,2],43,484,4,365,4.3,.25,.42,"514059 c99865 3e3046 ffe8b8","\u6CBF\u6C99\u5730\u5DE1\u6E38\uFF0C\u6210\u5BF9\u80CC\u9CCD\u968F\u8EAF\u5E72\u5E73\u7A33\u6446\u52A8\u3002"),Je("\u7687\u5E26\u9C7C","\u971C\u7EA2",[2],25,412,2,400,3.8,.15,1.32,"465995 b5dceb ff474f fdfbef","\u7EA2\u8272\u9CCD\u51A0\u968F\u6D41\u98D8\u52A8\uFF0C\u80CC\u9CCD\u4F20\u9012\u8FDE\u7EED\u6CE2\u7EB9\u3002"),Je("\u96EA\u82B1\u6D77\u9CDD","\u7FE0\u7389",[1],31,510,7,285,5.6,.67,.69,"161935 484672 ffc426 fffff1","\u8EAB\u4F53\u4ECE\u5934\u81F3\u5C3E\u5448\u6CE2\u6D6A\u5F62\uFF0C\u5728\u77F3\u7F1D\u95F4\u6F5C\u884C\u3002"),Je("\u8760\u9CBC","\u767D\u591C",[0],36,314,3,390,2.6,.44,1.03,"071f4b 255993 64bcdc e4ffff","\u5BBD\u5927\u7684\u80F8\u9CCD\u50CF\u53CC\u7FFC\u4E00\u6837\u8D77\u4F0F\uFF0C\u8FCE\u6D41\u6EE4\u98DF\u3002"),Je("\u661F\u6CB3\u9B5F","\u665A\u971E",[2],27,477,2,395,3.4,.21,.47,"341453 6935a7 e071e6 99ffff","\u5E7B\u60F3\u751F\u7269\uFF0C\u76D8\u7F18\u6CDB\u8D77\u7EC6\u6CE2\uFF0C\u957F\u5C3E\u62D6\u7740\u661F\u6591\u3002"),Je("\u864E\u5C3E\u6D77\u9A6C","\u73CA\u745A",[0,2],12,416,9,255,13.1,.36,.94,"a44628 f5a235 853c37 ffeda1","\u5377\u5C3E\u6500\u9644\u6D77\u8349\uFF0C\u80CC\u9CCD\u6025\u632F\uFF0C\u76F4\u7ACB\u7740\u5347\u964D\u3002"),Je("\u53F6\u6D77\u9F99","\u67AB\u7EA2",[2],14,367,4,355,5.3,.58,1.06,"35613e 8dbd42 edaf40 f8faae","\u53F6\u72B6\u9644\u80A2\u968F\u6C34\u6D41\u6446\u52A8\uFF0C\u85CF\u8EAB\u5728\u85FB\u4E1B\u4E2D\u3002"),Je("\u6591\u7EB9\u4E4C\u8D3C","\u58A8\u84DD",[2],34,395,8,270,6.1,.49,.76,"6f315f bf738b 783e64 ffe4b9","\u88D9\u8FB9\u9CCD\u6380\u8D77\u7EC6\u6D6A\uFF0C\u89E6\u8155\u5728\u8EAB\u4F53\u4E0B\u65B9\u8212\u5C55\u3002"),Je("\u84DD\u73AF\u7AE0\u9C7C","\u91D1\u73AF",[1],17,497,4,355,4.9,.71,.48,"8d351e ff9038 1662ff a7fafa","\u516B\u6761\u8155\u8DB3\u4F9D\u6B21\u8737\u66F2\uFF0C\u53D7\u60CA\u65F6\u84DD\u73AF\u66F4\u52A0\u9192\u76EE\u3002"),Je("\u8424\u706B\u9C7F","\u6D41\u8424",[2],49,255,6,325,7.6,.82,1.19,"2f257a 8653be 36daff d6ffff","\u5916\u5957\u819C\u6536\u7F29\u540E\u55B7\u5C04\u524D\u8FDB\uFF0C\u8155\u5C16\u6CDB\u7740\u51B7\u5149\u3002"),Je("\u9E66\u9E49\u87BA","\u58A8\u7389",[1],13,417,3,375,2.4,.57,.67,"943327 f9d7a5 c25a36 fffae4","\u4F9D\u9760\u58F3\u5185\u6C14\u5BA4\u8C03\u8282\u6D6E\u529B\uFF0C\u89E6\u987B\u8F7B\u8F7B\u63A2\u52A8\u3002"),Je("\u7EFF\u6D77\u9F9F","\u73B3\u91D1",[0,2],26,266,5,335,2.9,.62,1.23,"14464d 56ac68 c6ab46 fbf8b8","\u524D\u9CCD\u5212\u51FA\u5927\u5F27\u7EBF\uFF0C\u63A5\u7740\u8212\u5C55\u8EAB\u4F53\u957F\u8DDD\u79BB\u6ED1\u884C\u3002"),Je("\u661F\u4E91\u6C34\u6BCD","\u6D41\u971E",[2],11,318,3,390,2.25,.46,1.22,"6230ad 9f66ff ff84dc b6ffff","\u5E7B\u60F3\u751F\u7269\uFF0C\u4F1E\u7F18\u9010\u6B21\u95EA\u4EAE\uFF0C\u957F\u89E6\u987B\u62D6\u51FA\u661F\u5149\u3002"),Je("\u6D77\u6708\u6C34\u6BCD","\u6843\u96FE",[0,1],9,316,10,210,3.05,.38,.8,"256aa3 65d8ff e2baff e4ffff","\u900F\u660E\u4F1E\u4F53\u4E00\u6536\u4E00\u653E\uFF0C\u56DB\u679A\u82B1\u74E3\u82E5\u9690\u82E5\u73B0\u3002"),Je("\u86CB\u9EC4\u6C34\u6BCD","\u871C\u67DA",[0],13,264,7,285,3.7,.48,.65,"ae7731 ffc935 9c60cf fff8c1","\u91D1\u8272\u4F1E\u9876\u5FAE\u5FAE\u51F8\u8D77\uFF0C\u77ED\u8155\u50CF\u82B1\u7403\u822C\u6447\u66F3\u3002"),Je("\u767D\u80CC\u6E05\u6D01\u867E","\u8584\u8377",[1],24,504,12,190,11.8,.71,.63,"ae2a33 f64e36 ffad43 ffffe8","\u4E24\u6839\u957F\u89E6\u987B\u63A2\u5411\u524D\u65B9\uFF0C\u8179\u90E8\u5F2F\u66F2\u540E\u5F39\u9000\u3002"),Je("\u96C0\u5C3E\u87B3\u8782\u867E","\u8D64\u8679",[1,2],28,512,6,315,9.6,.83,.55,"064457 12b595 ed4463 ffe064","\u590D\u773C\u72EC\u7ACB\u8F6C\u52A8\uFF0C\u63A0\u8DB3\u7A81\u7136\u5F39\u51FA\u53C8\u6536\u56DE\u3002"),Je("\u9526\u7EE3\u9F99\u867E","\u51B0\u84DD",[1],17,552,5,350,6.5,.48,.32,"293264 337a8b ff6935 fff0a9","\u62AB\u7740\u6591\u9A73\u7532\u58F3\uFF0C\u6CBF\u5CA9\u9762\u7F13\u6B65\u641C\u7D22\u98DF\u7269\u3002"),Je("\u62DB\u6F6E\u87F9","\u4E39\u971E",[0],24,551,12,200,9.1,.81,.22,"8d3424 eb6835 ffb529 fff4c5","\u6A2A\u5411\u5C0F\u8DD1\uFF0C\u505C\u6B65\u65F6\u4F1A\u4E3E\u8D77\u4E00\u53EA\u5DE8\u5927\u7684\u87AF\u3002"),Je("\u84DD\u82B1\u87F9","\u77F3\u69B4",[0,2],32,520,9,245,8.6,.63,.3,"194977 298ccb 35daca ffe492","\u6241\u5E73\u7684\u540E\u8DB3\u5982\u5C0F\u6868\uFF0C\u4EA4\u66FF\u5212\u52A8\u8D34\u5E95\u6A2A\u884C\u3002"),Je("\u5BC4\u5C45\u87F9","\u7D2B\u6676",[1],13,551,10,225,7.4,.6,.18,"873536 ef5846 c68959 fff09c","\u80CC\u7740\u87BA\u58F3\u8D70\u8D70\u505C\u505C\uFF0C\u773C\u67C4\u4F1A\u7F29\u8FDB\u58F3\u53E3\u3002"),Je("\u65E5\u8F6E\u6247\u8D1D","\u73AB\u7470",[0],10,550,11,200,3.6,.82,.27,"ac4140 ff9162 ffc04a fff2cd","\u6247\u5F62\u53CC\u58F3\u5FEB\u901F\u95ED\u5408\uFF0C\u55B7\u6C34\u5411\u524D\u77ED\u8DF3\u3002"),Je("\u7817\u78F2","\u9752\u7130",[1],0,550,4,370,1.56,.1,0,"265087 12b9c2 4831af fff5d0","\u56FA\u5B9A\u5728\u7901\u5E8A\u4E0A\uFF0C\u6CE2\u6D6A\u72B6\u5916\u5957\u819C\u7F13\u7F13\u8212\u5F20\u3002"),Je("\u73CD\u73E0\u8D1D","\u9ED1\u73CD\u73E0",[2],0,550,7,310,1.32,.21,0,"43385f 926aba f4abc5 fff7ec","\u5728\u6D77\u5E95\u5F00\u5408\u8D1D\u58F3\uFF0C\u73E0\u5149\u4ECE\u5185\u58C1\u95F4\u900F\u51FA\u3002"),Je("\u7EA2\u6D77\u661F","\u975B\u661F",[0,1],5,551,12,180,2.2,.29,.1,"a52b3f ee5045 ff9a36 fff0aa","\u4F9D\u9760\u7BA1\u8DB3\u7F13\u6162\u722C\u884C\uFF0C\u4E94\u6761\u8155\u5C16\u8F6E\u6D41\u62AC\u8D77\u3002"),Je("\u84DD\u9F99\u6D77\u86DE\u8753","\u70C8\u9633",[0],12,175,5,345,4.1,.39,.83,"18226d 3586ee 42ccff f2fdff","\u6F02\u6D6E\u5728\u6C34\u9762\u4E0B\u65B9\uFF0C\u6307\u72B6\u7A81\u8D77\u968F\u6CE2\u5C55\u5F00\u3002"),Je("\u6D77\u5154","\u6A31\u96EA",[2],7,550,7,280,2.7,.46,.15,"625581 ede2d0 352c53 ffffff","\u89E6\u89D2\u8F7B\u8F7B\u8BD5\u63A2\uFF0C\u8179\u8DB3\u7528\u8FDE\u7EED\u7684\u5C0F\u6CE2\u7F13\u884C\u3002")],ai=n=>n===29||n>=38&&n!==46,zs=n=>n===43||n===44;var ci=[{name:"\u5C0F\u4E11\u9C7C",alt:"\u96EA\u7ED2",zones:[0,1],speed:36,lane:392,habit:"\u559C\u6B22\u5728\u73CA\u745A\u9644\u8FD1\u7ED3\u4F34\uFF0C\u77ED\u8DDD\u79BB\u6765\u56DE\u7A7F\u68AD\u3002"},{name:"\u84DD\u5012\u540A",alt:"\u6781\u5149",zones:[0,1],speed:49,lane:295,habit:"\u5E38\u5728\u4E2D\u5C42\u5DE1\u6E38\uFF0C\u9047\u5230\u540C\u4F34\u4F1A\u8C03\u6574\u65B9\u5411\u8DDF\u968F\u3002"},{name:"\u9EC4\u91D1\u8776\u9C7C",alt:"\u6708\u767D",zones:[0,1],speed:32,lane:421,habit:"\u5BBD\u80CC\u9CCD\u968F\u6C34\u6D41\u8F7B\u6446\uFF0C\u559C\u6B22\u7F13\u6162\u5DE1\u89C6\u7901\u77F3\u3002"},{name:"\u7D2B\u62DF\u96C0\u9CB7",alt:"\u843D\u65E5",zones:[1,2],speed:56,lane:468,habit:"\u504F\u7231\u4F4E\u5904\u7684\u5CA9\u7F1D\uFF0C\u53D7\u60CA\u65F6\u4F1A\u7A81\u7136\u52A0\u901F\u3002"},{name:"\u98DE\u9C7C",alt:"\u661F\u6CB3",zones:[0],speed:44,lane:162,habit:"\u8D34\u8FD1\u6C34\u9762\u84C4\u529B\uFF0C\u5C55\u5F00\u80F8\u9CCD\u8DC3\u51FA\u6C34\u9762\u6ED1\u7FD4\u3002"},{name:"\u7EA2\u6D77\u91D1\u9C7C",alt:"\u6843\u971C",zones:[0,2],speed:46,lane:340,habit:"\u4E60\u60EF\u5728\u6C34\u6D41\u4E2D\u4E0A\u4E0B\u6446\u52A8\uFF0C\u5E38\u4E0E\u540C\u4F34\u540C\u884C\u3002"},{name:"\u65D7\u9570\u9C7C",alt:"\u91D1\u7F15",zones:[1],speed:31,lane:330,habit:"\u80CC\u9CCD\u62D6\u7740\u957F\u957F\u7684\u98D8\u5E26\uFF0C\u5E38\u5728\u7901\u9876\u7ED3\u4F34\u7ED5\u884C\u3002"},{name:"\u6591\u70B9\u9C80",alt:"\u871C\u7CD6",zones:[0,2],speed:23,lane:454,habit:"\u9760\u5C0F\u9CCD\u5FEB\u901F\u5212\u6C34\uFF0C\u5E38\u5728\u6C99\u5E8A\u4E0A\u65B9\u60AC\u505C\u3002"},{name:"\u72EE\u5B50\u9C7C",alt:"\u51B0\u7130",zones:[1],speed:24,lane:480,habit:"\u80CC\u523A\u5448\u6247\u5F62\u5C55\u5F00\uFF0C\u6CBF\u73CA\u745A\u8FB9\u7F18\u6162\u6162\u6ED1\u884C\u3002"},{name:"\u7EFF\u9E66\u5634\u9C7C",alt:"\u7FE1\u7FE0",zones:[1,2],speed:40,lane:406,habit:"\u504F\u7231\u7901\u77F3\u4E0B\u5C42\uFF0C\u6E38\u52A8\u65F6\u4F1A\u4E0D\u65F6\u4F4E\u5934\u63A2\u770B\u3002"},{name:"\u94F6\u68AD\u9C7C",alt:"\u5E7D\u84DD",zones:[2],speed:73,lane:230,habit:"\u4F53\u5F62\u7EC6\u957F\uFF0C\u5E38\u5728\u8349\u4E1B\u4E0A\u65B9\u6CBF\u76F4\u7EBF\u5FEB\u901F\u63A0\u8FC7\u3002"},{name:"\u706B\u7130\u4ED9\u9C7C",alt:"\u7409\u7483",zones:[2],speed:43,lane:352,habit:"\u559C\u6B22\u5728\u6C34\u8349\u95F4\u7A7F\u884C\uFF0C\u6E38\u52A8\u65F6\u9891\u7E41\u53D8\u6362\u9AD8\u5EA6\u3002"},...$n],zt=ci.length,Dt=n=>n%zt,yp=["\u539F\u751F\u8272","\u5F02\u8272","\u95EA\u8000\u8272","\u5E7B\u5F69\u8272"],ou=["#89efce","#b9adff","#ffda72","#ff9ddd"],Ur=n=>Math.floor(n/zt),Ao=n=>yp[Ur(n)],Mn=[...ci.map(n=>n.name),...ci.map(n=>n.alt+"\xB7"+n.name),...ci.map(n=>"\u95EA\u8000\xB7"+n.name),...ci.map(n=>"\u5E7B\u5F69\xB7"+n.name)];var au=[3,5,10,15,20,25,30];function jn(n=1){let e=0;for(;e<au.length&&n>=au[e];)e++;return e}var cu=Qh;var{sin:Vs,cos:$c,max:lu}=Math,hu=$n.map((n,e)=>({rate:n.rate,flex:e===10||e===11?1.65:e===5||e===8?.32:.83,sweep:.7+n.lift*.38,finRate:n.rate*(e<12?1.28:1.72),fan:1,turn:5+n.speed*.084,coast:n.coast,cycle:1.1+n.rate*.2,lift:n.lift}));function uu(n,e,t,i,s){let r=n.clock,o=n.beat,a=$n[e-12],l=s?563:325,c=lu(0,$c(o))**3;if(ai(e)){let h=l-n.bed*11;if(zs(e))return{dx:0,dy:(h-n.y)*5};let p=.07+.93*(.5+.5*Vs(r*a.rate*.34))**2,f=e===42?lu(0,Vs(o))**3*19:e===40?c*8:e===29?c*14:0;t=n.feeding?Math.max(-44,Math.min(44,t)):n.dir*a.speed*(e===42?c*4:e===45||e===47?p+.42:p*1.6),i=(h-f-n.y)*6}else n.feeding||(s||(i+=(147+(a.lane-150)*.38-n.y)*.41),e>=33&&e<=35?(t=t*.55+7*Vs(.65*r),i=i*.36+10-54*c+(s?a.lane-n.y:223-n.y)*.48):e===36||e===37?(t*=.48+2.2*c,i+=Vs(o*.5)*19):e===26||e===27?(t*=.74,i+=18*$c(1.9*r)):e===24||e===32?(t*=.76+.62*c,i+=17*Vs(o-.45)):e===30||e===28?(t*=.55+2*c,i-=22*c):e===22||e===23?i+=17*Vs(o):e===15||e===12?i+=22*$c(r*2.3):e===46&&(i+=(s?182-n.y:164-n.y)*1.4,t*=.66));return{dx:t,dy:i}}var{sin:fu,cos:e_,abs:Nr,exp:bp,hypot:Mp}=Math;function Sn(n,e,t,i,s,r,o,a,l){return{rate:n,flex:e,sweep:t,finRate:i,fan:s,turn:r,coast:o,cycle:a,lift:l}}var Sp=[Sn(8.7,.96,1,9.1,1,10,.43,3.4,1),Sn(6.9,.73,1.22,5.8,.76,8,.39,2.1,.69),Sn(5.4,.57,.74,8.7,1.35,7.6,.22,2.3,.87),Sn(11,1.14,1.03,10,.86,12,.68,3.9,.8),Sn(9.6,.79,1.23,4.5,.55,10,.53,2,.43),Sn(9.1,1.12,1.15,8.1,1,11,.47,3,1.13),Sn(5.1,.65,.81,6.2,1.1,6.6,.27,1.55,.81),Sn(5,.34,.56,17.3,1.4,9,.29,2.6,.76),Sn(3.8,.71,.73,3.3,1.24,5.8,.48,1.27,.54),Sn(5.7,.64,.79,7.5,1.65,7.4,.41,2.2,.84),Sn(8.2,.45,1.35,4.1,.48,10,.81,1.64,.27),Sn(8.5,.78,.94,10.6,1.13,10.4,.39,3.6,1.04),...hu],Fr=n=>Sp[Dt(n)];function Co(n){let e=Fr(n.k),t=.5+.5*fu(n.clock*e.cycle);return 1-e.coast*(1-t*t)}function du(n,e){let t=Fr(n.k),i=Mp(n.vx,n.vy),s=(h,p,f)=>h+(p-h)*(1-bp(-e*f)),r=t.turn*(n.feeding?1.32:1)/Math.sqrt(n.size),o=n.trapped?n.dir:Math.tanh(n.vx/(n.feeding?15:Dt(n.k)>=12?1.95:10));n.face=s(n.face,o,r),n.trunk=s(n.trunk,n.face,r*1.42),n.tailFace=s(n.tailFace,n.trunk,r*1.13),n.tipFace=s(n.tipFace,n.tailFace,r*1.28),n.turn=n.face-n.tailFace;let a=n.dir*n.vx<0&&!n.trapped&&!n.air;n.coil=s(n.coil,a?1:Math.min(1,Nr(n.turn)),r*(a?1.2:.76)),n.wing=s(n.wing,n.air?1:0,15),n.effort=s(n.effort,Math.min(1,i/100+Nr(n.turn)*.65+n.fear),9);let l=(1-Co(n))*(1-Math.max(n.effort**2,n.pulse));n.beat+=e*(t.rate*(.69+n.effort*.97)*(1-.73*l)+n.pulse*19)*(1-.84*n.wing)/n.size,n.finBeat+=e*(t.finRate*(1.12-.25*n.effort+.36*Nr(n.turn))+n.pulse*13)*(1-.86*n.wing)/Math.sqrt(n.size);let c=Math.atan2(n.vy,Nr(n.vx)+(n.air?1:23))*n.face;n.pitch=s(n.pitch,c,n.air?25:9),n.tailPitch=s(n.tailPitch,n.pitch,n.air?15:7)}function pu(n){let e=Fr(n.k),t=n.beat,s=(.48+n.effort*.97+n.pulse*2.1)*(1-(1-Co(n))*(1-n.effort**2))*(1-.88*n.wing),r=Math.min(1,.73*n.coil+.67*Nr(n.turn)),o=Math.tanh((n.pitch-n.tailPitch)*3)*n.trunk,a=(6.3*r+2.35*o)*(.39+.61*e.flex);function l(c){let h=Math.max(0,(6-c)/19);return h*h*(a+1.86*e.flex*s*fu(t-2.25*h))}return{offset:l,push:s,bend:r,g:e}}var Ri=(n,e,t)=>Math.min(t,Math.max(e,n)),{sin:Or,cos:Br,abs:mu,random:Ro,hypot:wp}=Math,cs=class{constructor(e,t,i,s){this.k=e;this.x=t;this.y=i;this.dir=s;this.trunk=this.tipFace=this.tailFace=this.face=s,this.vx=zs(Dt(e))?0:s*32}k;x;y;dir;density=1;bed=Math.random();feeding;chomp=0;vx=0;vy=0;face=1;beat=Ro()*6;clock=Ro()*8;fear=0;air=!1;next=2.2;launch=!1;recovery=0;pitch=0;tailFace=1;wing=0;effort=0;caughtTime=0;pulse=0;turn=0;coil=0;trunk=1;tipFace=1;tailPitch=0;finBeat=this.beat*1.3;pose(e){du(this,e)}capture(){this.trapped=!0,this.launch=!1,this.caughtTime=0,this.dir=this.face>=0?1:-1}trapped=!1;size=.84+Ro()*.3;update(e,t,i,s){if(this.clock+=e,this.fear=Math.max(0,this.fear-e*1.4),this.trapped){this.caughtTime+=e;let d=this.caughtTime;this.pulse=Math.min(1,d*18)*Math.exp(-d*1.35)*(.35+.65*Math.pow(Br(d*10/this.size),2)),this.vx*=Math.exp(-e*7),this.vy*=Math.exp(-e*7),this.pose(e);return}if(this.recovery=Math.max(0,this.recovery-e),this.air){this.vy+=386*e,this.y+=this.vy*e,this.x+=this.vx*e,this.y>=106&&(this.air=!1,this.recovery=.72,s(this.x,106)),this.pose(e);return}let r=Dt(this.k),o=ci[r],a=r===4&&i,l=i?106:135,c=i?594:330;a&&(this.next-=e),this.x<58+Math.max(0,-this.vx)*.16&&(this.dir=1),this.x>347-Math.max(0,this.vx)*.16&&(this.dir=-1),a&&this.next<0&&!this.fear&&mu(this.vx)>20&&this.dir*this.vx>0&&(this.dir===1?this.x>101&&this.x<199:this.x<304&&this.x>206)&&(this.launch=!0);let h=this.clock,p=Fr(this.k),f=!i&&t.length>5;this.density+=(Math.max(.67,1-.052*Math.max(0,t.length-5))-this.density)*(1-Math.exp(-4*e))*(i?0:1);let u=Co(this)-1+p.coast*.625,m=this.dir*(o.speed*(1+u*.86)+5*Br(h*.78)),_=p.lift*(25*Or(h*p.cycle*.64)+16*Br(h*.8));for(let d of t){if(d===this||d.trapped||d.air)continue;let x=this.x-d.x,y=this.y-d.y,v=wp(x,y*(f?1.55:1))||1;f&&v<75?(m+=x/v*(75-v)*1.85,_+=y/v*(75-v)*3.1):v<51?(m+=x/v*(51-v)*2,_+=y/v*(51-v)*2):!f&&v<130&&Dt(d.k)===r&&(_+=d.vy*.2-y*.25,m-=x*.18)}i&&(_+=(o.lane-this.y)*.58),r===7&&(m*=.65+.32*Or(h*2),_*=.7),r===10&&(_*=.56),r===11&&(_+=25*Or(h*2.9)),r===9&&(_+=20*Or(h*1.6)),a&&(_=(163-this.y)*1.8+_*.35),this.launch?(m=125*this.dir,_=-183):(this.y<l+44&&(_+=(l+44-this.y)*3),this.y>c-38&&(_-=(this.y-c+38)*3)),this.feeding&&(m=this.feeding.x,_=this.feeding.y,mu(m)>8&&(this.dir=Math.sign(m))),r>=12&&({dx:m,dy:_}=uu(this,r,m,_,i));let g=1-Math.exp(-e*(this.feeding||this.launch?7:this.recovery>.5?6:this.fear?3:4));this.vx+=(m-this.vx)*g,this.vy+=(_-this.vy)*g,this.x=Ri(this.x+this.vx*e,26,379),this.y=Ri(this.y+this.vy*e,l,c),this.launch&&this.y<=106&&(this.launch=!1,this.air=!0,this.next=6+Ro()*4,s(this.x,106)),this.pose(e)}flee(e,t){this.launch=!1;let i=Math.atan2(this.y-t,this.x-e);this.dir=Br(i)>0?1:-1,this.vx=Br(i)*182,this.vy=Or(i)*150,this.fear=1}};var Po=["\u7EA2\u73CA\u745A","\u6C34\u8349","\u7901\u77F3","\u7D2B\u73CA\u745A","\u6D77\u85FB","\u5375\u77F3"];var Rt={standard:{name:"\u6807\u51C6\u73BB\u7483\u7F38",cols:3,rows:2,capacity:[3,5,8,12,16],price:90,factor:1},long:{name:"\u957F\u6761\u751F\u6001\u7F38",cols:7,rows:3,capacity:[6,10,15,22,30],price:430,factor:1.65},cylinder:{name:"\u5706\u67F1\u6C34\u6BCD\u7F38",cols:5,rows:5,capacity:[5,8,11,15,20],price:360,factor:1.4},panorama:{name:"\u5DE8\u578B\u5168\u666F\u7F38",cols:11,rows:4,capacity:[12,19,30,44,60],price:1680,factor:2.9}},kr=Object.keys(Rt),zr=["\u6728\u8D28\u5C0F\u9C7C\u7F38","\u7CBE\u81F4\u73BB\u7483\u7F38","\u9AD8\u7EA7\u751F\u6001\u7F38","\u8C6A\u534E\u5C55\u793A\u7F38","\u68A6\u5E7B\u6C34\u6676\u7F38"],ls=["\u661F\u4E91\u7D2B","\u51B0\u5DDD\u84DD","\u7425\u73C0\u91D1"];function wn(n,e=1){return Math.max(Rt[n.spec].capacity[n.level-1],n.level+2+jn(e))}function Io(n){return Math.round([60,320,840,1820][n.level-1]*Rt[n.spec].factor)}function gu(n,e=!1){let t=!n.fleet;t&&(n.fleet={version:1,revision:0,stock:[],active:n.tanks.map((r,o)=>({id:n.tankIds[o],spec:e?o?"cylinder":"long":"standard",level:r.level,light:0})),upgradeXP:n.tanks.reduce((r,o)=>r+(o.level-1)*12,0)});let i=n.fleet;if(i.version!==1||!Number.isSafeInteger(i.revision)||i.revision<0||!Number.isSafeInteger(i.upgradeXP)||i.upgradeXP<0||!Array.isArray(i.active)||!Array.isArray(i.stock)||i.active.length!==n.tanks.length)throw Error("\u5C55\u7F38\u8D44\u4EA7\u7248\u672C\u6216\u6570\u91CF\u5F02\u5E38");let s=new Set;for(let[r,o]of[...i.active,...i.stock].entries()){if(!o||typeof o.id!="string"||!/^T\d+$/.test(o.id)||s.has(o.id)||!kr.includes(o.spec)||!Number.isInteger(o.turn??0)||(o.turn??0)<0||(o.turn??0)>3||!Number.isInteger(o.level)||o.level<1||o.level>(t?3:5)||!Number.isInteger(o.light)||!ls[o.light])throw Error("\u5C55\u7F38\u7F16\u53F7\u3001\u89C4\u683C\u6216\u7B49\u7EA7\u5F02\u5E38");if(r<n.tanks.length&&(o.id!==n.tankIds[r]||o.level!==n.tanks[r].level))throw Error("\u5C55\u7F38\u8D44\u4EA7\u4E0E\u5C55\u4F4D\u4E0D\u5339\u914D");s.add(o.id)}}var xu=[[0,1],[1,0],[0,-1],[-1,0]];function Pi(n=0){if(!Number.isInteger(n)||!xu[n])throw Error("\u671D\u5411\u65E0\u6548");return xu[n]}function hs(n){let[e,t]=Pi(n.turn);return(as(n.kind)?[-1,0,1]:[0]).map(i=>({col:n.col+i*t,row:n.row-i*e}))}function Lo(n,e){let t=new Set;for(let i of n){if(!Number.isInteger(i.kind)||i.kind<0||i.kind>8)throw Error("\u5BB6\u5177\u7C7B\u578B\u65E0\u6548");for(let{col:s,row:r}of hs(i)){if(!Number.isInteger(s)||!Number.isInteger(r)||s<0||s>28||r<0||r>e)throw Error("\u5BB6\u5177\u8D8A\u754C\uFF0C\u8BF7\u5411\u5185\u79FB\u52A8");let o=wt(s,r);if(t.has(o))throw Error("\u5BB6\u5177\u91CD\u53E0\uFF0C\u8BF7\u6362\u4E2A\u4F4D\u7F6E");t.add(o)}}return t}function vu(n,e){let[t,i]=Pi(n.turn),s=n.col+t,r=n.row+i;if(s<0||s>28||r<0||r>e)throw Error("\u5EA7\u4F4D\u524D\u65B9\u9700\u7559\u51FA\u901A\u9053");return{cell:wt(s,r),angle:(n.turn??0)*Math.PI/2}}var Vt=n=>(n-14)*.73,Tt=n=>-1.92+n*.74;function Ut(n){let{cols:e,rows:t}=Rt[n.spec];return(n.turn??0)%2?{cols:t,rows:e}:{cols:e,rows:t}}var li=n=>(n.turn??0)*Math.PI/2;function Ii(n,e,t){let{cols:i,rows:s}=Rt[e.spec],r=e.spec==="cylinder";return{index:t,x:Vt(n.col+(Ut(e).cols%2?0:.5)),z:Tt(n.row-(Ut(e).rows-1)/2),w:i*.73-.25,d:r?i*.73-.25:s*.74-.25,h:1.43+.26*e.level+.24*(s-2)+(r?.5:0),focus:r?5:2,asset:e}}function Hs(n,e){let{cols:t,rows:i}=Ut(e),s=Math.floor((t-1)/2);return{left:n.col-s,right:n.col-s+t-1,top:n.row-i+1,bottom:n.row}}function Gs(n,e){let{left:t,right:i,top:s,bottom:r}=Hs(n,e),[o,a]=Pi(e.turn),l=(Rt[e.spec].cols-1)/2,c=l>=3?2:1,h=[];for(let p=-Math.floor(l/c)*c;p<=l;p+=c){let f=o?o>0?i+1:t-1:n.col+p*a,u=a?a>0?r+1:s-1:(s+r)/2-p*o;h.push({col:f,row:u,angle:Math.PI+li(e)+p*.142})}return h}function Do(n,e,t,i,s,r){let{left:o,right:a,top:l,bottom:c}=Hs(n,e);if(!Number.isInteger(n.row)||!Number.isInteger(n.col)||o<0||a>28||n.col<1||n.col>27||l<1||c>t-2||c<3)throw Error(e.id+" \u8D8A\u754C\uFF0C\u8BF7\u7ED9\u4E3B\u7F38\u548C\u51FA\u5165\u53E3\u7559\u51FA\u901A\u9053");for(let h=l;h<=c;h++)for(let p=o;p<=a;p++){let f=h*29+p,u=i*2e3+f;if(s.has(u))throw Error(e.id+" \u4E0E\u5176\u4ED6\u5C55\u7F38\u91CD\u53E0");if(r.has(f))throw Error(e.id+" \u4E0E\u5BB6\u5177\u91CD\u53E0");s.add(u)}}var Li=n=>({x:Vt(n%29),z:Tt(Math.floor(n/29))});function pn(n,e){let t=n.wing??0,i=10+(e?0:5*jn(n.rank)),s=Tt(i),r=s-5.48+.95,o=n.rooms?.[t]?.items??[],a=Lo(o,i),l=n.tanks.flatMap((d,x)=>(d.wing??0)===t?[Ii(d,n.fleet.active[x],x)]:[]),c=[12,14,16].map(d=>({cell:wt(d,0),index:-1,angle:Math.PI})),h=[],p=new Set,f=new Set;for(let d of l){let x=n.tanks[d.index];Do(x,d.asset,i,0,p,a);for(let{col:y,row:v,angle:M}of Gs(x,d.asset)){if(y<0||y>28||v<0||v>i)throw Error("\u89C2\u8D4F\u70B9\u8D8A\u754C\uFF0C\u8BF7\u9884\u7559\u901A\u9053");let w=wt(y,v);if(f.has(w))throw Error("\u89C2\u8D4F\u70B9\u91CD\u53E0\uFF0C\u8BF7\u9519\u5F00\u5C55\u7F38");f.add(w),n.exhibits[d.index].residents.length&&c.push({cell:w,index:d.index,angle:M})}}for(let d of p)a.add(d);for(let d of[-1,1]){let x=14+d*9;h.push({cell:wt(x,i),index:-2,angle:Math.PI,seat:{x:Vt(x),z:s+1.08}})}for(let d of o)as(d.kind)&&h.push({...vu(d,i),index:-2,seat:{x:Vt(d.col),z:Tt(d.row)}});let u=wt(12,i),m=wt(18,i);if(a.has(u)||a.has(m))throw Error("\u8BF7\u52FF\u5835\u4F4F\u5165\u53E3\u6216\u51FA\u53E3\u901A\u9053");function _(d,x,y){if(a.has(d)||a.has(x))return null;let v=new Int32Array(29*(i+1)).fill(-1),M=[d];v[d]=d;for(let w of M){if(w===x){let E=[];for(let T=x;T!==d;T=v[T])E.push(T);return E.reverse()}for(let E of[w-29,w+29,w-1,w+1])v[E]!==-1||E!==x&&y?.has(E)||a.has(E)||Math.abs(w%29-E%29)>1||(v[E]=w,M.push(E))}return null}if([m,...f,...c.map(d=>d.cell),...h.map(d=>d.cell)].filter(d=>!_(u,d)).length)throw Error("\u5C55\u5385 "+(t+1)+" \u901A\u9053\u88AB\u963B\u65AD\uFF0C\u8BF7\u907F\u5F00\u89C2\u8D4F\u70B9\u4E0E\u5EA7\u4F4D");return{tanks:l,seats:h,stops:c,items:o,front:s,extra:r,entrance:u,exit:m,route:_,blocked:a,last:i}}var Uo=[{at:1,name:"\u6D77\u98CE\u5927\u5385",title:"\u6D77\u8FB9\u5C0F\u9C7C\u9986",tank:"\u6D77\u84DD\u7F38",light:"#63edff",dark:"#11658e"},{at:5,name:"\u73CA\u745A\u82B1\u56ED",title:"\u4EBA\u6C14\u6C34\u65CF\u9986",tank:"\u7EEF\u73CA\u745A\u7F38",light:"#ffad92",dark:"#a54360"},{at:10,name:"\u7FE1\u7FE0\u85FB\u6797",title:"\u6D77\u6D0B\u63A2\u7D22\u9986",tank:"\u7FE1\u7FE0\u7F38",light:"#80ffd2",dark:"#127765"},{at:15,name:"\u6708\u5149\u6C34\u6BCD\u5385",title:"\u73CD\u7A00\u9C7C\u7C7B\u9986",tank:"\u6708\u6676\u7F38",light:"#dabaff",dark:"#6141aa"},{at:20,name:"\u6DF1\u6D77\u9057\u8FF9",title:"\u6D77\u6D0B\u535A\u7269\u9986",tank:"\u6C89\u91D1\u7F38",light:"#ffd26b",dark:"#98612e"},{at:30,name:"\u6781\u5149\u9CB8\u6E7E",title:"\u68A6\u5E7B\u6D77\u6D0B\u4E16\u754C",tank:"\u6781\u5149\u7F38",light:"#99ffff",dark:"#3856c4"}];var Dn=n=>Uo.filter(e=>e.at<=n).length,_u=Kh;function jc(n,e=1){let t=n?.items??[],i=10+5*jn(e),s=(x,y)=>n?.tiles[wt(x,y)]??n?.base??0,r=0,o=new Set,a=[];for(let x=0;x<i;x++)for(let y=0;y<os;y++){let v=s(y,x);v&&(r++,o.add(v),y%5===2&&x%4===2&&a.push({col:y,row:x,weight:1}))}if(r&&!a.length){let x=Number(Object.keys(n.tiles).find(y=>n.tiles[+y]>0));Number.isFinite(x)&&a.push({col:x%os,row:Math.floor(x/os),weight:1})}let l=r?Math.min(16,Math.ceil(12*r/(os*i))+Math.min(4,(o.size-1)*2)):0,c=x=>{let y=t.filter(v=>Math.floor(v.kind/3)===x);return Math.min(18,new Set(y.map(v=>v.kind)).size*4+Math.min(6,y.length*2))},h=c(0),p=c(1),f=c(2),u=t.filter(x=>x.kind>=6),m=t.filter(x=>x.kind<3),_=0;for(let x of t){if(as(x.kind))continue;let y=(x.kind<3?u:m).some(v=>(x.col-v.col)**2+(x.row-v.row)**2<=16);y&&x.kind<3&&_++,a.push({col:x.col,row:x.row,weight:3+(y?5:0)+(s(x.col,x.row)?1:0)})}let g=Math.min(30,Math.min(_,u.length)*8+(p&&f&&h?6:0));return{score:l+h+p+f+g,flooring:l,greenery:h,comfort:p,lighting:f,harmony:g,spots:a}}function Kc(n){let e=Array.from({length:Dn(n.rank??1)},(i,s)=>jc(n.rooms?.[s],n.rank)),t=e.reduce((i,s)=>i+s.score,0);return{rooms:e,points:t,...iu(t)}}function Tp({save:n}){let e=structuredClone(n.rooms?.[n.wing]??{base:0,tiles:{},items:[]});delete e.owned;let t=n.tanks.flatMap((i,s)=>{if((i.wing??0)!==n.wing)return[];let r=n.fleet.active[s];return[{i:s,id:r.id,col:i.col,row:i.row,turn:r.turn??0,decor:structuredClone(n.exhibits[s].decor)}]});return{room:e,poses:t}}function yu(n,e){let t=e.save.fleet.active[n.i],i=Ut({...t,turn:n.turn});n.turn=(n.turn+1)%4;let s=Ut({...t,turn:n.turn}),r=pn(e.save,e.sample).last;n.row=Math.max(Math.max(3,s.rows),Math.min(r-2,n.row-Math.floor((i.rows-1)/2)+Math.floor((s.rows-1)/2)));let o=Math.floor((s.cols-1)/2);n.col=Math.min(29-s.cols+o,Math.max(1,o,n.col))}function Vr(n,e){let t=n.save,i=t.wing,s=e.room,r=structuredClone(t.rooms?.[i]??{base:0,tiles:{},items:[]}),o=Lr(r),a=[],l=0;for(let c of new Set([s.base,...Object.values(s.tiles)])){if(!Number.isInteger(c)||!Dr[c])throw Error("\u5730\u677F\u6B3E\u5F0F\u65E0\u6548");o.floors.includes(c)||(o.floors.push(c),a.push(Dr[c]+"\u5730\u677F"),l+=Ir[c])}return ks.forEach((c,h)=>{let p=s.items.filter(u=>u.kind===h).length,f=Math.max(r.items.filter(u=>u.kind===h).length,o.counts[h]??0);p>f&&(l+=(p-f)*Bs[h],a.push(c+" \xD7"+(p-f))),o.counts[h]=Math.max(p,f)}),{cost:l,owned:o,list:a,score:jc(s,t.rank).score}}function No(n,e){let t=n.save,i=t.wing,{room:s,poses:r}=e,o=t.tanks.slice(),a=t.fleet.active.slice(),l=t.exhibits.slice(),c=new Set;for(let f of r){if(!Number.isInteger(f.i)||!a[f.i]||a[f.i].id!==f.id||c.has(f.i)||(o[f.i].wing??0)!==i)throw Error("\u65B9\u6848\u4E0E\u5F53\u524D\u5C55\u7F38\u4E0D\u540C\uFF0C\u8BF7\u91CD\u65B0\u8BBE\u8BA1");if(c.add(f.i),Pi(f.turn),!Array.isArray(f.decor)||f.decor.length>500||f.decor.some(u=>!Number.isInteger(u.kind)||u.kind<0||u.kind>5||!(u.size>0&&u.size<=3&&u.x>=0&&u.x<=1&&u.y>=0&&u.y<=1)||![u.size,u.x,u.y].every(Number.isFinite)))throw Error("\u7F38\u5185\u9020\u666F\u65E0\u6548");o[f.i]={...o[f.i],col:f.col,row:f.row},a[f.i]={...a[f.i],turn:f.turn},l[f.i]={...l[f.i],decor:f.decor}}if(c.size!==o.filter(f=>(f.wing??0)===i).length)throw Error("\u65B9\u6848\u7F3A\u5C11\u5C55\u7F38");let h={...t,tanks:o,exhibits:l,fleet:{...t.fleet,active:a},rooms:{...t.rooms,[i]:s}},p=pn(h,n.sample);for(let f of Object.keys(s.tiles))if(!Number.isInteger(+f)||+f<0||+f>=29*(p.last+1))throw Error("\u5730\u677F\u8D8A\u754C");return{save:h,floor:p}}function Ep(n,e){let t=new Set;for(let i of n.people){if(i.cell<0||i.phase==="out")continue;let s=i.target,r=(s?.seat?e.seats:e.stops).filter(l=>l.index===s?.index&&!t.has(l.cell)),o=r.find(l=>l.cell===s?.cell)??r[0]??null;o&&t.add(o.cell),i.target=o;let a=!e.route(e.entrance,i.cell);!a&&s?.cell===o?.cell&&s?.seat?.x===o?.seat?.x&&s?.seat?.z===o?.seat?.z&&!i.path.some(l=>e.blocked.has(l))||(a&&(i.cell=e.entrance),Object.assign(i,Li(i.cell)),i.path=e.route(i.cell,o?.cell??e.exit),i.age=0,i.phase=o?"walk":"leave")}}var Fo=class{constructor(e){this.base=e;this.start=Tp(e),this.current=this.start,this.last=pn(e.save,e.sample).last,this.revision=e.save.fleet.revision}base;start;revision;last;history=[];future=[];current;get changed(){return JSON.stringify(this.start)!==JSON.stringify(this.current)}get affected(){return this.current.poses.filter((e,t)=>JSON.stringify(e)!==JSON.stringify(this.start.poses[t])).map(e=>e.id)}apply(e){JSON.stringify(e)!==JSON.stringify(this.current)&&(No(this.base,e),Vr(this.base,e),this.history.push(this.current),this.history.length>60&&this.history.shift(),this.current=e,this.future=[])}edit(e){let t=structuredClone(this.current);e(t),this.apply(t)}undo(){this.history.length&&(this.future.push(this.current),this.current=this.history.pop())}redo(){this.future.length&&(this.history.push(this.current),this.current=this.future.pop())}get slots(){return this.base.save.plans?.[this.base.save.wing]??[]}saveSlot(e,t){this.guard(e);let i=structuredClone(this.base),s=i.save,r=(s.plans??={})[i.save.wing]??=[];r[t]=structuredClone(this.current),this.write(e,i)}load(e){let t=this.slots[e];if(!t)throw Error("\u6682\u65E0\u65B9\u6848");this.apply(structuredClone(t))}guard(e){if(e.readOnly)throw Error("\u8BF7\u5148\u6062\u590D 3D \u8FDB\u5EA6");if(e.record!==this.base||this.base.save.fleet.revision!==this.revision)throw Error("\u5E03\u5C40\u5DF2\u6539\u53D8\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165")}write(e,t){if(!e.write(t))throw Error(e.error||"\u4FDD\u5B58\u5931\u8D25");Object.assign(this.base.save,t.save),Object.assign(this.base.shift,t.shift),e.record=this.base}commit(e){this.guard(e);let t=structuredClone(this.current),{cost:i,owned:s}=Vr(this.base,t);if(i>this.base.save.coins)throw Error("\u8FD8\u5DEE "+(i-this.base.save.coins)+" \u91D1");let{save:r,floor:o}=No(this.base,t);t.room.owned=s,r.coins-=i,r.fleet.revision++;let a={...this.base,save:r,shift:structuredClone(this.base.shift)};Ep(a.shift,o),this.write(e,a)}};function Qc(n,e){return{col:Math.min(n.col,e.col),row:Math.min(n.row,e.row),w:Math.abs(n.col-e.col)+1,h:Math.abs(n.row-e.row)+1}}function bu(n,e,t){let{col:i,row:s,w:r,h:o}=Qc(e,t),a=n.items.filter(c=>hs(c).every(h=>h.col>=i&&h.row>=s&&h.col<i+r&&h.row<s+o)).map(c=>({...c,col:c.col-i,row:c.row-s})),l=Array.from({length:r*o},(c,h)=>n.tiles[wt(i+h%r,s+Math.floor(h/r))]??n.base);return(c,h,p)=>{if(h.col<0||h.row<0||h.col+r>29||h.row+o>p+1)throw Error("\u590D\u5236\u533A\u57DF\u8D8A\u754C");l.forEach((f,u)=>c.tiles[wt(h.col+u%r,h.row+Math.floor(u/r))]=f),c.items.push(...a.map(f=>({...f,col:f.col+h.col,row:f.row+h.row})))}}var Wu=0,Rl=1,Xu=2;var Pl=1,qu=2,Qn=3,Bn=0,Yt=1,Lt=2,yi=0,Vi=1,ei=2,Il=3,Ll=4,Yu=5,Hi=100,Zu=101,Ju=102,$u=103,ju=104,Ku=200,Qu=201,ef=202,tf=203,sa=204,ra=205,nf=206,sf=207,rf=208,of=209,af=210,cf=211,lf=212,hf=213,uf=214,Aa=0,Ca=1,Ra=2,gs=3,Pa=4,Ia=5,La=6,Da=7,Dl=0,ff=1,df=2,bi=0,pf=1,mf=2,gf=3,xf=4,vf=5,_f=6,yf=7;var Ul=300,Ms=301,Ss=302,Ua=303,Na=304,lo=306,sr=1e3,zi=1001,oa=1002,$t=1003,bf=1004;var ho=1005;var Xt=1006,Fa=1007;var Zi=1008;var ti=1009,Nl=1010,Fl=1011,dr=1012,Oa=1013,Ji=1014,ni=1015,pr=1016,Ba=1017,ka=1018,mr=1020,Ol=35902,Bl=35899,kl=1021,zl=1022,Cn=1023,rr=1026,gr=1027,Vl=1028,za=1029,Hl=1030,Va=1031;var Ha=1033,uo=33776,fo=33777,po=33778,mo=33779,Ga=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Za=37492,Ja=37496,$a=37808,ja=37809,Ka=37810,Qa=37811,ec=37812,tc=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,cc=37820,lc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,mc=36285,gc=36286;var Zr=2300,aa=2301,ia=2302,bl=2400,Ml=2401,Sl=2402;var Mf=3200,Sf=3201;var wf=0,Tf=1,Mi="",Wt="srgb",xs="srgb-linear",Jr="linear",at="srgb";var ms=7680;var wl=519,Ef=512,Af=513,Cf=514,Gl=515,Rf=516,Pf=517,If=518,Lf=519,Tl=35044;var Wl="300 es",On=2e3,$r=2001;var gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mu=1234567,qr=Math.PI/180,or=180/Math.PI;function xr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Xl(n,e){return(n%e+e)%e}function Ap(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Cp(n,e,t){return n!==e?(t-n)/(e-n):0}function Yr(n,e,t){return(1-t)*n+t*e}function Rp(n,e,t,i){return Yr(n,e,1-Math.exp(-t*i))}function Pp(n,e=1){return e-Math.abs(Xl(n,e*2)-e)}function Ip(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Lp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Dp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Up(n,e){return n+Math.random()*(e-n)}function Np(n){return n*(.5-Math.random())}function Fp(n){n!==void 0&&(Mu=n);let e=Mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Op(n){return n*qr}function Bp(n){return n*or}function kp(n){return(n&n-1)===0&&n!==0}function zp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hp(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),p=r((e-i)/2),f=o((e-i)/2),u=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*p,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*p,a*c);break;case"ZXZ":n.set(l*p,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ql={DEG2RAD:qr,RAD2DEG:or,generateUUID:xr,clamp:$e,euclideanModulo:Xl,mapLinear:Ap,inverseLerp:Cp,lerp:Yr,damp:Rp,pingpong:Pp,smoothstep:Ip,smootherstep:Lp,randInt:Dp,randFloat:Up,randFloatSpread:Np,seededRandom:Fp,degToRad:Op,radToDeg:Bp,isPowerOfTwo:kp,ceilPowerOfTwo:zp,floorPowerOfTwo:Vp,setQuaternionFromProperEuler:Hp,normalize:Qt,denormalize:nr},Be=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],f=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p;return}if(a===1){e[t+0]=f,e[t+1]=u,e[t+2]=m,e[t+3]=_;return}if(p!==_||l!==f||c!==u||h!==m){let g=1-a,d=l*f+c*u+h*m+p*_,x=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let M=Math.sqrt(y),w=Math.atan2(M,d*x);g=Math.sin(g*w)/M,a=Math.sin(a*w)/M}let v=a*x;if(l=l*g+f*v,c=c*g+u*v,h=h*g+m*v,p=p*g+_*v,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=M,c*=M,h*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return e[t]=a*m+h*p+l*u-c*f,e[t+1]=l*m+h*f+c*p-a*u,e[t+2]=c*m+h*u+a*f-l*p,e[t+3]=h*m-a*p-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),p=a(r/2),f=l(i/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*p+c*u*m,this._y=c*u*p-f*h*m,this._z=c*h*m+f*u*p,this._w=c*h*p-f*u*m;break;case"YXZ":this._x=f*h*p+c*u*m,this._y=c*u*p-f*h*m,this._z=c*h*m-f*u*p,this._w=c*h*p+f*u*m;break;case"ZXY":this._x=f*h*p-c*u*m,this._y=c*u*p+f*h*m,this._z=c*h*m+f*u*p,this._w=c*h*p-f*u*m;break;case"ZYX":this._x=f*h*p-c*u*m,this._y=c*u*p+f*h*m,this._z=c*h*m-f*u*p,this._w=c*h*p+f*u*m;break;case"YZX":this._x=f*h*p+c*u*m,this._y=c*u*p+f*h*m,this._z=c*h*m-f*u*p,this._w=c*h*p-f*u*m;break;case"XZY":this._x=f*h*p-c*u*m,this._y=c*u*p-f*h*m,this._z=c*h*m+f*u*p,this._w=c*h*p+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10],f=i+a+p;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>p){let u=2*Math.sqrt(1+i-a-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-i-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),p=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*p+this._w*f,this._x=i*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),p=2*(r*i-o*t);return this.x=t+l*c+o*p-a*h,this.y=i+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return el.copy(this).projectOnVector(e),this.sub(el)}reflect(e){return this.sub(el.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new V,Su=new xi,He=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],u=i[5],m=i[8],_=s[0],g=s[3],d=s[6],x=s[1],y=s[4],v=s[7],M=s[2],w=s[5],E=s[8];return r[0]=o*_+a*x+l*M,r[3]=o*g+a*y+l*w,r[6]=o*d+a*v+l*E,r[1]=c*_+h*x+p*M,r[4]=c*g+h*y+p*w,r[7]=c*d+h*v+p*E,r[2]=f*_+u*x+m*M,r[5]=f*g+u*y+m*w,r[8]=f*d+u*v+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=t*p+i*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=p*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=u*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tl=new He;function Yl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Df(){let n=jr("canvas");return n.style.display="block",n}var wu={};function ar(n){n in wu||(wu[n]=!0,console.warn(n))}function Uf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Tu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let n={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xs]:{primaries:e,whitePoint:i,transfer:Jr,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),n}var tt=Gp();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ws,ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=jr("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mi(t[i]/255)*255):t[i]=mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wp=0,cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ca.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xp=0,il=new V,en=class n extends gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zi,s=zi,r=Xt,o=Zi,a=Cn,l=ti,c=n.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=xr(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Ul;en.DEFAULT_ANISOTROPY=1;var pt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],f=l[1],u=l[5],m=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(u+1)/2,M=(d+1)/2,w=(h+f)/4,E=(p+_)/4,T=(m+g)/4;return y>v&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=E/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=T/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=E/r,s=T/r),this.set(i,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(p-_)*(p-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(p-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},la=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new en(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends la{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Kr=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Bo.subVectors(this.max,Hr),Xs.subVectors(e.a,Hr),qs.subVectors(e.b,Hr),Ys.subVectors(e.c,Hr),Di.subVectors(qs,Xs),Ui.subVectors(Ys,qs),us.subVectors(Xs,Ys);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-us.z,us.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,us.z,0,-us.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-us.y,us.x,0];return!sl(t,Xs,qs,Ys,Bo)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,Xs,qs,Ys,Bo))?!1:(ko.crossVectors(Di,Ui),t=[ko.x,ko.y,ko.z],sl(t,Xs,qs,Ys,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new V,new V,new V,new V,new V,new V,new V,new V],Un=new V,Oo=new Gi,Xs=new V,qs=new V,Ys=new V,Di=new V,Ui=new V,us=new V,Hr=new V,Bo=new V,ko=new V,fs=new V;function sl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){fs.fromArray(n,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=i.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qp=new Gi,Gr=new V,rl=new V,vs=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Gr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(rl)),this.expandByPoint(Gr.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ui=new V,ol=new V,zo=new V,Ni=new V,al=new V,Vo=new V,cl=new V,lr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ol.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(ol);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zo),a=Ni.dot(this.direction),l=-Ni.dot(zo),c=Ni.lengthSq(),h=Math.abs(1-o*o),p,f,u,m;if(h>0)if(p=o*l-a,f=o*a-l,m=r*h,p>=0)if(f>=-m)if(f<=m){let _=1/h;p*=_,f*=_,u=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;else f<=-m?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c):f<=m?(p=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+f*(f+2*l)+c);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),u=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ol).addScaledVector(zo,f),u}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let i=ui.dot(this.direction),s=ui.dot(ui)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(a=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,i,s,r){al.subVectors(t,e),Vo.subVectors(i,e),cl.crossVectors(al,Vo);let o=this.direction.dot(cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);let l=a*this.direction.dot(Vo.crossVectors(Ni,Vo));if(l<0)return null;let c=a*this.direction.dot(al.cross(Ni));if(c<0||l+c>o)return null;let h=-a*Ni.dot(cl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class n{constructor(e,t,i,s,r,o,a,l,c,h,p,f,u,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,p,f,u,m,_,g)}set(e,t,i,s,r,o,a,l,c,h,p,f,u,m,_,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=f,d[3]=u,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=o*h,u=o*p,m=a*h,_=a*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=u+m*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=m+u*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,u=l*p,m=c*h,_=c*p;t[0]=f+_*a,t[4]=m*a-u,t[8]=o*c,t[1]=o*p,t[5]=o*h,t[9]=-a,t[2]=u*a-m,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,u=l*p,m=c*h,_=c*p;t[0]=f-_*a,t[4]=-o*p,t[8]=m+u*a,t[1]=u+m*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,u=o*p,m=a*h,_=a*p;t[0]=l*h,t[4]=m*c-u,t[8]=f*c+_,t[1]=l*p,t[5]=_*c+f,t[9]=u*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,u=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-f*p,t[8]=m*p+u,t[1]=p,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*p+m,t[10]=f-_*p}else if(e.order==="XZY"){let f=o*l,u=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=f*p+_,t[5]=o*h,t[9]=u*p-m,t[2]=m*p-u,t[6]=a*h,t[10]=_*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yp,e,Zp)}lookAt(e,t,i){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Fi.crossVectors(i,mn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Fi.crossVectors(i,mn)),Fi.normalize(),Ho.crossVectors(mn,Fi),s[0]=Fi.x,s[4]=Ho.x,s[8]=mn.x,s[1]=Fi.y,s[5]=Ho.y,s[9]=mn.y,s[2]=Fi.z,s[6]=Ho.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],u=i[13],m=i[2],_=i[6],g=i[10],d=i[14],x=i[3],y=i[7],v=i[11],M=i[15],w=s[0],E=s[4],T=s[8],b=s[12],S=s[1],A=s[5],L=s[9],U=s[13],I=s[2],O=s[6],B=s[10],P=s[14],F=s[3],W=s[7],te=s[11],ue=s[15];return r[0]=o*w+a*S+l*I+c*F,r[4]=o*E+a*A+l*O+c*W,r[8]=o*T+a*L+l*B+c*te,r[12]=o*b+a*U+l*P+c*ue,r[1]=h*w+p*S+f*I+u*F,r[5]=h*E+p*A+f*O+u*W,r[9]=h*T+p*L+f*B+u*te,r[13]=h*b+p*U+f*P+u*ue,r[2]=m*w+_*S+g*I+d*F,r[6]=m*E+_*A+g*O+d*W,r[10]=m*T+_*L+g*B+d*te,r[14]=m*b+_*U+g*P+d*ue,r[3]=x*w+y*S+v*I+M*F,r[7]=x*E+y*A+v*O+M*W,r[11]=x*T+y*L+v*B+M*te,r[15]=x*b+y*U+v*P+M*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],p=e[6],f=e[10],u=e[14],m=e[3],_=e[7],g=e[11],d=e[15];return m*(+r*l*p-s*c*p-r*a*f+i*c*f+s*a*u-i*l*u)+_*(+t*l*u-t*c*f+r*o*f-s*o*u+s*c*h-r*l*h)+g*(+t*c*p-t*a*u-r*o*p+i*o*u+r*a*h-i*c*h)+d*(-s*a*h-t*l*p+t*a*f+s*o*p-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],p=e[9],f=e[10],u=e[11],m=e[12],_=e[13],g=e[14],d=e[15],x=p*g*c-_*f*c+_*l*u-a*g*u-p*l*d+a*f*d,y=m*f*c-h*g*c-m*l*u+o*g*u+h*l*d-o*f*d,v=h*_*c-m*p*c+m*a*u-o*_*u-h*a*d+o*p*d,M=m*p*l-h*_*l-m*a*f+o*_*f+h*a*g-o*p*g,w=t*x+i*y+s*v+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=x*E,e[1]=(_*f*r-p*g*r-_*s*u+i*g*u+p*s*d-i*f*d)*E,e[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*d+i*l*d)*E,e[3]=(p*l*r-a*f*r-p*s*c+i*f*c+a*s*u-i*l*u)*E,e[4]=y*E,e[5]=(h*g*r-m*f*r+m*s*u-t*g*u-h*s*d+t*f*d)*E,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*d-t*l*d)*E,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*u+t*l*u)*E,e[8]=v*E,e[9]=(m*p*r-h*_*r-m*i*u+t*_*u+h*i*d-t*p*d)*E,e[10]=(o*_*r-m*a*r+m*i*c-t*_*c-o*i*d+t*a*d)*E,e[11]=(h*a*r-o*p*r-h*i*c+t*p*c+o*i*u-t*a*u)*E,e[12]=M*E,e[13]=(h*_*s-m*p*s+m*i*f-t*_*f-h*i*g+t*p*g)*E,e[14]=(m*a*s-o*_*s-m*i*l+t*_*l+o*i*g-t*a*g)*E,e[15]=(o*p*s-h*a*s+h*i*l-t*p*l-o*i*f+t*a*f)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,p=a+a,f=r*c,u=r*h,m=r*p,_=o*h,g=o*p,d=a*p,x=l*c,y=l*h,v=l*p,M=i.x,w=i.y,E=i.z;return s[0]=(1-(_+d))*M,s[1]=(u+v)*M,s[2]=(m-y)*M,s[3]=0,s[4]=(u-v)*w,s[5]=(1-(f+d))*w,s[6]=(g+x)*w,s[7]=0,s[8]=(m+y)*E,s[9]=(g-x)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Zs.set(s[0],s[1],s[2]).length(),o=Zs.set(s[4],s[5],s[6]).length(),a=Zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let c=1/r,h=1/o,p=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=p,Nn.elements[9]*=p,Nn.elements[10]*=p,t.setFromRotationMatrix(Nn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=On,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===On)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===$r)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=On,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),u=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===On)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===$r)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Zs=new V,Nn=new At,Yp=new V(0,0,0),Zp=new V(1,1,1),Fi=new V,Ho=new V,mn=new V,Au=new At,Cu=new xi,Kn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jp=0,Ru=new V,Js=new xi,fi=new At,Go=new V,Wr=new V,$p=new V,jp=new xi,Pu=new V(1,0,0),Iu=new V(0,1,0),Lu=new V(0,0,1),Du={type:"added"},Kp={type:"removed"},$s={type:"childadded",child:null},ll={type:"childremoved",child:null},vn=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Kn,i=new xi,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new He}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Go.copy(e):Go.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Wr,Go,this.up):fi.lookAt(Go,Wr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(fi),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kp),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),p=o(e.shapes),f=o(e.skeletons),u=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};vn.DEFAULT_UP=new V(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new V,di=new V,hl=new V,pi=new V,js=new V,Ks=new V,Uu=new V,ul=new V,fl=new V,dl=new V,pl=new pt,ml=new pt,gl=new pt,ki=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fn.subVectors(s,t),di.subVectors(i,t),hl.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(di),l=Fn.dot(hl),c=di.dot(di),h=di.dot(hl),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let f=1/p,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,i),gl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(gl,r.z),o}static isFrontFacing(e,t,i,s){return Fn.subVectors(i,t),di.subVectors(e,t),Fn.cross(di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Fn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,i),Ks.subVectors(r,i),ul.subVectors(e,i);let l=js.dot(ul),c=Ks.dot(ul);if(l<=0&&c<=0)return t.copy(i);fl.subVectors(e,s);let h=js.dot(fl),p=Ks.dot(fl);if(h>=0&&p<=h)return t.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(js,o);dl.subVectors(e,r);let u=js.dot(dl),m=Ks.dot(dl);if(m>=0&&u<=m)return t.copy(r);let _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Ks,a);let g=h*m-u*p;if(g<=0&&p-h>=0&&u-m>=0)return Uu.subVectors(r,s),a=(p-h)/(p-h+(u-m)),t.copy(s).addScaledVector(Uu,a);let d=1/(g+_+f);return o=_*d,a=f*d,t.copy(i).addScaledVector(js,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function xl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=Xl(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=xl(o,r,e+1/3),this.g=xl(o,r,e),this.b=xl(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let i=Nf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return tt.workingToColorSpace(Jt.copy(this),e),Math.round($e(Jt.r*255,0,255))*65536+Math.round($e(Jt.g*255,0,255))*256+Math.round($e(Jt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Jt.copy(this),t);let i=Jt.r,s=Jt.g,r=Jt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Wt){tt.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,s=Jt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Wo);let i=Yr(Oi.h,Wo.h,t),s=Yr(Oi.s,Wo.s,t),r=Yr(Oi.l,Wo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Ye;Ye.NAMES=Nf;var Qp=0,Wi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Vi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=ra,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(i.blending=this.blending),this.side!==Bn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sa&&(i.blendSrc=this.blendSrc),this.blendDst!==ra&&(i.blendDst=this.blendDst),this.blendEquation!==Hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new V,Xo=new Be,em=0,xn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tl,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=nr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),i=Qt(i,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tl&&(e.usage=this.usage),e}};var Qr=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var eo=class extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},tm=0,Tn=new At,vl=new vn,Qs=new V,gn=new Gi,Xr=new Gi,Ht=new V,qt=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yl(e)?eo:Qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(gn.min,Xr.min),gn.expandByPoint(Ht),Ht.addVectors(gn.max,Xr.max),gn.expandByPoint(Ht)):(gn.expandByPoint(Xr.min),gn.expandByPoint(Xr.max))}gn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ht.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),Ht.add(Qs)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new V,l[T]=new V;let c=new V,h=new V,p=new V,f=new Be,u=new Be,m=new Be,_=new V,g=new V;function d(T,b,S){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,b),p.fromBufferAttribute(i,S),f.fromBufferAttribute(r,T),u.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),h.sub(c),p.sub(c),u.sub(f),m.sub(f);let A=1/(u.x*m.y-m.x*u.y);isFinite(A)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(p,-u.y).multiplyScalar(A),g.copy(p).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(A),a[T].add(_),a[b].add(_),a[S].add(_),l[T].add(g),l[b].add(g),l[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,b=x.length;T<b;++T){let S=x[T],A=S.start,L=S.count;for(let U=A,I=A+L;U<I;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new V,v=new V,M=new V,w=new V;function E(T){M.fromBufferAttribute(s,T),w.copy(M);let b=a[T];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(w,b);let A=v.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,b=x.length;T<b;++T){let S=x[T],A=S.start,L=S.count;for(let U=A,I=A+L;U<I;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,p=new V;if(e)for(let f=0,u=e.count;f<u;f+=3){let m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,p=a.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let d=0;d<h;d++)f[m++]=c[u++]}return new xn(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let f=c[h],u=e(f,i);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let u=c[p];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,u=p.length;f<u;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new At,ds=new lr,qo=new vs,Fu=new V,Yo=new V,Zo=new V,Jo=new V,_l=new V,$o=new V,Ou=new V,jo=new V,qe=class extends vn{constructor(e=new qt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(_l.fromBufferAttribute(p,e),o?$o.addScaledVector(_l,h):$o.addScaledVector(_l.sub(t),h))}t.add($o)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(qo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(qo,Fu)===null||ds.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Nu.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Nu),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],d=o[g.materialIndex],x=Math.max(g.start,u.start),y=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=x,M=y;v<M;v+=3){let w=a.getX(v),E=a.getX(v+1),T=a.getX(v+2);s=Ko(this,d,e,i,c,h,p,w,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=m,d=_;g<d;g+=3){let x=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Ko(this,o,e,i,c,h,p,x,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],d=o[g.materialIndex],x=Math.max(g.start,u.start),y=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=x,M=y;v<M;v+=3){let w=v,E=v+1,T=v+2;s=Ko(this,d,e,i,c,h,p,w,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,d=_;g<d;g+=3){let x=g,y=g+1,v=g+2;s=Ko(this,o,e,i,c,h,p,x,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function nm(n,e,t,i,s,r,o,a){let l;if(e.side===Yt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Bn,a),l===null)return null;jo.copy(a),jo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(jo);return c<t.near||c>t.far?null:{distance:c,point:jo.clone(),object:n}}function Ko(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Yo),n.getVertexPosition(l,Zo),n.getVertexPosition(c,Jo);let h=nm(n,e,t,i,Yo,Zo,Jo,Ou);if(h){let p=new V;ki.getBarycoord(Ou,Yo,Zo,Jo,p),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,p,new Be)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,p,new Be)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,p,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};ki.getNormal(Yo,Zo,Jo,f.normal),h.face=f,h.barycoord=p}return h}var An=class n extends qt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],f=0,u=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(p,2));function m(_,g,d,x,y,v,M,w,E,T,b){let S=v/E,A=M/T,L=v/2,U=M/2,I=w/2,O=E+1,B=T+1,P=0,F=0,W=new V;for(let te=0;te<B;te++){let ue=te*A-U;for(let ce=0;ce<O;ce++){let Ve=ce*S-L;W[_]=Ve*x,W[g]=ue*y,W[d]=I,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[d]=w>0?1:-1,h.push(W.x,W.y,W.z),p.push(ce/E),p.push(1-te/T),P+=1}}for(let te=0;te<T;te++)for(let ue=0;ue<E;ue++){let ce=f+ue+O*te,Ve=f+ue+O*(te+1),We=f+(ue+1)+O*(te+1),Le=f+(ue+1)+O*te;l.push(ce,Ve,Le),l.push(Ve,We,Le),F+=6}a.addGroup(u,F,b),u+=F,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function jt(n){let e={};for(let t=0;t<n.length;t++){let i=ws(n[t]);for(let s in i)e[s]=i[s]}return e}function im(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Ff={clone:ws,merge:jt},sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},to=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new V,Bu=new Be,ku=new Be,cn=class extends to{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Bu,ku),t.subVectors(ku,Bu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},er=-90,tr=1,ua=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new cn(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new cn(er,tr,e,t);o.layers=this.layers,this.add(o);let a=new cn(er,tr,e,t);a.layers=this.layers,this.add(a);let l=new cn(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new cn(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(p,f,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},no=class extends en{constructor(e=[],t=Ms,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fa=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new no(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new ct({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:yi});r.uniforms.tEquirect.value=t;let o=new qe(s,r),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=Xt),new ua(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Et=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),d=this._getHandJoint(c,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(om)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var io=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Xi=class extends en{constructor(e=null,t=1,i=1,s,r,o,a,l,c=$t,h=$t,p,f){super(null,o,a,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yl=new V,am=new V,cm=new He,ln=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=yl.subVectors(i,t).cross(am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(yl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cm.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new vs,lm=new Be(.5,.5),Qo=new V,so=class{constructor(e=new ln,t=new ln,i=new ln,s=new ln,r=new ln,o=new ln){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],u=r[7],m=r[8],_=r[9],g=r[10],d=r[11],x=r[12],y=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,u-h,d-m,M-x).normalize(),s[1].setComponents(c+o,u+h,d+m,M+x).normalize(),s[2].setComponents(c+a,u+p,d+_,M+y).normalize(),s[3].setComponents(c-a,u-p,d-_,M-y).normalize(),i)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,u-f,d-g,M-v).normalize();else if(s[4].setComponents(c-l,u-f,d-g,M-v).normalize(),t===On)s[5].setComponents(c+l,u+f,d+g,M+v).normalize();else if(t===$r)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=lm.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Qo.x=s.normal.x>0?e.max.x:e.min.x,Qo.y=s.normal.y>0?e.max.y:e.min.y,Qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var da=class extends Wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zu=new At,El=new lr,ea=new vs,ta=new V,vi=class extends vn{constructor(e=new qt,t=new da){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;zu.copy(s).invert(),El.copy(e.ray).applyMatrix4(zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,_=u;m<_;m++){let g=c.getX(m);ta.fromBufferAttribute(p,g),Vu(ta,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let m=f,_=u;m<_;m++)ta.fromBufferAttribute(p,m),Vu(ta,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vu(n,e,t,i,s,r,o){let a=El.distanceSqToPoint(n);if(a<t){let l=new V;El.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _s=class extends en{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ro=class extends en{constructor(e,t,i=Ji,s,r,o,a=$t,l=$t,c,h=rr,p=1){if(h!==rr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},oo=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ys=class n extends qt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],u=[],m=0,_=[],g=i/2,d=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(u,2));function x(){let v=new V,M=new V,w=0,E=(t-e)/i;for(let T=0;T<=r;T++){let b=[],S=T/r,A=S*(t-e)+e;for(let L=0;L<=s;L++){let U=L/s,I=U*l+a,O=Math.sin(I),B=Math.cos(I);M.x=A*O,M.y=-S*i+g,M.z=A*B,p.push(M.x,M.y,M.z),v.set(O,E,B).normalize(),f.push(v.x,v.y,v.z),u.push(U,1-S),b.push(m++)}_.push(b)}for(let T=0;T<s;T++)for(let b=0;b<r;b++){let S=_[b][T],A=_[b+1][T],L=_[b+1][T+1],U=_[b][T+1];(e>0||b!==0)&&(h.push(S,A,U),w+=3),(t>0||b!==r-1)&&(h.push(A,L,U),w+=3)}c.addGroup(d,w,0),d+=w}function y(v){let M=m,w=new Be,E=new V,T=0,b=v===!0?e:t,S=v===!0?1:-1;for(let L=1;L<=s;L++)p.push(0,g*S,0),f.push(0,S,0),u.push(.5,.5),m++;let A=m;for(let L=0;L<=s;L++){let I=L/s*l+a,O=Math.cos(I),B=Math.sin(I);E.x=b*B,E.y=g*S,E.z=b*O,p.push(E.x,E.y,E.z),f.push(0,S,0),w.x=O*.5+.5,w.y=B*.5*S+.5,u.push(w.x,w.y),m++}for(let L=0;L<s;L++){let U=M+L,I=A+L;v===!0?h.push(I,I+1,U):h.push(I+1,I,U),T+=3}c.addGroup(d,T,v===!0?1:2),d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pa=class n extends qt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new V,v=new V,M=new V;for(let w=0;w<t.length;w+=3)u(t[w+0],y),u(t[w+1],v),u(t[w+2],M),l(y,v,M,x)}function l(x,y,v,M){let w=M+1,E=[];for(let T=0;T<=w;T++){E[T]=[];let b=x.clone().lerp(v,T/w),S=y.clone().lerp(v,T/w),A=w-T;for(let L=0;L<=A;L++)L===0&&T===w?E[T][L]=b:E[T][L]=b.clone().lerp(S,L/A)}for(let T=0;T<w;T++)for(let b=0;b<2*(w-T)-1;b++){let S=Math.floor(b/2);b%2===0?(f(E[T][S+1]),f(E[T+1][S]),f(E[T][S])):(f(E[T][S+1]),f(E[T+1][S+1]),f(E[T+1][S]))}}function c(x){let y=new V;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let x=new V;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=g(x)/2/Math.PI+.5,M=d(x)/Math.PI+.5;o.push(v,1-M)}m(),p()}function p(){for(let x=0;x<o.length;x+=6){let y=o[x+0],v=o[x+2],M=o[x+4],w=Math.max(y,v,M),E=Math.min(y,v,M);w>.9&&E<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,y){let v=x*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function m(){let x=new V,y=new V,v=new V,M=new V,w=new Be,E=new Be,T=new Be;for(let b=0,S=0;b<r.length;b+=9,S+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),w.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),T.set(o[S+4],o[S+5]),M.copy(x).add(y).add(v).divideScalar(3);let A=g(M);_(w,S+0,x,A),_(E,S+2,y,A),_(T,S+4,v,A)}}function _(x,y,v,M){M<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=M/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ao=class n extends pa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},It=class n extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,p=e/a,f=t/l,u=[],m=[],_=[],g=[];for(let d=0;d<h;d++){let x=d*f-o;for(let y=0;y<c;y++){let v=y*p-r;m.push(v,-x,0),_.push(0,0,1),g.push(y/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){let y=x+c*d,v=x+c*(d+1),M=x+1+c*(d+1),w=x+1+c*d;u.push(y,v,w),u.push(v,M,w)}this.setIndex(u),this.setAttribute("position",new bt(m,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ma=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ga=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function na(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xa=class extends bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ml:r=e,a=2*t-i;break;case Sl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ml:o=e,l=2*i-t;break;case Sl:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,d=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,y=(-1-u)*g+(1.5+u)*_+.5*m,v=u*g-u*_;for(let M=0;M!==a;++M)r[M]=d*o[h+M]+x*o[c+M]+y*o[l+M]+v*o[p+M];return r}},va=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),p=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*p+o[l+f]*h;return r}},_a=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case aa:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&hm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let p=a*i,f=p-i,u=p+i;for(let m=0;m!==i;++m){let _=t[p+m];if(_!==t[f+m]||_!==t[u+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*i,f=o*i;for(let u=0;u!==i;++u)t[f+u]=t[p+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=aa;var qi=class extends _n{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Zr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};ya.prototype.ValueTypeName="color";var ba=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};ba.prototype.ValueTypeName="number";var Ma=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)xi.slerpFlat(r,0,o,c-a,o,c,l);return r}},co=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends _n{constructor(e,t,i){super(e,t,i)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Zr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};Sa.prototype.ValueTypeName="vector";var wa=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let u=c[p],m=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Of=new wa,Ta=class{constructor(e){this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends to{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ea=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Jl="\\[\\]\\.:\\/",um=new RegExp("["+Jl+"]","g"),$l="[^"+Jl+"]",fm="[^"+Jl.replace("\\.","")+"]",dm=/((?:WC+[\/:])*)/.source.replace("WC",$l),pm=/(WCOD+)?/.source.replace("WCOD",fm),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),xm=new RegExp("^"+dm+pm+mm+gm+"$"),vm=["material","materials","bones","map"],Al=class{constructor(e,t,i){let s=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(um,"")}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Al;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var Hu=new At,_i=class{constructor(e,t,i=0,s=1/0){this.ray=new lr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(e,t=!0,i=[]){return Cl(e,this,i,t),i.sort(Gu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Cl(e[s],this,i,t);return i.sort(Gu),i}};function Gu(n,e){return n.distance-e.distance}function Cl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Cl(r[o],e,t,!0)}}function jl(n,e,t,i){let s=_m(i);switch(t){case kl:return n*e;case Vl:return n*e/s.components*s.byteLength;case za:return n*e/s.components*s.byteLength;case Hl:return n*e*2/s.components*s.byteLength;case Va:return n*e*2/s.components*s.byteLength;case zl:return n*e*3/s.components*s.byteLength;case Cn:return n*e*4/s.components*s.byteLength;case Ha:return n*e*4/s.components*s.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(n,16)*Math.max(e,8)/4;case Ga:case Xa:return Math.max(n,8)*Math.max(e,8)/2;case Ya:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hc:case uc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dc:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mc:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _m(n){switch(n){case ti:case Nl:return{byteLength:1,components:1};case dr:case Fl:case pr:return{byteLength:2,components:1};case Ba:case ka:return{byteLength:2,components:4};case Ji:case Oa:case ni:return{byteLength:4,components:1};case Ol:case Bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ad(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function bm(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,h);else{p.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<p.length;u++){let m=p[f],_=p[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,p[f]=_)}p.length=f+1;for(let u=0,m=p.length;u<m;u++){let _=p[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,y0=`struct PhysicalMaterial {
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
}`,b0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,e1=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Mm,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Em,alphatest_pars_fragment:Am,aomap_fragment:Cm,aomap_pars_fragment:Rm,batching_pars_vertex:Pm,batching_vertex:Im,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Um,iridescence_fragment:Nm,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:km,clipping_planes_vertex:zm,color_fragment:Vm,color_pars_fragment:Hm,color_pars_vertex:Gm,color_vertex:Wm,common:Xm,cube_uv_reflection_fragment:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:$m,emissivemap_pars_fragment:jm,colorspace_fragment:Km,colorspace_pars_fragment:Qm,envmap_fragment:e0,envmap_common_pars_fragment:t0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:o0,fog_fragment:a0,fog_pars_fragment:c0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:f0,lights_pars_begin:d0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:x0,lights_phong_pars_fragment:v0,lights_physical_fragment:_0,lights_physical_pars_fragment:y0,lights_fragment_begin:b0,lights_fragment_maps:M0,lights_fragment_end:S0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:A0,map_fragment:C0,map_pars_fragment:R0,map_particle_fragment:P0,map_particle_pars_fragment:I0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:D0,morphinstance_vertex:U0,morphcolor_vertex:N0,morphnormal_vertex:F0,morphtarget_pars_vertex:O0,morphtarget_vertex:B0,normal_fragment_begin:k0,normal_fragment_maps:z0,normal_pars_fragment:V0,normal_pars_vertex:H0,normal_vertex:G0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:Z0,opaque_fragment:J0,packing:$0,premultiplied_alpha_fragment:j0,project_vertex:K0,dithering_fragment:Q0,dithering_pars_fragment:eg,roughnessmap_fragment:tg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:og,skinbase_vertex:ag,skinning_pars_vertex:cg,skinning_vertex:lg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:dg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:xg,uv_pars_vertex:vg,uv_vertex:_g,worldpos_vertex:yg,background_vert:bg,background_frag:Mg,backgroundCube_vert:Sg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Eg,depth_vert:Ag,depth_frag:Cg,distanceRGBA_vert:Rg,distanceRGBA_frag:Pg,equirect_vert:Ig,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ug,meshbasic_vert:Ng,meshbasic_frag:Fg,meshlambert_vert:Og,meshlambert_frag:Bg,meshmatcap_vert:kg,meshmatcap_frag:zg,meshnormal_vert:Vg,meshnormal_frag:Hg,meshphong_vert:Gg,meshphong_frag:Wg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:Jg,points_frag:$g,shadow_vert:jg,shadow_frag:Kg,sprite_vert:Qg,sprite_frag:e1},xe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ii={basic:{uniforms:jt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:jt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:jt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:jt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:jt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:jt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:jt([xe.points,xe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:jt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:jt([xe.common,xe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:jt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:jt([xe.sprite,xe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:jt([xe.common,xe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:jt([xe.lights,xe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};ii.physical={uniforms:jt([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var xc={r:0,b:0,g:0},Ts=new Kn,t1=new At;function n1(n,e,t,i,s,r,o){let a=new Ye(0),l=r===!0?0:1,c,h,p=null,f=0,u=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1,M=m(y);M===null?d(a,l):M&&M.isColor&&(d(M,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===lo)?(h===void 0&&(h=new qe(new An(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:ws(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(v.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(Ts)),h.material.toneMapped=tt.getTransfer(M.colorSpace)!==at,(p!==M||f!==M.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,p=M,f=M.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new qe(new It(2,2),new ct({name:"BackgroundMaterial",uniforms:ws(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(M.colorSpace)!==at,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||f!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,p=M,f=M.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,v){y.getRGB(xc,Zl(n)),i.buffers.color.setClear(xc.r,xc.g,xc.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:_,addToRenderList:g,dispose:x}}function i1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,A,L,U,I){let O=!1,B=p(U,L,A);r!==B&&(r=B,c(r.object)),O=u(S,U,L,I),O&&m(S,U,L,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(S,A,L,U),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function p(S,A,L){let U=L.wireframe===!0,I=i[S.id];I===void 0&&(I={},i[S.id]=I);let O=I[A.id];O===void 0&&(O={},I[A.id]=O);let B=O[U];return B===void 0&&(B=f(l()),O[U]=B),B}function f(S){let A=[],L=[],U=[];for(let I=0;I<t;I++)A[I]=0,L[I]=0,U[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:U,object:S,attributes:{},index:null}}function u(S,A,L,U){let I=r.attributes,O=A.attributes,B=0,P=L.getAttributes();for(let F in P)if(P[F].location>=0){let te=I[F],ue=O[F];if(ue===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),te===void 0||te.attribute!==ue||ue&&te.data!==ue.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function m(S,A,L,U){let I={},O=A.attributes,B=0,P=L.getAttributes();for(let F in P)if(P[F].location>=0){let te=O[F];te===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));let ue={};ue.attribute=te,te&&te.data&&(ue.data=te.data),I[F]=ue,B++}r.attributes=I,r.attributesNum=B,r.index=U}function _(){let S=r.newAttributes;for(let A=0,L=S.length;A<L;A++)S[A]=0}function g(S){d(S,0)}function d(S,A){let L=r.newAttributes,U=r.enabledAttributes,I=r.attributeDivisors;L[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),I[S]!==A&&(n.vertexAttribDivisor(S,A),I[S]=A)}function x(){let S=r.newAttributes,A=r.enabledAttributes;for(let L=0,U=A.length;L<U;L++)A[L]!==S[L]&&(n.disableVertexAttribArray(L),A[L]=0)}function y(S,A,L,U,I,O,B){B===!0?n.vertexAttribIPointer(S,A,L,I,O):n.vertexAttribPointer(S,A,L,U,I,O)}function v(S,A,L,U){_();let I=U.attributes,O=L.getAttributes(),B=A.defaultAttributeValues;for(let P in O){let F=O[P];if(F.location>=0){let W=I[P];if(W===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){let te=W.normalized,ue=W.itemSize,ce=e.get(W);if(ce===void 0)continue;let Ve=ce.buffer,We=ce.type,Le=ce.bytesPerElement,Y=We===n.INT||We===n.UNSIGNED_INT||W.gpuType===Oa;if(W.isInterleavedBufferAttribute){let J=W.data,ee=J.stride,me=W.offset;if(J.isInstancedInterleavedBuffer){for(let he=0;he<F.locationSize;he++)d(F.location+he,J.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let he=0;he<F.locationSize;he++)g(F.location+he);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let he=0;he<F.locationSize;he++)y(F.location+he,ue/F.locationSize,We,te,ee*Le,(me+ue/F.locationSize*he)*Le,Y)}else{if(W.isInstancedBufferAttribute){for(let J=0;J<F.locationSize;J++)d(F.location+J,W.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let J=0;J<F.locationSize;J++)g(F.location+J);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let J=0;J<F.locationSize;J++)y(F.location+J,ue/F.locationSize,We,te,ue*Le,ue/F.locationSize*J*Le,Y)}}else if(B!==void 0){let te=B[P];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(F.location,te);break;case 3:n.vertexAttrib3fv(F.location,te);break;case 4:n.vertexAttrib4fv(F.location,te);break;default:n.vertexAttrib1fv(F.location,te)}}}}x()}function M(){T();for(let S in i){let A=i[S];for(let L in A){let U=A[L];for(let I in U)h(U[I].object),delete U[I];delete A[L]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let A=i[S.id];for(let L in A){let U=A[L];for(let I in U)h(U[I].object),delete U[I];delete A[L]}delete i[S.id]}function E(S){for(let A in i){let L=i[A];if(L[S.id]===void 0)continue;let U=L[S.id];for(let I in U)h(U[I].object),delete U[I];delete L[S.id]}}function T(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function s1(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,p){p!==0&&(n.drawArraysInstanced(i,c,h,p),t.update(h,i,p))}function a(c,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,p);let u=0;for(let m=0;m<p;m++)u+=h[m];t.update(u,i,1)}function l(c,h,p,f){if(p===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,p);let m=0;for(let _=0;_<p;_++)m+=h[_]*f[_];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function r1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Cn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ti&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ni&&!T)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:w}}function o1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ln,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let u=p.length!==0||f||i!==0||s;return s=f,i=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,u){let m=p.clippingPlanes,_=p.clipIntersection,g=p.clipShadows,d=n.get(p);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:i,y=x*4,v=d.clippingState||null;l.value=v,v=h(m,f,y,u);for(let M=0;M!==y;++M)v[M]=t[M];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,f,u,m){let _=p!==null?p.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let d=u+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let y=0,v=u;y!==_;++y,v+=4)o.copy(p[y]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function a1(n){let e=new WeakMap;function t(o,a){return a===Ua?o.mapping=Ms:a===Na&&(o.mapping=Ss),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ua||a===Na)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new fa(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var _r=4,Bf=[.125,.215,.35,.446,.526,.582],Cs=20,Kl=new fr,kf=new Ye,Ql=null,eh=0,th=0,nh=!1,As=(1+Math.sqrt(5))/2,vr=1/As,zf=[new V(-As,vr,0),new V(As,vr,0),new V(-vr,0,As),new V(vr,0,As),new V(0,As,-vr),new V(0,As,vr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],c1=new V,yc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=c1}=r;Ql=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ql,eh,th),this._renderer.xr.enabled=nh,e.scissorTest=!1,vc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ms||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ql=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:pr,format:Cn,colorSpace:xs,depthBuffer:!1},s=Vf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l1(r)),this._blurMaterial=h1(r,e,t)}return s}_compileMaterial(e){let t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,Kl)}_sceneToCubeUV(e,t,i,s,r){let l=new cn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,f=p.autoClear,u=p.toneMapping;p.getClearColor(kf),p.toneMapping=bi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null));let _=new tn({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new qe(new An,_),d=!1,x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,d=!0):(_.color.copy(kf),d=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;vc(s,v*M,y>2?M:0,M,M),p.setRenderTarget(s),d&&p.render(g,l),p.render(e,l)}g.geometry.dispose(),g.material.dispose(),p.toneMapping=u,p.autoClear=f,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ms||e.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;vc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Kl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zf[(s-r-1)%zf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new qe(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Cs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Cs;g>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cs}`);let d=[],x=0;for(let E=0;E<Cs;++E){let T=E/_,b=Math.exp(-T*T/2);d.push(b),E===0?x+=b:E<g&&(x+=2*b)}for(let E=0;E<d.length;E++)d[E]=d[E]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;let v=this._sizeLods[s],M=3*v*(s>y-_r?s-y+_r:0),w=4*(this._cubeSize-v);vc(t,M,w,3*v,2*v),l.setRenderTarget(t),l.render(p,Kl)}};function l1(n){let e=[],t=[],i=[],s=n,r=n-_r+1+Bf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-_r?l=Bf[o-n+_r-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,p=1+c,f=[h,h,p,h,p,p,h,h,p,p,h,p],u=6,m=6,_=3,g=2,d=1,x=new Float32Array(_*m*u),y=new Float32Array(g*m*u),v=new Float32Array(d*m*u);for(let w=0;w<u;w++){let E=w%3*2/3-1,T=w>2?0:-1,b=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];x.set(b,_*m*w),y.set(f,g*m*w);let S=[w,w,w,w,w,w];v.set(S,d*m*w)}let M=new qt;M.setAttribute("position",new xn(x,_)),M.setAttribute("uv",new xn(y,g)),M.setAttribute("faceIndex",new xn(v,d)),e.push(M),s>_r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Vf(n,e,t){let i=new En(n,e,t);return i.texture.mapping=lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function h1(n,e,t){let i=new Float32Array(Cs),s=new V(0,1,0);return new ct({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Hf(){return new ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Gf(){return new ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function fh(){return`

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
	`}function u1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ua||l===Na,h=l===Ms||l===Ss;if(c||h){let p=e.get(a),f=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new yc(n)),p=c?t.fromEquirectangular(a,p):t.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,e.set(a,p),p.texture;if(p!==void 0)return p.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new yc(n)),p=c?t.fromEquirectangular(a):t.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,e.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function f1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ar("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function d1(n,e,t,i){let s={},r=new WeakMap;function o(p){let f=p.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(p,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(p){let f=p.attributes;for(let u in f)e.update(f[u],n.ARRAY_BUFFER)}function c(p){let f=[],u=p.index,m=p.attributes.position,_=0;if(u!==null){let x=u.array;_=u.version;for(let y=0,v=x.length;y<v;y+=3){let M=x[y+0],w=x[y+1],E=x[y+2];f.push(M,w,w,E,E,M)}}else if(m!==void 0){let x=m.array;_=m.version;for(let y=0,v=x.length/3-1;y<v;y+=3){let M=y+0,w=y+1,E=y+2;f.push(M,w,w,E,E,M)}}else return;let g=new(Yl(f)?eo:Qr)(f,1);g.version=_;let d=r.get(p);d&&e.remove(d),r.set(p,g)}function h(p){let f=r.get(p);if(f){let u=p.index;u!==null&&f.version<u.version&&c(p)}else c(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:h}}function p1(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),t.update(u,i,1)}function c(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*o,m),t.update(u,i,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let g=0;for(let d=0;d<m;d++)g+=u[d];t.update(g,i,1)}function p(f,u,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/o,u[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,_,0,m);let d=0;for(let x=0;x<m;x++)d+=u[x]*_[x];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function m1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function g1(n,e,t){let i=new WeakMap,s=new pt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==p){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;u===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*M*4*p),E=new Kr(w,v,M,p);E.type=ni,E.needsUpdate=!0;let T=y*4;for(let S=0;S<p;S++){let A=g[S],L=d[S],U=x[S],I=v*M*4*S;for(let O=0;O<A.count;O++){let B=O*T;u===!0&&(s.fromBufferAttribute(A,O),w[I+B+0]=s.x,w[I+B+1]=s.y,w[I+B+2]=s.z,w[I+B+3]=0),m===!0&&(s.fromBufferAttribute(L,O),w[I+B+4]=s.x,w[I+B+5]=s.y,w[I+B+6]=s.z,w[I+B+7]=0),_===!0&&(s.fromBufferAttribute(U,O),w[I+B+8]=s.x,w[I+B+9]=s.y,w[I+B+10]=s.z,w[I+B+11]=U.itemSize===4?s.w:1)}}f={count:p,texture:E,size:new Be(v,M)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function x1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,p=e.get(l,h);if(s.get(p)!==c&&(e.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return p}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var cd=new en,Wf=new ro(1,1),ld=new Kr,hd=new ha,ud=new no,Xf=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),Jf=new Float32Array(4);function br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mc(n,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function v1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function b1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function M1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Jf.set(i),n.uniformMatrix2fv(this.addr,!1,Jf),Ft(t,i)}}function S1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Zf.set(i),n.uniformMatrix3fv(this.addr,!1,Zf),Ft(t,i)}}function w1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Yf.set(i),n.uniformMatrix4fv(this.addr,!1,Yf),Ft(t,i)}}function T1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function R1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function P1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function I1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function D1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wf.compareFunction=Gl,r=Wf):r=cd,t.setTexture2D(e||r,s)}function U1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||hd,s)}function N1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ud,s)}function F1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ld,s)}function O1(n){switch(n){case 5126:return v1;case 35664:return _1;case 35665:return y1;case 35666:return b1;case 35674:return M1;case 35675:return S1;case 35676:return w1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return A1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return P1;case 36295:return I1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return F1}}function B1(n,e){n.uniform1fv(this.addr,e)}function k1(n,e){let t=br(e,this.size,2);n.uniform2fv(this.addr,t)}function z1(n,e){let t=br(e,this.size,3);n.uniform3fv(this.addr,t)}function V1(n,e){let t=br(e,this.size,4);n.uniform4fv(this.addr,t)}function H1(n,e){let t=br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function G1(n,e){let t=br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function W1(n,e){let t=br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function X1(n,e){n.uniform1iv(this.addr,e)}function q1(n,e){n.uniform2iv(this.addr,e)}function Y1(n,e){n.uniform3iv(this.addr,e)}function Z1(n,e){n.uniform4iv(this.addr,e)}function J1(n,e){n.uniform1uiv(this.addr,e)}function $1(n,e){n.uniform2uiv(this.addr,e)}function j1(n,e){n.uniform3uiv(this.addr,e)}function K1(n,e){n.uniform4uiv(this.addr,e)}function Q1(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cd,r[o])}function ex(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hd,r[o])}function tx(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ud,r[o])}function nx(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ld,r[o])}function ix(n){switch(n){case 5126:return B1;case 35664:return k1;case 35665:return z1;case 35666:return V1;case 35674:return H1;case 35675:return G1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return $1;case 36295:return j1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}var sh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=O1(t.type)}},rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ix(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ih=/(\w+)(\])?(\[|\.)?/g;function $f(n,e){n.seq.push(e),n.map[e.id]=e}function sx(n,e,t){let i=n.name,s=i.length;for(ih.lastIndex=0;;){let r=ih.exec(i),o=ih.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$f(t,c===void 0?new sh(a,n,e):new rh(a,n,e));break}else{let p=t.map[a];p===void 0&&(p=new oh(a),$f(t,p)),t=p}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);sx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function jf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var rx=37297,ox=0;function ax(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Kf=new He;function cx(n){tt._getMatrix(Kf,tt.workingColorSpace,n);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Jr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ax(n.getShaderSource(e),a)}else return r}function lx(n,e){let t=cx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hx(n,e){let t;switch(e){case pf:t="Linear";break;case mf:t="Reinhard";break;case gf:t="Cineon";break;case xf:t="ACESFilmic";break;case _f:t="AgX";break;case yf:t="Neutral";break;case vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new V;function ux(){tt.getLuminanceCoefficients(_c);let n=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function dx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function px(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function go(n){return n!==""}function ed(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function td(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(n){return n.replace(mx,xx)}var gx=new Map;function xx(n,e){let t=Xe[e];if(t===void 0){let i=gx.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(n){return n.replace(vx,_x)}function _x(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function yx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===qu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function bx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ms:case Ss:e="ENVMAP_TYPE_CUBE";break;case lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ss&&(e="ENVMAP_MODE_REFRACTION"),e}function Sx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Dl:e="ENVMAP_BLENDING_MULTIPLY";break;case ff:e="ENVMAP_BLENDING_MIX";break;case df:e="ENVMAP_BLENDING_ADD";break}return e}function wx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Tx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=yx(t),c=bx(t),h=Mx(t),p=Sx(t),f=wx(t),u=fx(t),m=dx(r),_=s.createProgram(),g,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(go).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(go).join(`
`),d.length>0&&(d+=`
`)):(g=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),d=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==bi?hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,lx("linearToOutputTexel",t.outputColorSpace),ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=ah(o),o=ed(o,t),o=td(o,t),a=ah(a),a=ed(a,t),a=td(a,t),o=nd(o),a=nd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=x+g+o,v=x+d+a,M=jf(s,s.VERTEX_SHADER,y),w=jf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,M),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(w)||"",O=L.trim(),B=U.trim(),P=I.trim(),F=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,M,w);else{let te=Qf(s,M,"vertex"),ue=Qf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+te+`
`+ue)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||P==="")&&(W=!1);W&&(A.diagnostics={runnable:F,programLog:O,vertexShader:{log:B,prefix:g},fragmentShader:{log:P,prefix:d}})}s.deleteShader(M),s.deleteShader(w),T=new yr(s,_),b=px(s,_)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,rx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ox++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}var Ex=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lh(e),t.set(e,i)),i}},lh=class{constructor(e){this.id=Ex++,this.code=e,this.usedTimes=0}};function Ax(n,e,t,i,s,r,o){let a=new hr,l=new ch,c=new Set,h=[],p=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,A,L,U){let I=L.fog,O=U.geometry,B=b.isMeshStandardMaterial?L.environment:null,P=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),F=P&&P.mapping===lo?P.image.height:null,W=m[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let te=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ue=te!==void 0?te.length:0,ce=0;O.morphAttributes.position!==void 0&&(ce=1),O.morphAttributes.normal!==void 0&&(ce=2),O.morphAttributes.color!==void 0&&(ce=3);let Ve,We,Le,Y;if(W){let rt=ii[W];Ve=rt.vertexShader,We=rt.fragmentShader}else Ve=b.vertexShader,We=b.fragmentShader,l.update(b),Le=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);let J=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),me=U.isInstancedMesh===!0,he=U.isBatchedMesh===!0,ke=!!b.map,Qe=!!b.matcap,N=!!P,it=!!b.aoMap,j=!!b.lightMap,ne=!!b.bumpMap,oe=!!b.normalMap,Oe=!!b.displacementMap,be=!!b.emissiveMap,De=!!b.metalnessMap,St=!!b.roughnessMap,et=b.anisotropy>0,D=b.clearcoat>0,C=b.dispersion>0,G=b.iridescence>0,Z=b.sheen>0,Q=b.transmission>0,$=et&&!!b.anisotropyMap,Ce=D&&!!b.clearcoatMap,le=D&&!!b.clearcoatNormalMap,Me=D&&!!b.clearcoatRoughnessMap,Se=G&&!!b.iridescenceMap,ie=G&&!!b.iridescenceThicknessMap,ge=Z&&!!b.sheenColorMap,fe=Z&&!!b.sheenRoughnessMap,_e=!!b.specularMap,ve=!!b.specularColorMap,Ge=!!b.specularIntensityMap,k=Q&&!!b.transmissionMap,ae=Q&&!!b.thicknessMap,pe=!!b.gradientMap,Te=!!b.alphaMap,se=b.alphaTest>0,K=!!b.alphaHash,Ae=!!b.extensions,ze=bi;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ze=n.toneMapping);let dt={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Ve,fragmentShader:We,defines:b.defines,customVertexShaderID:Le,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:he,batchingColor:he&&U._colorsTexture!==null,instancing:me,instancingColor:me&&U.instanceColor!==null,instancingMorph:me&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:xs,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:Qe,envMap:N,envMapMode:N&&P.mapping,envMapCubeUVHeight:F,aoMap:it,lightMap:j,bumpMap:ne,normalMap:oe,displacementMap:f&&Oe,emissiveMap:be,normalMapObjectSpace:oe&&b.normalMapType===Tf,normalMapTangentSpace:oe&&b.normalMapType===wf,metalnessMap:De,roughnessMap:St,anisotropy:et,anisotropyMap:$,clearcoat:D,clearcoatMap:Ce,clearcoatNormalMap:le,clearcoatRoughnessMap:Me,dispersion:C,iridescence:G,iridescenceMap:Se,iridescenceThicknessMap:ie,sheen:Z,sheenColorMap:ge,sheenRoughnessMap:fe,specularMap:_e,specularColorMap:ve,specularIntensityMap:Ge,transmission:Q,transmissionMap:k,thicknessMap:ae,gradientMap:pe,opaque:b.transparent===!1&&b.blending===Vi&&b.alphaToCoverage===!1,alphaMap:Te,alphaTest:se,alphaHash:K,combine:b.combine,mapUv:ke&&_(b.map.channel),aoMapUv:it&&_(b.aoMap.channel),lightMapUv:j&&_(b.lightMap.channel),bumpMapUv:ne&&_(b.bumpMap.channel),normalMapUv:oe&&_(b.normalMap.channel),displacementMapUv:Oe&&_(b.displacementMap.channel),emissiveMapUv:be&&_(b.emissiveMap.channel),metalnessMapUv:De&&_(b.metalnessMap.channel),roughnessMapUv:St&&_(b.roughnessMap.channel),anisotropyMapUv:$&&_(b.anisotropyMap.channel),clearcoatMapUv:Ce&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(b.sheenRoughnessMap.channel),specularMapUv:_e&&_(b.specularMap.channel),specularColorMapUv:ve&&_(b.specularColorMap.channel),specularIntensityMapUv:Ge&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:ae&&_(b.thicknessMap.channel),alphaMapUv:Te&&_(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(oe||et),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(ke||Te),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ee,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ce,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===at,decodeVideoTextureEmissive:be&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===at,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Lt,flipSided:b.side===Yt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ae&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&b.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function d(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let S=m[b.type],A;if(S){let L=ii[S];A=Ff.clone(L.uniforms)}else A=b.uniforms;return A}function M(b,S){let A;for(let L=0,U=h.length;L<U;L++){let I=h[L];if(I.cacheKey===S){A=I,++A.usedTimes;break}}return A===void 0&&(A=new Tx(n,S,b,r),h.push(A)),A}function w(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:T}}function Cx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Rx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function sd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p,f,u,m,_,g){let d=n[e];return d===void 0?(d={id:p.id,object:p,geometry:f,material:u,groupOrder:m,renderOrder:p.renderOrder,z:_,group:g},n[e]=d):(d.id=p.id,d.object=p,d.geometry=f,d.material=u,d.groupOrder=m,d.renderOrder=p.renderOrder,d.z=_,d.group=g),e++,d}function a(p,f,u,m,_,g){let d=o(p,f,u,m,_,g);u.transmission>0?i.push(d):u.transparent===!0?s.push(d):t.push(d)}function l(p,f,u,m,_,g){let d=o(p,f,u,m,_,g);u.transmission>0?i.unshift(d):u.transparent===!0?s.unshift(d):t.unshift(d)}function c(p,f){t.length>1&&t.sort(p||Rx),i.length>1&&i.sort(f||sd),s.length>1&&s.sort(f||sd)}function h(){for(let p=e,f=n.length;p<f;p++){let u=n[p];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Px(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new rd,n.set(i,[o])):s>=r.length?(o=new rd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ix(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ye};break;case"SpotLight":t={position:new V,direction:new V,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function Lx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Dx=0;function Ux(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Nx(n){let e=new Ix,t=Lx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new At,o=new At;function a(c){let h=0,p=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,m=0,_=0,g=0,d=0,x=0,y=0,v=0,M=0,w=0,E=0;c.sort(Ux);for(let b=0,S=c.length;b<S;b++){let A=c[b],L=A.color,U=A.intensity,I=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*U,p+=L.g*U,f+=L.b*U;else if(A.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(A.sh.coefficients[B],U);E++}else if(A.isDirectionalLight){let B=e.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let P=A.shadow,F=t.get(A);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,i.directionalShadow[u]=F,i.directionalShadowMap[u]=O,i.directionalShadowMatrix[u]=A.shadow.matrix,x++}i.directional[u]=B,u++}else if(A.isSpotLight){let B=e.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(L).multiplyScalar(U),B.distance=I,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,i.spot[_]=B;let P=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,P.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[_]=P.matrix,A.castShadow){let F=t.get(A);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=O,v++}_++}else if(A.isRectAreaLight){let B=e.get(A);B.color.copy(L).multiplyScalar(U),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=B,g++}else if(A.isPointLight){let B=e.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){let P=A.shadow,F=t.get(A);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,F.shadowCameraNear=P.camera.near,F.shadowCameraFar=P.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=A.shadow.matrix,y++}i.point[m]=B,m++}else if(A.isHemisphereLight){let B=e.get(A);B.skyColor.copy(A.color).multiplyScalar(U),B.groundColor.copy(A.groundColor).multiplyScalar(U),i.hemi[d]=B,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==u||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==g||T.hemiLength!==d||T.numDirectionalShadows!==x||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==M||T.numLightProbes!==E)&&(i.directional.length=u,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,T.directionalLength=u,T.pointLength=m,T.spotLength=_,T.rectAreaLength=g,T.hemiLength=d,T.numDirectionalShadows=x,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=M,T.numLightProbes=E,i.version=Dx++)}function l(c,h){let p=0,f=0,u=0,m=0,_=0,g=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){let y=c[d];if(y.isDirectionalLight){let v=i.directional[p];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(y.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function od(n){let e=new Nx(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new od(n),e.set(s,[a])):r>=o.length?(a=new od(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`;function kx(n,e,t){let i=new so,s=new Be,r=new Be,o=new pt,a=new ma({depthPacking:Sf}),l=new ga,c={},h=t.maxTextureSize,p={[Bn]:Yt,[Yt]:Bn,[Lt]:Lt},f=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Ox,fragmentShader:Bx}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new qt;m.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pl;let d=this.type;this.render=function(w,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),L=n.state;L.setBlending(yi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=d!==Qn&&this.type===Qn,I=d===Qn&&this.type!==Qn;for(let O=0,B=w.length;O<B;O++){let P=w[O],F=P.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let W=F.getFrameExtents();if(s.multiply(W),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,F.mapSize.y=r.y)),F.map===null||U===!0||I===!0){let ue=this.type!==Qn?{minFilter:$t,magFilter:$t}:{};F.map!==null&&F.map.dispose(),F.map=new En(s.x,s.y,ue),F.map.texture.name=P.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let te=F.getViewportCount();for(let ue=0;ue<te;ue++){let ce=F.getViewport(ue);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),L.viewport(o),F.updateMatrices(P,ue),i=F.getFrustum(),v(E,T,F.camera,P,this.type)}F.isPointLightShadow!==!0&&this.type===Qn&&x(F,T),F.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(b,S,A)};function x(w,E){let T=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new En(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,T,f,_,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,T,u,_,null)}function y(w,E,T,b){let S=null,A=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=T.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=S.uuid,U=E.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let O=I[U];O===void 0&&(O=S.clone(),I[U]=O,E.addEventListener("dispose",M)),S=O}if(S.visible=E.visible,S.wireframe=E.wireframe,b===Qn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:p[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=n.properties.get(S);L.light=T}return S}function v(w,E,T,b,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Qn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let U=e.update(w),I=w.material;if(Array.isArray(I)){let O=U.groups;for(let B=0,P=O.length;B<P;B++){let F=O[B],W=I[F.materialIndex];if(W&&W.visible){let te=y(w,W,b,S);w.onBeforeShadow(n,w,E,T,U,te,F),n.renderBufferDirect(T,null,U,te,w,F),w.onAfterShadow(n,w,E,T,U,te,F)}}}else if(I.visible){let O=y(w,I,b,S);w.onBeforeShadow(n,w,E,T,U,O,null),n.renderBufferDirect(T,null,U,O,w,null),w.onAfterShadow(n,w,E,T,U,O,null)}}let L=w.children;for(let U=0,I=L.length;U<I;U++)v(L[U],E,T,b,S)}function M(w){w.target.removeEventListener("dispose",M);for(let T in c){let b=c[T],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var zx={[Aa]:Ca,[Ra]:La,[Pa]:Da,[gs]:Ia,[Ca]:Aa,[La]:Ra,[Da]:Pa,[Ia]:gs};function Vx(n,e){function t(){let k=!1,ae=new pt,pe=null,Te=new pt(0,0,0,0);return{setMask:function(se){pe!==se&&!k&&(n.colorMask(se,se,se,se),pe=se)},setLocked:function(se){k=se},setClear:function(se,K,Ae,ze,dt){dt===!0&&(se*=ze,K*=ze,Ae*=ze),ae.set(se,K,Ae,ze),Te.equals(ae)===!1&&(n.clearColor(se,K,Ae,ze),Te.copy(ae))},reset:function(){k=!1,pe=null,Te.set(-1,0,0,0)}}}function i(){let k=!1,ae=!1,pe=null,Te=null,se=null;return{setReversed:function(K){if(ae!==K){let Ae=e.get("EXT_clip_control");K?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ae=K;let ze=se;se=null,this.setClear(ze)}},getReversed:function(){return ae},setTest:function(K){K?J(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(K){pe!==K&&!k&&(n.depthMask(K),pe=K)},setFunc:function(K){if(ae&&(K=zx[K]),Te!==K){switch(K){case Aa:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case gs:n.depthFunc(n.LEQUAL);break;case Pa:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=K}},setLocked:function(K){k=K},setClear:function(K){se!==K&&(ae&&(K=1-K),n.clearDepth(K),se=K)},reset:function(){k=!1,pe=null,Te=null,se=null,ae=!1}}}function s(){let k=!1,ae=null,pe=null,Te=null,se=null,K=null,Ae=null,ze=null,dt=null;return{setTest:function(rt){k||(rt?J(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(rt){ae!==rt&&!k&&(n.stencilMask(rt),ae=rt)},setFunc:function(rt,oi,Jn){(pe!==rt||Te!==oi||se!==Jn)&&(n.stencilFunc(rt,oi,Jn),pe=rt,Te=oi,se=Jn)},setOp:function(rt,oi,Jn){(K!==rt||Ae!==oi||ze!==Jn)&&(n.stencilOp(rt,oi,Jn),K=rt,Ae=oi,ze=Jn)},setLocked:function(rt){k=rt},setClear:function(rt){dt!==rt&&(n.clearStencil(rt),dt=rt)},reset:function(){k=!1,ae=null,pe=null,Te=null,se=null,K=null,Ae=null,ze=null,dt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},p={},f=new WeakMap,u=[],m=null,_=!1,g=null,d=null,x=null,y=null,v=null,M=null,w=null,E=new Ye(0,0,0),T=0,b=!1,S=null,A=null,L=null,U=null,I=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,P=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=P>=1):F.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=P>=2);let W=null,te={},ue=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),Ve=new pt().fromArray(ue),We=new pt().fromArray(ce);function Le(k,ae,pe,Te){let se=new Uint8Array(4),K=n.createTexture();n.bindTexture(k,K),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<pe;Ae++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(ae+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return K}let Y={};Y[n.TEXTURE_2D]=Le(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(gs),ne(!1),oe(Rl),J(n.CULL_FACE),it(yi);function J(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function ee(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function me(k,ae){return p[k]!==ae?(n.bindFramebuffer(k,ae),p[k]=ae,k===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=ae),k===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function he(k,ae){let pe=u,Te=!1;if(k){pe=f.get(ae),pe===void 0&&(pe=[],f.set(ae,pe));let se=k.textures;if(pe.length!==se.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let K=0,Ae=se.length;K<Ae;K++)pe[K]=n.COLOR_ATTACHMENT0+K;pe.length=se.length,Te=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Te=!0);Te&&n.drawBuffers(pe)}function ke(k){return m!==k?(n.useProgram(k),m=k,!0):!1}let Qe={[Hi]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[Ju]:n.FUNC_REVERSE_SUBTRACT};Qe[$u]=n.MIN,Qe[ju]=n.MAX;let N={[Ku]:n.ZERO,[Qu]:n.ONE,[ef]:n.SRC_COLOR,[sa]:n.SRC_ALPHA,[af]:n.SRC_ALPHA_SATURATE,[rf]:n.DST_COLOR,[nf]:n.DST_ALPHA,[tf]:n.ONE_MINUS_SRC_COLOR,[ra]:n.ONE_MINUS_SRC_ALPHA,[of]:n.ONE_MINUS_DST_COLOR,[sf]:n.ONE_MINUS_DST_ALPHA,[cf]:n.CONSTANT_COLOR,[lf]:n.ONE_MINUS_CONSTANT_COLOR,[hf]:n.CONSTANT_ALPHA,[uf]:n.ONE_MINUS_CONSTANT_ALPHA};function it(k,ae,pe,Te,se,K,Ae,ze,dt,rt){if(k===yi){_===!0&&(ee(n.BLEND),_=!1);return}if(_===!1&&(J(n.BLEND),_=!0),k!==Yu){if(k!==g||rt!==b){if((d!==Hi||v!==Hi)&&(n.blendEquation(n.FUNC_ADD),d=Hi,v=Hi),rt)switch(k){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFunc(n.ONE,n.ONE);break;case Il:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ll:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Il:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}x=null,y=null,M=null,w=null,E.set(0,0,0),T=0,g=k,b=rt}return}se=se||ae,K=K||pe,Ae=Ae||Te,(ae!==d||se!==v)&&(n.blendEquationSeparate(Qe[ae],Qe[se]),d=ae,v=se),(pe!==x||Te!==y||K!==M||Ae!==w)&&(n.blendFuncSeparate(N[pe],N[Te],N[K],N[Ae]),x=pe,y=Te,M=K,w=Ae),(ze.equals(E)===!1||dt!==T)&&(n.blendColor(ze.r,ze.g,ze.b,dt),E.copy(ze),T=dt),g=k,b=!1}function j(k,ae){k.side===Lt?ee(n.CULL_FACE):J(n.CULL_FACE);let pe=k.side===Yt;ae&&(pe=!pe),ne(pe),k.blending===Vi&&k.transparent===!1?it(yi):it(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Te=k.stencilWrite;a.setTest(Te),Te&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),be(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function oe(k){k!==Wu?(J(n.CULL_FACE),k!==A&&(k===Rl?n.cullFace(n.BACK):k===Xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),A=k}function Oe(k){k!==L&&(B&&n.lineWidth(k),L=k)}function be(k,ae,pe){k?(J(n.POLYGON_OFFSET_FILL),(U!==ae||I!==pe)&&(n.polygonOffset(ae,pe),U=ae,I=pe)):ee(n.POLYGON_OFFSET_FILL)}function De(k){k?J(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function St(k){k===void 0&&(k=n.TEXTURE0+O-1),W!==k&&(n.activeTexture(k),W=k)}function et(k,ae,pe){pe===void 0&&(W===null?pe=n.TEXTURE0+O-1:pe=W);let Te=te[pe];Te===void 0&&(Te={type:void 0,texture:void 0},te[pe]=Te),(Te.type!==k||Te.texture!==ae)&&(W!==pe&&(n.activeTexture(pe),W=pe),n.bindTexture(k,ae||Y[k]),Te.type=k,Te.texture=ae)}function D(){let k=te[W];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(k){Ve.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Ve.copy(k))}function fe(k){We.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),We.copy(k))}function _e(k,ae){let pe=c.get(ae);pe===void 0&&(pe=new WeakMap,c.set(ae,pe));let Te=pe.get(k);Te===void 0&&(Te=n.getUniformBlockIndex(ae,k.name),pe.set(k,Te))}function ve(k,ae){let Te=c.get(ae).get(k);l.get(ae)!==Te&&(n.uniformBlockBinding(ae,Te,k.__bindingPointIndex),l.set(ae,Te))}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},W=null,te={},p={},f=new WeakMap,u=[],m=null,_=!1,g=null,d=null,x=null,y=null,v=null,M=null,w=null,E=new Ye(0,0,0),T=0,b=!1,S=null,A=null,L=null,U=null,I=null,Ve.set(0,0,n.canvas.width,n.canvas.height),We.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ee,bindFramebuffer:me,drawBuffers:he,useProgram:ke,setBlending:it,setMaterial:j,setFlipSided:ne,setCullFace:oe,setLineWidth:Oe,setPolygonOffset:be,setScissorTest:De,activeTexture:St,bindTexture:et,unbindTexture:D,compressedTexImage2D:C,compressedTexImage3D:G,texImage2D:Se,texImage3D:ie,updateUBOMapping:_e,uniformBlockBinding:ve,texStorage2D:le,texStorage3D:Me,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:$,compressedTexSubImage3D:Ce,scissor:ge,viewport:fe,reset:Ge}}function Hx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,p,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,C){return u?new OffscreenCanvas(D,C):jr("canvas")}function _(D,C,G){let Z=1,Q=et(D);if((Q.width>G||Q.height>G)&&(Z=G/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let $=Math.floor(Z*Q.width),Ce=Math.floor(Z*Q.height);p===void 0&&(p=m($,Ce));let le=C?m($,Ce):p;return le.width=$,le.height=Ce,le.getContext("2d").drawImage(D,0,0,$,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Ce+")."),le}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function g(D){return D.generateMipmaps}function d(D){n.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,C,G,Z,Q=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $=C;if(C===n.RED&&(G===n.FLOAT&&($=n.R32F),G===n.HALF_FLOAT&&($=n.R16F),G===n.UNSIGNED_BYTE&&($=n.R8)),C===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.R8UI),G===n.UNSIGNED_SHORT&&($=n.R16UI),G===n.UNSIGNED_INT&&($=n.R32UI),G===n.BYTE&&($=n.R8I),G===n.SHORT&&($=n.R16I),G===n.INT&&($=n.R32I)),C===n.RG&&(G===n.FLOAT&&($=n.RG32F),G===n.HALF_FLOAT&&($=n.RG16F),G===n.UNSIGNED_BYTE&&($=n.RG8)),C===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RG8UI),G===n.UNSIGNED_SHORT&&($=n.RG16UI),G===n.UNSIGNED_INT&&($=n.RG32UI),G===n.BYTE&&($=n.RG8I),G===n.SHORT&&($=n.RG16I),G===n.INT&&($=n.RG32I)),C===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGB8UI),G===n.UNSIGNED_SHORT&&($=n.RGB16UI),G===n.UNSIGNED_INT&&($=n.RGB32UI),G===n.BYTE&&($=n.RGB8I),G===n.SHORT&&($=n.RGB16I),G===n.INT&&($=n.RGB32I)),C===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGBA8UI),G===n.UNSIGNED_SHORT&&($=n.RGBA16UI),G===n.UNSIGNED_INT&&($=n.RGBA32UI),G===n.BYTE&&($=n.RGBA8I),G===n.SHORT&&($=n.RGBA16I),G===n.INT&&($=n.RGBA32I)),C===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),C===n.RGBA){let Ce=Q?Jr:tt.getTransfer(Z);G===n.FLOAT&&($=n.RGBA32F),G===n.HALF_FLOAT&&($=n.RGBA16F),G===n.UNSIGNED_BYTE&&($=Ce===at?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(D,C){let G;return D?C===null||C===Ji||C===mr?G=n.DEPTH24_STENCIL8:C===ni?G=n.DEPTH32F_STENCIL8:C===dr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ji||C===mr?G=n.DEPTH_COMPONENT24:C===ni?G=n.DEPTH_COMPONENT32F:C===dr&&(G=n.DEPTH_COMPONENT16),G}function M(D,C){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==$t&&D.minFilter!==Xt?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function w(D){let C=D.target;C.removeEventListener("dispose",w),T(C),C.isVideoTexture&&h.delete(C)}function E(D){let C=D.target;C.removeEventListener("dispose",E),S(C)}function T(D){let C=i.get(D);if(C.__webglInit===void 0)return;let G=D.source,Z=f.get(G);if(Z){let Q=Z[C.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(D),Object.keys(Z).length===0&&f.delete(G)}i.remove(D)}function b(D){let C=i.get(D);n.deleteTexture(C.__webglTexture);let G=D.source,Z=f.get(G);delete Z[C.__cacheKey],o.memory.textures--}function S(D){let C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(C.__webglFramebuffer[Z]))for(let Q=0;Q<C.__webglFramebuffer[Z].length;Q++)n.deleteFramebuffer(C.__webglFramebuffer[Z][Q]);else n.deleteFramebuffer(C.__webglFramebuffer[Z]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[Z])}else{if(Array.isArray(C.__webglFramebuffer))for(let Z=0;Z<C.__webglFramebuffer.length;Z++)n.deleteFramebuffer(C.__webglFramebuffer[Z]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Z=0;Z<C.__webglColorRenderbuffer.length;Z++)C.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[Z]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let G=D.textures;for(let Z=0,Q=G.length;Z<Q;Z++){let $=i.get(G[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(G[Z])}i.remove(D)}let A=0;function L(){A=0}function U(){let D=A;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),A+=1,D}function I(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function O(D,C){let G=i.get(D);if(D.isVideoTexture&&De(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,D,C);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+C)}function B(D,C){let G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Y(G,D,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+C)}function P(D,C){let G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Y(G,D,C);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+C)}function F(D,C){let G=i.get(D);if(D.version>0&&G.__version!==D.version){J(G,D,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+C)}let W={[sr]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[oa]:n.MIRRORED_REPEAT},te={[$t]:n.NEAREST,[bf]:n.NEAREST_MIPMAP_NEAREST,[ho]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[Fa]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},ue={[Ef]:n.NEVER,[Lf]:n.ALWAYS,[Af]:n.LESS,[Gl]:n.LEQUAL,[Cf]:n.EQUAL,[If]:n.GEQUAL,[Rf]:n.GREATER,[Pf]:n.NOTEQUAL};function ce(D,C){if(C.type===ni&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Xt||C.magFilter===Fa||C.magFilter===ho||C.magFilter===Zi||C.minFilter===Xt||C.minFilter===Fa||C.minFilter===ho||C.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,W[C.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,W[C.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,W[C.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,te[C.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,te[C.minFilter]),C.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ue[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===$t||C.minFilter!==ho&&C.minFilter!==Zi||C.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ve(D,C){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",w));let Z=C.source,Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));let $=I(C);if($!==D.__cacheKey){Q[$]===void 0&&(Q[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Q[$].usedTimes++;let Ce=Q[D.__cacheKey];Ce!==void 0&&(Q[D.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(C)),D.__cacheKey=$,D.__webglTexture=Q[$].texture}return G}function We(D,C,G){return Math.floor(Math.floor(D/G)/C)}function Le(D,C,G,Z){let $=D.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,G,Z,C.data);else{$.sort((ie,ge)=>ie.start-ge.start);let Ce=0;for(let ie=1;ie<$.length;ie++){let ge=$[Ce],fe=$[ie],_e=ge.start+ge.count,ve=We(fe.start,C.width,4),Ge=We(ge.start,C.width,4);fe.start<=_e+1&&ve===Ge&&We(fe.start+fe.count-1,C.width,4)===ve?ge.count=Math.max(ge.count,fe.start+fe.count-ge.start):(++Ce,$[Ce]=fe)}$.length=Ce+1;let le=n.getParameter(n.UNPACK_ROW_LENGTH),Me=n.getParameter(n.UNPACK_SKIP_PIXELS),Se=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ie=0,ge=$.length;ie<ge;ie++){let fe=$[ie],_e=Math.floor(fe.start/4),ve=Math.ceil(fe.count/4),Ge=_e%C.width,k=Math.floor(_e/C.width),ae=ve,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,Ge,k,ae,pe,G,Z,C.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function Y(D,C,G){let Z=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Z=n.TEXTURE_3D);let Q=Ve(D,C),$=C.source;t.bindTexture(Z,D.__webglTexture,n.TEXTURE0+G);let Ce=i.get($);if($.version!==Ce.__version||Q===!0){t.activeTexture(n.TEXTURE0+G);let le=tt.getPrimaries(tt.workingColorSpace),Me=C.colorSpace===Mi?null:tt.getPrimaries(C.colorSpace),Se=C.colorSpace===Mi||le===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ie=_(C.image,!1,s.maxTextureSize);ie=St(C,ie);let ge=r.convert(C.format,C.colorSpace),fe=r.convert(C.type),_e=y(C.internalFormat,ge,fe,C.colorSpace,C.isVideoTexture);ce(Z,C);let ve,Ge=C.mipmaps,k=C.isVideoTexture!==!0,ae=Ce.__version===void 0||Q===!0,pe=$.dataReady,Te=M(C,ie);if(C.isDepthTexture)_e=v(C.format===gr,C.type),ae&&(k?t.texStorage2D(n.TEXTURE_2D,1,_e,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,_e,ie.width,ie.height,0,ge,fe,null));else if(C.isDataTexture)if(Ge.length>0){k&&ae&&t.texStorage2D(n.TEXTURE_2D,Te,_e,Ge[0].width,Ge[0].height);for(let se=0,K=Ge.length;se<K;se++)ve=Ge[se],k?pe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ve.width,ve.height,ge,fe,ve.data):t.texImage2D(n.TEXTURE_2D,se,_e,ve.width,ve.height,0,ge,fe,ve.data);C.generateMipmaps=!1}else k?(ae&&t.texStorage2D(n.TEXTURE_2D,Te,_e,ie.width,ie.height),pe&&Le(C,ie,ge,fe)):t.texImage2D(n.TEXTURE_2D,0,_e,ie.width,ie.height,0,ge,fe,ie.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){k&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,_e,Ge[0].width,Ge[0].height,ie.depth);for(let se=0,K=Ge.length;se<K;se++)if(ve=Ge[se],C.format!==Cn)if(ge!==null)if(k){if(pe)if(C.layerUpdates.size>0){let Ae=jl(ve.width,ve.height,C.format,C.type);for(let ze of C.layerUpdates){let dt=ve.data.subarray(ze*Ae/ve.data.BYTES_PER_ELEMENT,(ze+1)*Ae/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ze,ve.width,ve.height,1,ge,dt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ve.width,ve.height,ie.depth,ge,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,_e,ve.width,ve.height,ie.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,ve.width,ve.height,ie.depth,ge,fe,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,_e,ve.width,ve.height,ie.depth,0,ge,fe,ve.data)}else{k&&ae&&t.texStorage2D(n.TEXTURE_2D,Te,_e,Ge[0].width,Ge[0].height);for(let se=0,K=Ge.length;se<K;se++)ve=Ge[se],C.format!==Cn?ge!==null?k?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,ve.width,ve.height,ge,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,se,_e,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?pe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ve.width,ve.height,ge,fe,ve.data):t.texImage2D(n.TEXTURE_2D,se,_e,ve.width,ve.height,0,ge,fe,ve.data)}else if(C.isDataArrayTexture)if(k){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,_e,ie.width,ie.height,ie.depth),pe)if(C.layerUpdates.size>0){let se=jl(ie.width,ie.height,C.format,C.type);for(let K of C.layerUpdates){let Ae=ie.data.subarray(K*se/ie.data.BYTES_PER_ELEMENT,(K+1)*se/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,ge,fe,Ae)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,fe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,_e,ie.width,ie.height,ie.depth,0,ge,fe,ie.data);else if(C.isData3DTexture)k?(ae&&t.texStorage3D(n.TEXTURE_3D,Te,_e,ie.width,ie.height,ie.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,fe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,_e,ie.width,ie.height,ie.depth,0,ge,fe,ie.data);else if(C.isFramebufferTexture){if(ae)if(k)t.texStorage2D(n.TEXTURE_2D,Te,_e,ie.width,ie.height);else{let se=ie.width,K=ie.height;for(let Ae=0;Ae<Te;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,_e,se,K,0,ge,fe,null),se>>=1,K>>=1}}else if(Ge.length>0){if(k&&ae){let se=et(Ge[0]);t.texStorage2D(n.TEXTURE_2D,Te,_e,se.width,se.height)}for(let se=0,K=Ge.length;se<K;se++)ve=Ge[se],k?pe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ge,fe,ve):t.texImage2D(n.TEXTURE_2D,se,_e,ge,fe,ve);C.generateMipmaps=!1}else if(k){if(ae){let se=et(ie);t.texStorage2D(n.TEXTURE_2D,Te,_e,se.width,se.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,fe,ie)}else t.texImage2D(n.TEXTURE_2D,0,_e,ge,fe,ie);g(C)&&d(Z),Ce.__version=$.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function J(D,C,G){if(C.image.length!==6)return;let Z=Ve(D,C),Q=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);let $=i.get(Q);if(Q.version!==$.__version||Z===!0){t.activeTexture(n.TEXTURE0+G);let Ce=tt.getPrimaries(tt.workingColorSpace),le=C.colorSpace===Mi?null:tt.getPrimaries(C.colorSpace),Me=C.colorSpace===Mi||Ce===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Se=C.isCompressedTexture||C.image[0].isCompressedTexture,ie=C.image[0]&&C.image[0].isDataTexture,ge=[];for(let K=0;K<6;K++)!Se&&!ie?ge[K]=_(C.image[K],!0,s.maxCubemapSize):ge[K]=ie?C.image[K].image:C.image[K],ge[K]=St(C,ge[K]);let fe=ge[0],_e=r.convert(C.format,C.colorSpace),ve=r.convert(C.type),Ge=y(C.internalFormat,_e,ve,C.colorSpace),k=C.isVideoTexture!==!0,ae=$.__version===void 0||Z===!0,pe=Q.dataReady,Te=M(C,fe);ce(n.TEXTURE_CUBE_MAP,C);let se;if(Se){k&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ge,fe.width,fe.height);for(let K=0;K<6;K++){se=ge[K].mipmaps;for(let Ae=0;Ae<se.length;Ae++){let ze=se[Ae];C.format!==Cn?_e!==null?k?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae,0,0,ze.width,ze.height,_e,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae,Ge,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae,0,0,ze.width,ze.height,_e,ve,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae,Ge,ze.width,ze.height,0,_e,ve,ze.data)}}}else{if(se=C.mipmaps,k&&ae){se.length>0&&Te++;let K=et(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ge,K.width,K.height)}for(let K=0;K<6;K++)if(ie){k?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ge[K].width,ge[K].height,_e,ve,ge[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,ge[K].width,ge[K].height,0,_e,ve,ge[K].data);for(let Ae=0;Ae<se.length;Ae++){let dt=se[Ae].image[K].image;k?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae+1,0,0,dt.width,dt.height,_e,ve,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae+1,Ge,dt.width,dt.height,0,_e,ve,dt.data)}}else{k?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,_e,ve,ge[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,_e,ve,ge[K]);for(let Ae=0;Ae<se.length;Ae++){let ze=se[Ae];k?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae+1,0,0,_e,ve,ze.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae+1,Ge,_e,ve,ze.image[K])}}}g(C)&&d(n.TEXTURE_CUBE_MAP),$.__version=Q.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ee(D,C,G,Z,Q,$){let Ce=r.convert(G.format,G.colorSpace),le=r.convert(G.type),Me=y(G.internalFormat,Ce,le,G.colorSpace),Se=i.get(C),ie=i.get(G);if(ie.__renderTarget=C,!Se.__hasExternalTextures){let ge=Math.max(1,C.width>>$),fe=Math.max(1,C.height>>$);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,Me,ge,fe,C.depth,0,Ce,le,null):t.texImage2D(Q,$,Me,ge,fe,0,Ce,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),be(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,Q,ie.__webglTexture,0,Oe(C)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,Q,ie.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(D,C,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),C.depthBuffer){let Z=C.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,$=v(C.stencilBuffer,Q),Ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=Oe(C);be(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,$,C.width,C.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,$,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,$,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,D)}else{let Z=C.textures;for(let Q=0;Q<Z.length;Q++){let $=Z[Q],Ce=r.convert($.format,$.colorSpace),le=r.convert($.type),Me=y($.internalFormat,Ce,le,$.colorSpace),Se=Oe(C);G&&be(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,Me,C.width,C.height):be(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,Me,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Me,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(C.depthTexture);Z.__renderTarget=C,(!Z.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),O(C.depthTexture,0);let Q=Z.__webglTexture,$=Oe(C);if(C.depthTexture.format===rr)be(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(C.depthTexture.format===gr)be(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ke(D){let C=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let Z=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Z){let Q=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),C.__depthDisposeCallback=Q}C.__boundDepthTexture=Z}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Z=D.texture.mipmaps;Z&&Z.length>0?he(C.__webglFramebuffer[0],D):he(C.__webglFramebuffer,D)}else if(G){C.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Z]),C.__webglDepthbuffer[Z]===void 0)C.__webglDepthbuffer[Z]=n.createRenderbuffer(),me(C.__webglDepthbuffer[Z],D,!1);else{let Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}else{let Z=D.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),me(C.__webglDepthbuffer,D,!1);else{let Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(D,C,G){let Z=i.get(D);C!==void 0&&ee(Z.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&ke(D)}function N(D){let C=D.texture,G=i.get(D),Z=i.get(C);D.addEventListener("dispose",E);let Q=D.textures,$=D.isWebGLCubeRenderTarget===!0,Ce=Q.length>1;if(Ce||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=C.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let le=0;le<6;le++)if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer[le]=[];for(let Me=0;Me<C.mipmaps.length;Me++)G.__webglFramebuffer[le][Me]=n.createFramebuffer()}else G.__webglFramebuffer[le]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer=[];for(let le=0;le<C.mipmaps.length;le++)G.__webglFramebuffer[le]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let le=0,Me=Q.length;le<Me;le++){let Se=i.get(Q[le]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&be(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){let Me=Q[le];G.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[le]);let Se=r.convert(Me.format,Me.colorSpace),ie=r.convert(Me.type),ge=y(Me.internalFormat,Se,ie,Me.colorSpace,D.isXRRenderTarget===!0),fe=Oe(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,ge,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,G.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),me(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ce(n.TEXTURE_CUBE_MAP,C);for(let le=0;le<6;le++)if(C.mipmaps&&C.mipmaps.length>0)for(let Me=0;Me<C.mipmaps.length;Me++)ee(G.__webglFramebuffer[le][Me],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me);else ee(G.__webglFramebuffer[le],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);g(C)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let le=0,Me=Q.length;le<Me;le++){let Se=Q[le],ie=i.get(Se),ge=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ge=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,ie.__webglTexture),ce(ge,Se),ee(G.__webglFramebuffer,D,Se,n.COLOR_ATTACHMENT0+le,ge,0),g(Se)&&d(ge)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(le=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),ce(le,C),C.mipmaps&&C.mipmaps.length>0)for(let Me=0;Me<C.mipmaps.length;Me++)ee(G.__webglFramebuffer[Me],D,C,n.COLOR_ATTACHMENT0,le,Me);else ee(G.__webglFramebuffer,D,C,n.COLOR_ATTACHMENT0,le,0);g(C)&&d(le),t.unbindTexture()}D.depthBuffer&&ke(D)}function it(D){let C=D.textures;for(let G=0,Z=C.length;G<Z;G++){let Q=C[G];if(g(Q)){let $=x(D),Ce=i.get(Q).__webglTexture;t.bindTexture($,Ce),d($),t.unbindTexture()}}}let j=[],ne=[];function oe(D){if(D.samples>0){if(be(D)===!1){let C=D.textures,G=D.width,Z=D.height,Q=n.COLOR_BUFFER_BIT,$=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(D),le=C.length>1;if(le)for(let Se=0;Se<C.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Me=D.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Se=0;Se<C.length;Se++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Se]);let ie=i.get(C[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,Q,n.NEAREST),l===!0&&(j.length=0,ne.length=0,j.push(n.COLOR_ATTACHMENT0+Se),D.depthBuffer&&D.resolveDepthBuffer===!1&&(j.push($),ne.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Se=0;Se<C.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Se]);let ie=i.get(C[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let C=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Oe(D){return Math.min(s.maxSamples,D.samples)}function be(D){let C=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function De(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function St(D,C){let G=D.colorSpace,Z=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==xs&&G!==Mi&&(tt.getTransfer(G)===at?(Z!==Cn||Q!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),C}function et(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=P,this.setTextureCube=F,this.rebindTextures=Qe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=be}function Gx(n,e){function t(i,s=Mi){let r,o=tt.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Ba)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ol)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nl)return n.BYTE;if(i===Fl)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===Oa)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===pr)return n.HALF_FLOAT;if(i===kl)return n.ALPHA;if(i===zl)return n.RGB;if(i===Cn)return n.RGBA;if(i===rr)return n.DEPTH_COMPONENT;if(i===gr)return n.DEPTH_STENCIL;if(i===Vl)return n.RED;if(i===za)return n.RED_INTEGER;if(i===Hl)return n.RG;if(i===Va)return n.RG_INTEGER;if(i===Ha)return n.RGBA_INTEGER;if(i===uo||i===fo||i===po||i===mo)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ga||i===Wa||i===Xa||i===qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ya||i===Za||i===Ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ya||i===Za)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ja)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$a||i===ja||i===Ka||i===Qa||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===cc||i===lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$a)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ja)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lc)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hc||i===uc||i===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hc)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ct({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new It(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends gi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,f=null,u=null,m=null,_=typeof XRWebGLBinding<"u",g=new hh,d={},x=t.getContextAttributes(),y=null,v=null,M=[],w=[],E=new Be,T=null,b=new cn;b.viewport=new pt;let S=new cn;S.viewport=new pt;let A=[b,S],L=new Ea,U=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=M[Y];return J===void 0&&(J=new ur,M[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=M[Y];return J===void 0&&(J=new ur,M[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=M[Y];return J===void 0&&(J=new ur,M[Y]=J),J.getHandSpace()};function O(Y){let J=w.indexOf(Y.inputSource);if(J===-1)return;let ee=M[J];ee!==void 0&&(ee.update(Y.inputSource,Y.frame,c||o),ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",P);for(let Y=0;Y<M.length;Y++){let J=w[Y];J!==null&&(w[Y]=null,M[Y].disconnect(J))}U=null,I=null,g.reset();for(let Y in d)delete d[Y];e.setRenderTarget(y),u=null,f=null,p=null,s=null,v=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,me=null,he=null;x.depth&&(he=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?gr:rr,me=x.stencil?mr:Ji);let ke={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new En(f.textureWidth,f.textureHeight,{format:Cn,type:ti,depthTexture:new ro(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new En(u.framebufferWidth,u.framebufferHeight,{format:Cn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(Y){for(let J=0;J<Y.removed.length;J++){let ee=Y.removed[J],me=w.indexOf(ee);me>=0&&(w[me]=null,M[me].disconnect(ee))}for(let J=0;J<Y.added.length;J++){let ee=Y.added[J],me=w.indexOf(ee);if(me===-1){for(let ke=0;ke<M.length;ke++)if(ke>=w.length){w.push(ee),me=ke;break}else if(w[ke]===null){w[ke]=ee,me=ke;break}if(me===-1)break}let he=M[me];he&&he.connect(ee)}}let F=new V,W=new V;function te(Y,J,ee){F.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(ee.matrixWorld);let me=F.distanceTo(W),he=J.projectionMatrix.elements,ke=ee.projectionMatrix.elements,Qe=he[14]/(he[10]-1),N=he[14]/(he[10]+1),it=(he[9]+1)/he[5],j=(he[9]-1)/he[5],ne=(he[8]-1)/he[0],oe=(ke[8]+1)/ke[0],Oe=Qe*ne,be=Qe*oe,De=me/(-ne+oe),St=De*-ne;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(St),Y.translateZ(De),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),he[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let et=Qe+De,D=N+De,C=Oe-St,G=be+(me-St),Z=it*N/D*et,Q=j*N/D*et;Y.projectionMatrix.makePerspective(C,G,Z,Q,et,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ue(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,ee=Y.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),L.near=S.near=b.near=J,L.far=S.far=b.far=ee,(U!==L.near||I!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,I=L.far),L.layers.mask=Y.layers.mask|6,b.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;let me=Y.parent,he=L.cameras;ue(L,me);for(let ke=0;ke<he.length;ke++)ue(he[ke],me);he.length===2?te(L,b,S):L.projectionMatrix.copy(b.projectionMatrix),ce(Y,L,me)};function ce(Y,J,ee){ee===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=or*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return d[Y]};let Ve=null;function We(Y,J){if(h=J.getViewerPose(c||o),m=J,h!==null){let ee=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let me=!1;ee.length!==L.cameras.length&&(L.cameras.length=0,me=!0);for(let N=0;N<ee.length;N++){let it=ee[N],j=null;if(u!==null)j=u.getViewport(it);else{let oe=p.getViewSubImage(f,it);j=oe.viewport,N===0&&(e.setRenderTargetTextures(v,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(v))}let ne=A[N];ne===void 0&&(ne=new cn,ne.layers.enable(N),ne.viewport=new pt,A[N]=ne),ne.matrix.fromArray(it.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(it.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(j.x,j.y,j.width,j.height),N===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),me===!0&&L.cameras.push(ne)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let N=p.getDepthInformation(ee[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let N=0;N<ee.length;N++){let it=ee[N].camera;if(it){let j=d[it];j||(j=new oo,d[it]=j);let ne=p.getCameraImage(it);j.sourceTexture=ne}}}}for(let ee=0;ee<M.length;ee++){let me=w[ee],he=M[ee];me!==null&&he!==void 0&&he.update(me,J,c||o)}Ve&&Ve(Y,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}let Le=new ad;Le.setAnimationLoop(We),this.setAnimationLoop=function(Y){Ve=Y},this.dispose=function(){}}},Es=new Kn,qx=new At;function Yx(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Zl(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),p(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&u(g,d,v)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,x,y):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Yt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Yt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=e.get(d),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,Es.copy(v),Es.x*=-1,Es.y*=-1,Es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),g.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(Es)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,x,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=y*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function p(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function u(g,d,x){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){let x=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zx(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let v=y.program;i.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(m(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",g));let M=y.program;i.updateUBOMapping(x,M);let w=e.render.frame;r[x.id]!==w&&(f(x),r[x.id]=w)}function h(x){let y=p();x.__bindingPointIndex=y;let v=n.createBuffer(),M=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function p(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let y=s[x.id],v=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,E=v.length;w<E;w++){let T=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,S=T.length;b<S;b++){let A=T[b];if(u(A,w,b,M)===!0){let L=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],I=0;for(let O=0;O<U.length;O++){let B=U[O],P=_(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,L+I,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,I),I+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,y,v,M){let w=x.value,E=y+"_"+v;if(M[E]===void 0)return typeof w=="number"||typeof w=="boolean"?M[E]=w:M[E]=w.clone(),!0;{let T=M[E];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return M[E]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(x){let y=x.uniforms,v=0,M=16;for(let E=0,T=y.length;E<T;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,A=b.length;S<A;S++){let L=b[S],U=Array.isArray(L.value)?L.value:[L.value];for(let I=0,O=U.length;I<O;I++){let B=U[I],P=_(B),F=v%M,W=F%P.boundary,te=F+W;v+=W,te!==0&&M-te<P.storage&&(v+=M-te),L.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=P.storage}}}let w=v%M;return w>0&&(v+=M-w),x.__size=v,x.__cache={},this}function _(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){let y=x.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var bc=class{constructor(e={}){let{canvas:t=Df(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,d=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=Wt;let w=0,E=0,T=null,b=-1,S=null,A=new pt,L=new pt,U=null,I=new Ye(0),O=0,B=t.width,P=t.height,F=1,W=null,te=null,ue=new pt(0,0,B,P),ce=new pt(0,0,B,P),Ve=!1,We=new so,Le=!1,Y=!1,J=new At,ee=new V,me=new pt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Qe(){return T===null?F:1}let N=i;function it(R,z){return t.getContext(R,z)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",se,!1),N===null){let z="webgl2";if(N=it(z,R),N===null)throw it(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let j,ne,oe,Oe,be,De,St,et,D,C,G,Z,Q,$,Ce,le,Me,Se,ie,ge,fe,_e,ve,Ge;function k(){j=new f1(N),j.init(),_e=new Gx(N,j),ne=new r1(N,j,e,_e),oe=new Vx(N,j),ne.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),Oe=new m1(N),be=new Cx,De=new Hx(N,j,oe,be,ne,_e,Oe),St=new a1(v),et=new u1(v),D=new bm(N),ve=new i1(N,D),C=new d1(N,D,Oe,ve),G=new x1(N,C,D,Oe),ie=new g1(N,ne,De),le=new o1(be),Z=new Ax(v,St,et,j,ne,ve,le),Q=new Yx(v,be),$=new Px,Ce=new Fx(j),Se=new n1(v,St,et,oe,G,u,l),Me=new kx(v,G,ne),Ge=new Zx(N,Oe,ne,oe),ge=new s1(N,j,Oe),fe=new p1(N,j,Oe),Oe.programs=Z.programs,v.capabilities=ne,v.extensions=j,v.properties=be,v.renderLists=$,v.shadowMap=Me,v.state=oe,v.info=Oe}k();let ae=new uh(v,N);this.xr=ae,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=j.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=j.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(B,P,!1))},this.getSize=function(R){return R.set(B,P)},this.setSize=function(R,z,X=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,P=z,t.width=Math.floor(R*F),t.height=Math.floor(z*F),X===!0&&(t.style.width=R+"px",t.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(B*F,P*F).floor()},this.setDrawingBufferSize=function(R,z,X){B=R,P=z,F=X,t.width=Math.floor(R*X),t.height=Math.floor(z*X),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(ue)},this.setViewport=function(R,z,X,q){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,z,X,q),oe.viewport(A.copy(ue).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(ce)},this.setScissor=function(R,z,X,q){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,z,X,q),oe.scissor(L.copy(ce).multiplyScalar(F).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(R){oe.setScissorTest(Ve=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,X=!0){let q=0;if(R){let H=!1;if(T!==null){let re=T.texture.format;H=re===Ha||re===Va||re===za}if(H){let re=T.texture.type,ye=re===ti||re===Ji||re===dr||re===mr||re===Ba||re===ka,Ee=Se.getClearColor(),we=Se.getClearAlpha(),Ne=Ee.r,Fe=Ee.g,Pe=Ee.b;ye?(m[0]=Ne,m[1]=Fe,m[2]=Pe,m[3]=we,N.clearBufferuiv(N.COLOR,0,m)):(_[0]=Ne,_[1]=Fe,_[2]=Pe,_[3]=we,N.clearBufferiv(N.COLOR,0,_))}else q|=N.COLOR_BUFFER_BIT}z&&(q|=N.DEPTH_BUFFER_BIT),X&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Se.dispose(),$.dispose(),Ce.dispose(),be.dispose(),St.dispose(),et.dispose(),G.dispose(),ve.dispose(),Ge.dispose(),Z.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Jn),ae.removeEventListener("sessionend",Xh),ss.stop()};function pe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Oe.autoReset,z=Me.enabled,X=Me.autoUpdate,q=Me.needsUpdate,H=Me.type;k(),Oe.autoReset=R,Me.enabled=z,Me.autoUpdate=X,Me.needsUpdate=q,Me.type=H}function se(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function K(R){let z=R.target;z.removeEventListener("dispose",K),Ae(z)}function Ae(R){ze(R),be.remove(R)}function ze(R){let z=be.get(R).programs;z!==void 0&&(z.forEach(function(X){Z.releaseProgram(X)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,X,q,H,re){z===null&&(z=he);let ye=H.isMesh&&H.matrixWorld.determinant()<0,Ee=dp(R,z,X,q,H);oe.setMaterial(q,ye);let we=X.index,Ne=1;if(q.wireframe===!0){if(we=C.getWireframeAttribute(X),we===void 0)return;Ne=2}let Fe=X.drawRange,Pe=X.attributes.position,Ze=Fe.start*Ne,ht=(Fe.start+Fe.count)*Ne;re!==null&&(Ze=Math.max(Ze,re.start*Ne),ht=Math.min(ht,(re.start+re.count)*Ne)),we!==null?(Ze=Math.max(Ze,0),ht=Math.min(ht,we.count)):Pe!=null&&(Ze=Math.max(Ze,0),ht=Math.min(ht,Pe.count));let Mt=ht-Ze;if(Mt<0||Mt===1/0)return;ve.setup(H,q,Ee,X,we);let mt,ft=ge;if(we!==null&&(mt=D.get(we),ft=fe,ft.setIndex(mt)),H.isMesh)q.wireframe===!0?(oe.setLineWidth(q.wireframeLinewidth*Qe()),ft.setMode(N.LINES)):ft.setMode(N.TRIANGLES);else if(H.isLine){let Ie=q.linewidth;Ie===void 0&&(Ie=1),oe.setLineWidth(Ie*Qe()),H.isLineSegments?ft.setMode(N.LINES):H.isLineLoop?ft.setMode(N.LINE_LOOP):ft.setMode(N.LINE_STRIP)}else H.isPoints?ft.setMode(N.POINTS):H.isSprite&&ft.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))ft.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ie=H._multiDrawStarts,_t=H._multiDrawCounts,nt=H._multiDrawCount,fn=we?D.get(we).bytesPerElement:1,Os=be.get(q).currentProgram.getUniforms();for(let dn=0;dn<nt;dn++)Os.setValue(N,"_gl_DrawID",dn),ft.render(Ie[dn]/fn,_t[dn])}else if(H.isInstancedMesh)ft.renderInstances(Ze,Mt,H.count);else if(X.isInstancedBufferGeometry){let Ie=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,_t=Math.min(X.instanceCount,Ie);ft.renderInstances(Ze,Mt,_t)}else ft.render(Ze,Mt)};function dt(R,z,X){R.transparent===!0&&R.side===Lt&&R.forceSinglePass===!1?(R.side=Yt,R.needsUpdate=!0,Eo(R,z,X),R.side=Bn,R.needsUpdate=!0,Eo(R,z,X),R.side=Lt):Eo(R,z,X)}this.compile=function(R,z,X=null){X===null&&(X=R),d=Ce.get(X),d.init(z),y.push(d),X.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),R!==X&&R.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();let q=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let re=H.material;if(re)if(Array.isArray(re))for(let ye=0;ye<re.length;ye++){let Ee=re[ye];dt(Ee,X,H),q.add(Ee)}else dt(re,X,H),q.add(re)}),d=y.pop(),q},this.compileAsync=function(R,z,X=null){let q=this.compile(R,z,X);return new Promise(H=>{function re(){if(q.forEach(function(ye){be.get(ye).currentProgram.isReady()&&q.delete(ye)}),q.size===0){H(R);return}setTimeout(re,10)}j.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let rt=null;function oi(R){rt&&rt(R)}function Jn(){ss.stop()}function Xh(){ss.start()}let ss=new ad;ss.setAnimationLoop(oi),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(R){rt=R,ae.setAnimationLoop(R),R===null?ss.stop():ss.start()},ae.addEventListener("sessionstart",Jn),ae.addEventListener("sessionend",Xh),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(z),z=ae.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,z,T),d=Ce.get(R,y.length),d.init(z),y.push(d),J.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),We.setFromProjectionMatrix(J,On,z.reversedDepth),Y=this.localClippingEnabled,Le=le.init(this.clippingPlanes,Y),g=$.get(R,x.length),g.init(),x.push(g),ae.enabled===!0&&ae.isPresenting===!0){let re=v.xr.getDepthSensingMesh();re!==null&&qc(re,z,-1/0,v.sortObjects)}qc(R,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(W,te),ke=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ke&&Se.addToRenderList(g,R),this.info.render.frame++,Le===!0&&le.beginShadows();let X=d.state.shadowsArray;Me.render(X,R,z),Le===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,H=g.transmissive;if(d.setupLights(),z.isArrayCamera){let re=z.cameras;if(H.length>0)for(let ye=0,Ee=re.length;ye<Ee;ye++){let we=re[ye];Yh(q,H,R,we)}ke&&Se.render(R);for(let ye=0,Ee=re.length;ye<Ee;ye++){let we=re[ye];qh(g,R,we,we.viewport)}}else H.length>0&&Yh(q,H,R,z),ke&&Se.render(R),qh(g,R,z);T!==null&&E===0&&(De.updateMultisampleRenderTarget(T),De.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(v,R,z),ve.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],Le===!0&&le.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function qc(R,z,X,q){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||We.intersectsSprite(R)){q&&me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(J);let ye=G.update(R),Ee=R.material;Ee.visible&&g.push(R,ye,Ee,X,me.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||We.intersectsObject(R))){let ye=G.update(R),Ee=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),me.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),me.copy(ye.boundingSphere.center)),me.applyMatrix4(R.matrixWorld).applyMatrix4(J)),Array.isArray(Ee)){let we=ye.groups;for(let Ne=0,Fe=we.length;Ne<Fe;Ne++){let Pe=we[Ne],Ze=Ee[Pe.materialIndex];Ze&&Ze.visible&&g.push(R,ye,Ze,X,me.z,Pe)}}else Ee.visible&&g.push(R,ye,Ee,X,me.z,null)}}let re=R.children;for(let ye=0,Ee=re.length;ye<Ee;ye++)qc(re[ye],z,X,q)}function qh(R,z,X,q){let H=R.opaque,re=R.transmissive,ye=R.transparent;d.setupLightsView(X),Le===!0&&le.setGlobalState(v.clippingPlanes,X),q&&oe.viewport(A.copy(q)),H.length>0&&To(H,z,X),re.length>0&&To(re,z,X),ye.length>0&&To(ye,z,X),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Yh(R,z,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new En(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?pr:ti,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let re=d.state.transmissionRenderTarget[q.id],ye=q.viewport||A;re.setSize(ye.z*v.transmissionResolutionScale,ye.w*v.transmissionResolutionScale);let Ee=v.getRenderTarget(),we=v.getActiveCubeFace(),Ne=v.getActiveMipmapLevel();v.setRenderTarget(re),v.getClearColor(I),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),ke&&Se.render(X);let Fe=v.toneMapping;v.toneMapping=bi;let Pe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),Le===!0&&le.setGlobalState(v.clippingPlanes,q),To(R,X,q),De.updateMultisampleRenderTarget(re),De.updateRenderTargetMipmap(re),j.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ht=0,Mt=z.length;ht<Mt;ht++){let mt=z[ht],ft=mt.object,Ie=mt.geometry,_t=mt.material,nt=mt.group;if(_t.side===Lt&&ft.layers.test(q.layers)){let fn=_t.side;_t.side=Yt,_t.needsUpdate=!0,Zh(ft,X,q,Ie,_t,nt),_t.side=fn,_t.needsUpdate=!0,Ze=!0}}Ze===!0&&(De.updateMultisampleRenderTarget(re),De.updateRenderTargetMipmap(re))}v.setRenderTarget(Ee,we,Ne),v.setClearColor(I,O),Pe!==void 0&&(q.viewport=Pe),v.toneMapping=Fe}function To(R,z,X){let q=z.isScene===!0?z.overrideMaterial:null;for(let H=0,re=R.length;H<re;H++){let ye=R[H],Ee=ye.object,we=ye.geometry,Ne=ye.group,Fe=ye.material;Fe.allowOverride===!0&&q!==null&&(Fe=q),Ee.layers.test(X.layers)&&Zh(Ee,z,X,we,Fe,Ne)}}function Zh(R,z,X,q,H,re){R.onBeforeRender(v,z,X,q,H,re),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(v,z,X,q,R,re),H.transparent===!0&&H.side===Lt&&H.forceSinglePass===!1?(H.side=Yt,H.needsUpdate=!0,v.renderBufferDirect(X,z,q,H,R,re),H.side=Bn,H.needsUpdate=!0,v.renderBufferDirect(X,z,q,H,R,re),H.side=Lt):v.renderBufferDirect(X,z,q,H,R,re),R.onAfterRender(v,z,X,q,H,re)}function Eo(R,z,X){z.isScene!==!0&&(z=he);let q=be.get(R),H=d.state.lights,re=d.state.shadowsArray,ye=H.state.version,Ee=Z.getParameters(R,H.state,re,z,X),we=Z.getProgramCacheKey(Ee),Ne=q.programs;q.environment=R.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(R.isMeshStandardMaterial?et:St).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Ne===void 0&&(R.addEventListener("dispose",K),Ne=new Map,q.programs=Ne);let Fe=Ne.get(we);if(Fe!==void 0){if(q.currentProgram===Fe&&q.lightsStateVersion===ye)return $h(R,Ee),Fe}else Ee.uniforms=Z.getUniforms(R),R.onBeforeCompile(Ee,v),Fe=Z.acquireProgram(Ee,we),Ne.set(we,Fe),q.uniforms=Ee.uniforms;let Pe=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pe.clippingPlanes=le.uniform),$h(R,Ee),q.needsLights=mp(R),q.lightsStateVersion=ye,q.needsLights&&(Pe.ambientLightColor.value=H.state.ambient,Pe.lightProbe.value=H.state.probe,Pe.directionalLights.value=H.state.directional,Pe.directionalLightShadows.value=H.state.directionalShadow,Pe.spotLights.value=H.state.spot,Pe.spotLightShadows.value=H.state.spotShadow,Pe.rectAreaLights.value=H.state.rectArea,Pe.ltc_1.value=H.state.rectAreaLTC1,Pe.ltc_2.value=H.state.rectAreaLTC2,Pe.pointLights.value=H.state.point,Pe.pointLightShadows.value=H.state.pointShadow,Pe.hemisphereLights.value=H.state.hemi,Pe.directionalShadowMap.value=H.state.directionalShadowMap,Pe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pe.spotShadowMap.value=H.state.spotShadowMap,Pe.spotLightMatrix.value=H.state.spotLightMatrix,Pe.spotLightMap.value=H.state.spotLightMap,Pe.pointShadowMap.value=H.state.pointShadowMap,Pe.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Fe,q.uniformsList=null,Fe}function Jh(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=yr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function $h(R,z){let X=be.get(R);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function dp(R,z,X,q,H){z.isScene!==!0&&(z=he),De.resetTextureUnits();let re=z.fog,ye=q.isMeshStandardMaterial?z.environment:null,Ee=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:xs,we=(q.isMeshStandardMaterial?et:St).get(q.envMap||ye),Ne=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Fe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!X.morphAttributes.position,Ze=!!X.morphAttributes.normal,ht=!!X.morphAttributes.color,Mt=bi;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Mt=v.toneMapping);let mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ft=mt!==void 0?mt.length:0,Ie=be.get(q),_t=d.state.lights;if(Le===!0&&(Y===!0||R!==S)){let Kt=R===S&&q.id===b;le.setState(q,R,Kt)}let nt=!1;q.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==_t.state.version||Ie.outputColorSpace!==Ee||H.isBatchedMesh&&Ie.batching===!1||!H.isBatchedMesh&&Ie.batching===!0||H.isBatchedMesh&&Ie.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ie.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ie.instancing===!1||!H.isInstancedMesh&&Ie.instancing===!0||H.isSkinnedMesh&&Ie.skinning===!1||!H.isSkinnedMesh&&Ie.skinning===!0||H.isInstancedMesh&&Ie.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ie.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ie.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ie.instancingMorph===!1&&H.morphTexture!==null||Ie.envMap!==we||q.fog===!0&&Ie.fog!==re||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==le.numPlanes||Ie.numIntersection!==le.numIntersection)||Ie.vertexAlphas!==Ne||Ie.vertexTangents!==Fe||Ie.morphTargets!==Pe||Ie.morphNormals!==Ze||Ie.morphColors!==ht||Ie.toneMapping!==Mt||Ie.morphTargetsCount!==ft)&&(nt=!0):(nt=!0,Ie.__version=q.version);let fn=Ie.currentProgram;nt===!0&&(fn=Eo(q,z,H));let Os=!1,dn=!1,Pr=!1,yt=fn.getUniforms(),yn=Ie.uniforms;if(oe.useProgram(fn.program)&&(Os=!0,dn=!0,Pr=!0),q.id!==b&&(b=q.id,dn=!0),Os||S!==R){oe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),yt.setValue(N,"projectionMatrix",R.projectionMatrix),yt.setValue(N,"viewMatrix",R.matrixWorldInverse);let an=yt.map.cameraPosition;an!==void 0&&an.setValue(N,ee.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&yt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&yt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,dn=!0,Pr=!0)}if(H.isSkinnedMesh){yt.setOptional(N,H,"bindMatrix"),yt.setOptional(N,H,"bindMatrixInverse");let Kt=H.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),yt.setValue(N,"boneTexture",Kt.boneTexture,De))}H.isBatchedMesh&&(yt.setOptional(N,H,"batchingTexture"),yt.setValue(N,"batchingTexture",H._matricesTexture,De),yt.setOptional(N,H,"batchingIdTexture"),yt.setValue(N,"batchingIdTexture",H._indirectTexture,De),yt.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&yt.setValue(N,"batchingColorTexture",H._colorsTexture,De));let bn=X.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&ie.update(H,X,fn),(dn||Ie.receiveShadow!==H.receiveShadow)&&(Ie.receiveShadow=H.receiveShadow,yt.setValue(N,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(yn.envMap.value=we,yn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(yn.envMapIntensity.value=z.environmentIntensity),dn&&(yt.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ie.needsLights&&pp(yn,Pr),re&&q.fog===!0&&Q.refreshFogUniforms(yn,re),Q.refreshMaterialUniforms(yn,q,F,P,d.state.transmissionRenderTarget[R.id]),yr.upload(N,Jh(Ie),yn,De)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(yr.upload(N,Jh(Ie),yn,De),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&yt.setValue(N,"center",H.center),yt.setValue(N,"modelViewMatrix",H.modelViewMatrix),yt.setValue(N,"normalMatrix",H.normalMatrix),yt.setValue(N,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Kt=q.uniformsGroups;for(let an=0,Yc=Kt.length;an<Yc;an++){let rs=Kt[an];Ge.update(rs,fn),Ge.bind(rs,fn)}}return fn}function pp(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function mp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,z,X){let q=be.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),be.get(R.texture).__webglTexture=z,be.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let X=be.get(R);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0};let gp=N.createFramebuffer();this.setRenderTarget=function(R,z=0,X=0){T=R,w=z,E=X;let q=!0,H=null,re=!1,ye=!1;if(R){let we=be.get(R);if(we.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(we.__webglFramebuffer===void 0)De.setupRenderTarget(R);else if(we.__hasExternalTextures)De.rebindTextures(R,be.get(R.texture).__webglTexture,be.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Pe=R.depthTexture;if(we.__boundDepthTexture!==Pe){if(Pe!==null&&be.has(Pe)&&(R.width!==Pe.image.width||R.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(R)}}let Ne=R.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ye=!0);let Fe=be.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Fe[z])?H=Fe[z][X]:H=Fe[z],re=!0):R.samples>0&&De.useMultisampledRTT(R)===!1?H=be.get(R).__webglMultisampledFramebuffer:Array.isArray(Fe)?H=Fe[X]:H=Fe,A.copy(R.viewport),L.copy(R.scissor),U=R.scissorTest}else A.copy(ue).multiplyScalar(F).floor(),L.copy(ce).multiplyScalar(F).floor(),U=Ve;if(X!==0&&(H=gp),oe.bindFramebuffer(N.FRAMEBUFFER,H)&&q&&oe.drawBuffers(R,H),oe.viewport(A),oe.scissor(L),oe.setScissorTest(U),re){let we=be.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,X)}else if(ye){let we=z;for(let Ne=0;Ne<R.textures.length;Ne++){let Fe=be.get(R.textures[Ne]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ne,Fe.__webglTexture,X,we)}}else if(R!==null&&X!==0){let we=be.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(R,z,X,q,H,re,ye,Ee=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we){oe.bindFramebuffer(N.FRAMEBUFFER,we);try{let Ne=R.textures[Ee],Fe=Ne.format,Pe=Ne.type;if(!ne.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-q&&X>=0&&X<=R.height-H&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(z,X,q,H,_e.convert(Fe),_e.convert(Pe),re))}finally{let Ne=T!==null?be.get(T).__webglFramebuffer:null;oe.bindFramebuffer(N.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(R,z,X,q,H,re,ye,Ee=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we)if(z>=0&&z<=R.width-q&&X>=0&&X<=R.height-H){oe.bindFramebuffer(N.FRAMEBUFFER,we);let Ne=R.textures[Ee],Fe=Ne.format,Pe=Ne.type;if(!ne.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ze),N.bufferData(N.PIXEL_PACK_BUFFER,re.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(z,X,q,H,_e.convert(Fe),_e.convert(Pe),0);let ht=T!==null?be.get(T).__webglFramebuffer:null;oe.bindFramebuffer(N.FRAMEBUFFER,ht);let Mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Uf(N,Mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ze),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,re),N.deleteBuffer(Ze),N.deleteSync(Mt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,X=0){let q=Math.pow(2,-X),H=Math.floor(R.image.width*q),re=Math.floor(R.image.height*q),ye=z!==null?z.x:0,Ee=z!==null?z.y:0;De.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,ye,Ee,H,re),oe.unbindTexture()};let xp=N.createFramebuffer(),vp=N.createFramebuffer();this.copyTextureToTexture=function(R,z,X=null,q=null,H=0,re=null){re===null&&(H!==0?(ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=H,H=0):re=0);let ye,Ee,we,Ne,Fe,Pe,Ze,ht,Mt,mt=R.isCompressedTexture?R.mipmaps[re]:R.image;if(X!==null)ye=X.max.x-X.min.x,Ee=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,Fe=X.min.y,Pe=X.isBox3?X.min.z:0;else{let bn=Math.pow(2,-H);ye=Math.floor(mt.width*bn),Ee=Math.floor(mt.height*bn),R.isDataArrayTexture?we=mt.depth:R.isData3DTexture?we=Math.floor(mt.depth*bn):we=1,Ne=0,Fe=0,Pe=0}q!==null?(Ze=q.x,ht=q.y,Mt=q.z):(Ze=0,ht=0,Mt=0);let ft=_e.convert(z.format),Ie=_e.convert(z.type),_t;z.isData3DTexture?(De.setTexture3D(z,0),_t=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(De.setTexture2DArray(z,0),_t=N.TEXTURE_2D_ARRAY):(De.setTexture2D(z,0),_t=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);let nt=N.getParameter(N.UNPACK_ROW_LENGTH),fn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Os=N.getParameter(N.UNPACK_SKIP_PIXELS),dn=N.getParameter(N.UNPACK_SKIP_ROWS),Pr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ne),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Pe);let yt=R.isDataArrayTexture||R.isData3DTexture,yn=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let bn=be.get(R),Kt=be.get(z),an=be.get(bn.__renderTarget),Yc=be.get(Kt.__renderTarget);oe.bindFramebuffer(N.READ_FRAMEBUFFER,an.__webglFramebuffer),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Yc.__webglFramebuffer);for(let rs=0;rs<we;rs++)yt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(R).__webglTexture,H,Pe+rs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(z).__webglTexture,re,Mt+rs)),N.blitFramebuffer(Ne,Fe,ye,Ee,Ze,ht,ye,Ee,N.DEPTH_BUFFER_BIT,N.NEAREST);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||be.has(R)){let bn=be.get(R),Kt=be.get(z);oe.bindFramebuffer(N.READ_FRAMEBUFFER,xp),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,vp);for(let an=0;an<we;an++)yt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bn.__webglTexture,H,Pe+an):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bn.__webglTexture,H),yn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Kt.__webglTexture,re,Mt+an):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Kt.__webglTexture,re),H!==0?N.blitFramebuffer(Ne,Fe,ye,Ee,Ze,ht,ye,Ee,N.COLOR_BUFFER_BIT,N.NEAREST):yn?N.copyTexSubImage3D(_t,re,Ze,ht,Mt+an,Ne,Fe,ye,Ee):N.copyTexSubImage2D(_t,re,Ze,ht,Ne,Fe,ye,Ee);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else yn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(_t,re,Ze,ht,Mt,ye,Ee,we,ft,Ie,mt.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(_t,re,Ze,ht,Mt,ye,Ee,we,ft,mt.data):N.texSubImage3D(_t,re,Ze,ht,Mt,ye,Ee,we,ft,Ie,mt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,re,Ze,ht,ye,Ee,ft,Ie,mt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,re,Ze,ht,mt.width,mt.height,ft,mt.data):N.texSubImage2D(N.TEXTURE_2D,re,Ze,ht,ye,Ee,ft,Ie,mt);N.pixelStorei(N.UNPACK_ROW_LENGTH,nt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Os),N.pixelStorei(N.UNPACK_SKIP_ROWS,dn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Pr),re===0&&z.generateMipmaps&&N.generateMipmap(_t),oe.unbindTexture()},this.initRenderTarget=function(R){be.get(R).__webglFramebuffer===void 0&&De.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?De.setTextureCube(R,0):R.isData3DTexture?De.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?De.setTexture2DArray(R,0):De.setTexture2D(R,0),oe.unbindTexture()},this.resetState=function(){w=0,E=0,T=null,oe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var{sin:de,cos:Re,PI:kn,pow:M2,sqrt:S2,abs:Jx,max:w2,min:T2}=Math,je=kn*2,hn=(n,e,t)=>n+(e-n)*t;function dh(n,e,t){return[16,8,0].reduce((i,s)=>i+(Math.round(hn(n>>s&255,e>>s&255,t))<<s),0)}function zn(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function xo(n,e,t){return[hn(n[0],e[0],t),hn(n[1],e[1],t),hn(n[2],e[2],t)]}var Si=class{p=[];rgb=[];attr=[];indices=[];grid(e,t,i){let s=this.p.length/3;for(let r=0;r<=t;r++)for(let o=0;o<=e;o++){let[a,l,c=0,h=0]=i(o/e,r/t);if(this.p.push(...a),this.rgb.push((l>>16)/255,(l>>8&255)/255,(l&255)/255),this.attr.push(c,h),o&&r){let p=s+r*(e+1)+o;this.indices.push(p-e-2,p-e-1,p,p-e-2,p,p-1)}}}oval(e,t,i,s=12,r=0,o=0){this.grid(s,Math.ceil(s*.55),(a,l)=>{let c=(l-.5)*kn;return[[e[0]+t[0]*Re(c)*Re(a*je),e[1]+t[1]*de(c),e[2]+t[2]*Re(c)*de(a*je)],i,r,o]})}tube(e,t,i,s,r,o=r,a=7,l=0){let c=new V(...t).sub(new V(...e)).normalize(),h=new V(0,0,1);Jx(c.z)>.9&&h.set(0,1,0),h.cross(c).normalize();let p=h.clone().cross(c);this.grid(a,1,(f,u)=>{let m=xo(e,t,u),_=h.clone().multiplyScalar(Re(f*je)).addScaledVector(p,de(f*je)).multiplyScalar(hn(i,s,u));return[[m[0]+_.x,m[1]+_.y,m[2]+_.z],u?o:r,l]})}finish(){let e=new qt;for(let[t,i,s]of[["position",this.p,3],["tint",this.rgb,3],["detail",this.attr,2]])e.setAttribute(t,new bt(i,s));return e.setIndex(this.indices),e.computeVertexNormals(),e}};var $x=n=>Math.min(1,Math.max(0,n));function fd(n,e){let t=Math.min(.95,e.size*.49,n.d*.68),i=Math.max(.26,t*.56);return{h:t,w:n.w-2*i,depth:n.d-2*i}}function $i(n,e){let{h:t,w:i,depth:s}=fd(n,e),r=e.x-.5;return{x:n.x+r*i,z:n.z+Math.max(-.45,Math.min(.45,(e.y-.71)*2.6))*s*(n.focus===5?Math.sqrt(Math.max(0,1-4*r*r)):1),h:t}}function dd(n,e,t,i){let{w:s,depth:r}=fd(n,e),o=(t-n.x)/s,a=(i-n.z)/r;if(n.focus===5){let l=Math.max(1,Math.hypot(o*2,a/.45));o/=l,a/=l*Math.max(.001,Math.sqrt(1-4*o*o))}e.x=$x(o+.5),e.y=.71+Math.max(-.45,Math.min(.45,a))/2.6}function pd(n,e,t){for(let i of t){let{x:s,z:r,h:o}=$i(e,i),a=i.kind,l=(c,h,p)=>[s+o*c,.856+o*h,r+o*p];n.oval(l(0,0,0),[.45*o,.025,.32*o],2516615,8,2);for(let c=0;c<8;c++){let h=.044+Math.abs(de(c*23))*.041;n.oval(l(.36*Re(c*2.4),.047,.26*de(c*2.4)),[h*o,.043*o,h*o],c%2?9092290:13492404,6,2)}if(a%3===2){for(let c=0;c<4;c++){let h=(c?.18:.36)*o;n.oval(l(c?.275*Re(c*2):0,c?.12:.21,c?.22*de(c*2):0),[h,a===2?h*.99:h*.54,h*.79],(a===2?[4417936,3560562,5869474,6392728]:[13472374,16102018,16768940,12026472])[c],a===2?6:9,2)}continue}for(let c=-3;c<=3;c++){let h=c*2.38,p=1-.11*Math.abs(c),f=c*.12;if(a%3===0){let u=a===0?15547484:10376685,m=a===0?16750968:16753914,_=l(f*.8,p*.62,.14*de(h)),g=l(f,p,.18*de(h));n.tube(l(.09*f,0,0),_,.069*o,.042*o,u,u,5,2),n.tube(_,g,.047*o,.031*o,u,m,5,2),n.oval(g,[.051*o,.06*o,.05*o],16768942,5,2);let d=l(f*1.13+.09*Re(h),p*.82,.26*de(h));n.tube(_,d,.039*o,.024*o,u,m,5,2),n.oval(d,[.035*o,.049*o,.035*o],m,5,2);let x=l(f*.73+.115*Re(h),p*.61,-.19*de(h));n.tube(l(f*.42,p*.34,.07*de(h)),x,.036*o,.019*o,u,m,5,2),n.oval(x,[.029*o,.046*o,.029*o],16768668,5,2)}else n.grid(2,10,(u,m)=>{let _=(u-.5)*de(m*Math.PI)*(a===1?.22:.125);return[l(f*m+_+.075*de(m*7+h),p*m,.26*de(h)*m+_*Re(h)),m>.73?a===1?11464568:6487260:u===.5?7788142:a===1?2141555:301465,2,m*m*.078]})}}}var Sc=n=>({col:Math.round(n.x/.73+14),row:Math.round((n.z+1.92)/.74)});function md(n,e,t,i,s,r,o,a){let l=new Et;n.add(l);let c=new It,h=[9240563,16768616,16731736,3669697].map(v=>new tn({color:v,depthWrite:!1,depthTest:!1,transparent:!0,opacity:.91,side:Lt}));function p(v,M,w,E,T,b=.06){let S=new qe(c,h[T]);S.rotation.x=-Math.PI/2,S.position.set(v,b,M),S.scale.set(w,E,1),S.layers.set(1),S.renderOrder=25,l.add(S)}function f(v,M,w,E,T,b=.06){let S=Math.min(.085,w*.09);for(let A of[-1,1])p(v+A*w/2,M,S,E+S,T,b),p(v,M+A*E/2,w+S,S,T,b)}function u(v){return Ii({...i.save.tanks[v.i],col:v.col,row:v.row},{...i.save.fleet.active[v.i],turn:v.turn},v.i)}function m(v,M){let w=u(v),E=li(w.asset),T=M.x-w.x,b=M.z-w.z;return{x:w.x+T*Math.cos(E)-b*Math.sin(E),z:w.z+b*Math.cos(E)+T*Math.sin(E)}}function _(v,M,w){let E=u(v),T=li(E.asset),b=M-E.x,S=w-E.z;return{x:E.x+b*Math.cos(T)+S*Math.sin(T),z:E.z+S*Math.cos(T)-b*Math.sin(T)}}function g(v,M,w,E,T=!1,b,S=!1){l.clear();let A=!E;o(v.room,A&&w<0,v.poses.map(u)),e.visible=w<0,a(v.room.items);for(let[U,I]of s.layout.groups)I.visible=w<0||U===w;let L=T?2:3;for(let U of v.poses){let I=u(U);if(s.layout.arrange(U.i,I.x,I.z,U.turn),s.layout.plant(U.i,U.decor),s.layout.solo(U.i,U.i===w&&S&&!E?-2:-1),!!A){if(U.i===w)U.decor.forEach((O,B)=>{let P=$i(I,O),F=_(U,P.x,P.z);M?.type==="reef"&&M.i===B?f(F.x,F.z,P.h*.89,P.h*.89,L,.88):p(F.x,F.z,.056,.056,0,.88)});else if(w<0){let O={...i.save.tanks[U.i],...U},B=I.asset,{left:P,right:F,top:W,bottom:te}=Hs(O,B),ue=M?.type==="tank"&&M.i===U.i;ue&&f(I.x,I.z,(F-P+1)*.73,(te-W+1)*.74,L);for(let ce of Gs(O,B))p(Vt(ce.col),Tt(ce.row),.25,.25,ue?1:0)}}}if(A&&w<0){v.room.items.forEach((U,I)=>{if(M?.type==="item"&&M.i===I)for(let B of hs(U))f(Vt(B.col),Tt(B.row),.68,.68,L);if(U.kind>=3&&U.kind<=5){let[B,P]=Pi(U.turn);p(Vt(U.col+B),Tt(U.row+P),.32,.32,1)}}),b&&f(Vt(b.col+(b.w-1)/2),Tt(b.row+(b.h-1)/2),b.w*.73,b.h*.74,1);for(let U of[12,18])f(Vt(U),Tt(i.floor.last),.6,.62,1)}}function d(v,M=!1,w=!1){let E=t.clientWidth/t.clientHeight,T=Math.max(13.1,22/E),b=v&&u(v),S=b?li(b.asset):0,A=b?Math.max((b.w+.8)/(.64*E),M?(b.h+1.6)*1.26:(b.d+.84)*1.39):w?10:Math.max(24/(.675*E),M?15+i.floor.extra*.73:((i.floor.last+1)*.74+1.36)/.71),L=b?.x??0,U=b?.z??(w?Tt(i.floor.last-1):M?i.floor.extra/2:Tt(i.floor.last/2)),I=S+(M?b?.08:.18:0);r.aimAt(b?M?(b.h+1)/2:.86:M?1.9:0),Object.assign(r.goal,{zoom:T/A,pitch:M?b?.31:.61:1.54,yaw:I,x:L+A*E*.148*Math.cos(I),z:U-A*E*.148*Math.sin(I)})}function x(v,M,w){let E=new _i;return E.setFromCamera(new Be(2*v/t.clientWidth-1,1-2*M/t.clientHeight),r.camera),E.ray.intersectPlane(new ln(new V(0,1,0),w?-.86:0),new V)}function y(v,M=0){let w=new V(v.x,M,v.z).project(r.camera);return[Math.round((1+w.x)*t.clientWidth/2),Math.round((1-w.y)*t.clientHeight/2)]}return{render:g,frame:d,display:u,local:m,at:_,locate:x,inspectPoint:y,clear(){l.clear()}}}var wc=class{constructor(e,t){this.project=e;this.view=t}project;view;tool="select";choice=0;reef=-1;selected;draft;notice="";error="";area;paste;start;prev;origin;before;get plan(){return this.draft??this.project.current}get target(){return this.plan.poses.find(e=>e.i===this.reef)}get item(){return this.selected?.type==="item"?this.plan.room.items[this.selected.i]:void 0}get tank(){return this.selected?.type==="tank"?this.plan.poses.find(e=>e.i===this.selected.i):void 0}get piece(){return this.selected?.type==="reef"?this.target?.decor[this.selected.i]:void 0}select(e="select",t=0){this.tool=e,this.choice=t,this.selected=void 0,this.notice=this.error=""}hit(e){let t=this.target;if(t){let o=this.view.local(t,e),a=this.view.display(t),l=1/0,c=-1;return t.decor.forEach((h,p)=>{let f=$i(a,h),u=Math.hypot(o.x-f.x,o.z-f.z);u<Math.max(.15,f.h*.55)&&u<l&&(l=u,c=p)}),c>=0?{type:"reef",i:c}:void 0}let{col:i,row:s}=Sc(e),r=this.plan.room.items.findIndex(o=>hs(o).some(a=>a.col===i&&a.row===s));if(r>=0)return{type:"item",i:r};for(let o of this.plan.poses){let a=this.view.display(o),l=Hs({...this.project.base.save.tanks[o.i],...o},a.asset);if(i>=l.left&&i<=l.right&&s>=l.top&&s<=l.bottom)return{type:"tank",i:o.i}}}down(e){this.notice=this.error="",this.origin=e,this.start=Sc(e),this.before=this.selected,this.draft=structuredClone(this.project.current);let{room:t}=this.draft;this.tool==="select"&&(this.selected=this.hit(e)),this.tool==="add"&&(t.items.push({...this.start,kind:this.choice}),this.selected={type:"item",i:t.items.length-1}),this.tool==="plant"&&this.target&&(this.target.decor.push({x:.5,y:.71,size:1.36,kind:this.choice}),this.selected={type:"reef",i:this.target.decor.length-1}),this.move(e)}move(e){let t=this.draft,i=this.start;if(!t||!i)return;let s=Sc(e),{col:r,row:o}=s;if(!(this.reef<0&&r===this.prev?.col&&o===this.prev.row)){this.error="";try{if(this.tool==="copy")this.area=Qc(i,s);else if(this.tool==="paste")t.room=structuredClone(this.project.current.room),this.paste(t.room,s,this.project.last);else if(this.tool==="floor"){let a=this.prev??i,l=Math.max(1,Math.abs(a.col-r),Math.abs(a.row-o));for(let c=0;c<=l;c++){let h=Math.round(a.col+(r-a.col)*c/l),p=Math.round(a.row+(o-a.row)*c/l);h>=0&&h<=28&&p>=0&&p<=this.project.last&&(t.room.tiles[wt(h,p)]=this.choice)}}else if(this.piece&&this.target){let a=this.view.display(this.target),l=this.view.local(this.target,e);if(this.tool==="select"){let c=this.project.current.poses.find(f=>f.i===this.reef).decor[this.selected.i],h=this.view.local(this.target,this.origin),p=$i(a,c);if(Math.hypot(l.x-h.x,l.z-h.z)<.012)return;l.x+=p.x-h.x,l.z+=p.z-h.z}if(Math.abs(l.x-a.x)>a.w/2+.04||Math.abs(l.z-a.z)>a.d/2+.04||a.focus===5&&Math.hypot(l.x-a.x,l.z-a.z)>a.w/2+.04)throw Error("\u8BF7\u653E\u5728\u7F38\u5185\u7684\u5E95\u7802\u4E0A");dd(a,this.piece,l.x,l.z)}else if(this.tank||this.item){let a=this.tank??this.item,l=this.tank?this.project.current.poses.find(c=>c.i===this.selected.i):this.project.current.room.items[this.selected.i];a.col=(l?.col??i.col)+r-i.col,a.row=(l?.row??i.row)+o-i.row}if(this.tool==="copy"&&(Math.min(i.col,r)<0||Math.min(i.row,o)<0||Math.max(i.col,r)>28||Math.max(i.row,o)>this.project.last))throw Error("\u6846\u9009\u8303\u56F4\u8D85\u51FA\u5C55\u5385");this.reef<0&&this.tool!=="floor"&&this.tool!=="copy"&&No(this.project.base,t)}catch(a){this.error=a.message}this.prev=s}}up(){if(this.draft){if(this.error){this.cancel();return}try{this.tool==="copy"?(this.paste=bu(this.draft.room,this.start,this.prev),this.select("paste"),this.notice="\u70B9\u9009\u8981\u7C98\u8D34\u7684\u5DE6\u4E0A\u89D2 \xB7 \u4EC5\u590D\u5236\u5730\u677F\u4E0E\u5B8C\u6574\u5BB6\u5177"):(this.project.apply(this.draft),(this.tool==="add"||this.tool==="plant"||this.tool==="paste")&&(this.tool="select"))}catch(e){this.error=e.message,this.selected=this.before}this.clear()}}clear(){this.area=this.start=this.prev=this.draft=void 0}cancel(){this.draft&&(this.selected=this.before),this.clear()}turn(){let e=this.selected;e&&this.project.edit(t=>{if(e.type==="tank"&&yu(t.poses.find(i=>i.i===e.i),this.project.base),e.type==="item"){let i=t.room.items[e.i];i.turn=((i.turn??0)+1)%4}})}remove(){let e=this.selected;e&&(this.project.edit(t=>{e.type==="item"&&t.room.items.splice(e.i,1),e.type==="reef"&&t.poses.find(i=>i.i===this.reef).decor.splice(e.i,1)}),this.select())}scale(e){let t=this.selected;t?.type==="reef"&&this.project.edit(i=>{let s=i.poses.find(r=>r.i===this.reef).decor[t.i];s.size=Math.min(1.94,Math.max(.52,s.size+e))})}};var gd=(n,e)=>({x:(n.x+e.x)/2,y:(n.y+e.y)/2}),ph=(n,e)=>Math.max(.01,Math.hypot(n.x-e.x,n.y-e.y));function xd(n,e,t,i){let s=new Map,r=!1,o=h=>innerWidth<innerHeight?{x:h.clientY,y:innerWidth-h.clientX}:{x:h.clientX,y:h.clientY},a=h=>t.locate(h.x,h.y,i.reef());function l(h,p,f){let u=a(h);e.goal.zoom=Math.max(.27,Math.min(13,e.goal.zoom*f)),e.update(10);let m=a(p);e.goal.x=Math.max(-15,Math.min(26,e.goal.x+u.x-m.x)),e.goal.z=Math.max(-15,Math.min(42,e.goal.z+u.z-m.z)),e.update(10)}function c(h){if(!i.active()||i.inspect())return;h.stopImmediatePropagation();let p=h.pointerId,f=o(h),u=s.get(p);if(h.type==="pointerdown"){n.setPointerCapture(p),s.set(p,f),r&&(r=!1,i.cancel()),s.size===1&&!i.pan()&&h.button===0&&(r=!0,e.update(10),i.down(a(f)));return}if(u)if(h.type==="pointermove"){let m=[...s].find(([_])=>_!==p)?.[1];m?l(gd(m,u),gd(m,f),ph(f,m)/ph(u,m)):r?i.move(a(f)):l(u,f,1),s.set(p,f)}else s.delete(p),r&&(r=!1,h.type==="pointercancel"||f.x>n.clientWidth*.71||f.y<0||f.y>n.clientHeight?i.cancel():(ph(u,f)>1&&i.move(a(f)),i.up()))}for(let h of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(h,c,!0);return n.addEventListener("wheel",h=>{!i.active()||i.inspect()||(h.stopImmediatePropagation(),h.preventDefault(),r||l(o(h),o(h),Math.exp(-h.deltaY*.0015)))},{capture:!0,passive:!1}),{reset(){s.clear(),r=!1},zoom(h){let p={x:n.clientWidth*.35,y:n.clientHeight*.5};l(p,p,h)}}}var vd=`
main.design>:is(header,nav,aside,.tools,#gain,footer,#panel){display:none}
#designer{display:none}
.design #designer{display:block;position:absolute;inset:0;pointer-events:none;z-index:7;font-size:clamp(12px,2.2vmin,18px);--ink:#09213b;--jade:#88f2d9;--brass:#ffdc85;--pane:#082540fa}
#designer>*{background:var(--pane);border:2px solid #6ac6c3;border-radius:.74em;box-shadow:0 .25em #001728ac,inset 0 0 0 2px #112e50;position:absolute;pointer-events:auto}
#designer button{color:#effdff;background:#184967;padding:.57em .78em;border-radius:.4em;box-shadow:inset 0 -3px #081f3666;border:1px solid #33718b;min-height:2.56em}
#designer button:hover{filter:brightness(1.16)}
#designer button[disabled]{opacity:.47;cursor:default}
#designer button.on{background:#157470;border-color:var(--jade);color:#fff7d0}
#designer button.gold{color:#19324a;background:#ffce72;border-color:#ffe9a5;box-shadow:inset 0 -3px #cf8746}
#designer button.undo{color:var(--brass)}
#designer #desk{top:max(2%,env(safe-area-inset-top));bottom:max(2%,env(safe-area-inset-bottom));right:max(1.2%,env(safe-area-inset-right));width:28%;display:flex;flex-direction:column;overflow:hidden}
#designer #rack{overflow-y:auto;scrollbar-width:thin;scrollbar-color:#42b9b0 #0a2843;touch-action:pan-y;flex:1;padding:.75em;overscroll-behavior:contain}
#designer .band{padding:.76em .84em;background:#12405b;display:flex;align-items:center;justify-content:space-between;gap:.25em}
#designer .band strong{color:#ffdf92;font-size:1.12em}
#designer .band span{color:#8cf7de}
#designer .row{display:flex;gap:.38em;margin-bottom:.48em;align-items:stretch}
#designer .row button,#designer .bill button{flex:1;padding-inline:.46em}
#designer .tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.42em;margin-bottom:.64em}
#designer .tiles button{display:flex;align-items:center;flex-direction:column;gap:.18em;padding:.42em 0;font-size:.96em}
#designer .tiles svg{height:2.65em;width:3.35em;image-rendering:pixelated}
#designer small{font-size:.86em;color:#abdfed}
#designer .note{color:#bde2ea;line-height:1.62;margin:.52em 0;white-space:pre-wrap;overflow-wrap:anywhere}
#designer .note.brass{color:var(--brass)}
#designer .note.jade{color:var(--jade)}
#designer .note.warn,#designer .warn{color:#ffb28e}
#designer #rail,#designer #hint{left:max(1.4%,env(safe-area-inset-left));padding:.36em;display:flex;gap:.38em;align-items:center}
#designer #rail{top:max(2.7%,env(safe-area-inset-top))}
#designer #hint{bottom:max(2.7%,env(safe-area-inset-bottom));max-width:67%;padding:.7em 1em;color:#a4ffeb}
#designer .bill{padding:.65em .78em;background:#10354f;border-top:1px solid #427786}
#designer #billText{margin-bottom:.55em;display:flex;color:#ffdc85;justify-content:space-between}
#designer .bill .row{margin:0}
#designer .line{height:1px;background:#2b5672;margin:.67em 0}
#designer #rail .cut{width:2px;height:1.5em;background:#27617a}
@media(max-aspect-ratio: 3/2) and (orientation:landscape),(max-height:500px),(max-width:500px){
#designer #rack{padding:.48em}
#designer .band,#designer .bill{padding:.48em}
#designer .tiles svg{height:2em}
#designer button{padding:.47em .52em}
#designer .row{gap:.22em}
#designer .note{line-height:1.4}
#designer #rail{gap:.26em}
}
#build{color:#82ffe1}
@media(max-aspect-ratio:1.65) and (orientation:landscape),(max-height:450px),(max-width:460px){main:not(.design) nav{left:55%}.tools button{margin-right:.15em;padding-inline:.54em}}
`,jx=["#51bc8d","#fc9ec4","#7ecc58","#efaa61","#55ddec","#fae6b3","#ffca59","#e5aaff","#78f4ff"];function mh(n){let e=jx[n]??"#76e9c8",t="",i=(a,l,c,h,p)=>t+='<rect x="'+a+'" y="'+l+'" width="'+c+'" height="'+h+'" fill="'+p+'"/>',s="#fff2be",r="#0c2f4a",o="#ffb958";if(n>=20){let a=["#89bcca","#d99559","#fff5dc","#51c6a8","#eabe79","#597cdc"][n-20];i(2,2,20,16,a),i(2,18,20,2,r);for(let l=0;l<4;l++)i(2,2+l*4,20,1,"#ffffff5a"),i(5+l%2*9,3+l*4,1,3,"#10365971")}else if(n>=10){let a=["#ff7179","#52eb94","#708ba8","#c58aff","#45eee0","#ebba8d"][n-10];if(i(3,17,18,3,r),n===12||n===15)i(4,11,16,6,a),i(8,7,9,4,a),i(8,7,8,2,s),i(15,13,7,5,"#b6d5dc");else for(let l=0;l<5;l++){let c=l*4+3,h=6+Math.abs(l-2)*2;i(c,h,3,18-h,a),i(c,h,3,2,s),i(c-2,h+4,2,2,a)}}else if(n<3){i(6,13,12,7,s),i(4,12,16,3,o);for(let a=0;a<5;a++){let l=2+Math.abs(a-2)*(n===2?3:2);i(3+a*4,l,3,12-l,"#259a78"),i(1+a*4,l,6,4,e),i(2+a*4,l,3,1,s)}}else if(n<6){for(let a of[4,9,14])i(2,a,20,4,e);for(let a of[4,18])i(a,3,2,18,o),i(a-2,12,6,2,s)}else if(i(11,9,3,10,o),i(7,18,11,2,s),i(6,4,13,8,e),i(8,2,9,12,e),i(9,5,4,5,s),n===7)for(let a of[6,10,16])i(a,11,2,5,e);return'<svg viewBox="0 0 24 22" shape-rendering="crispEdges">'+t+"</svg>"}function _d(n,e,t,i,s){let r=document.createElement("style");r.textContent=vd,document.head.append(r);let o=document.querySelector("main"),a=document.createElement("div");a.id="designer",o.append(a),a.innerHTML='<div id="rail"></div><div id="desk"><div class="band"><strong></strong><span></span></div><div id="rack"></div><div class="bill"><div id="billText"></div><div id="due" class="row"></div></div></div><div id="hint"></div>';let l=P=>document.getElementById(P),c=l("rack"),h=l("rail"),p=l("hint"),f=l("due"),u,m,_={...i.goal},g=0,d=!1,x="",y=!1,v=xd(document.querySelector("canvas"),i,t,{active:()=>!!m,inspect:()=>d,reef:()=>u.reef>=0,pan:()=>!!x||u.tool==="pan",down(P){u.down(P),M()},move(P){u.move(P),M()},up(){u.up(),u.tool==="select"&&u.reef<0&&u.selected&&(g=0),B()},cancel(){u.cancel(),B()}});function M(){t.render(u.plan,u.selected,u.reef,d,!!u.error,u.area,y),p.className=u.error?"warn":"",p.innerText=u.error||u.notice||(d?"\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u9884\u89C8\u65F6\u9501\u5B9A\u7269\u4EF6":u.tool==="pan"?"\u62D6\u52A8\u5E73\u79FB \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u70B9\u300C\u7F16\u8F91\u300D\u7EE7\u7EED\u5E03\u7F6E":u.tool==="floor"?"\u6309\u4F4F\u62D6\u52A8\u8FDE\u7EED\u94FA\u8BBE \xB7 \u6BCF\u6B21\u843D\u7B14\u7B97\u4E00\u6B65":u.tool==="add"?"\u8F7B\u70B9\u6216\u62D6\u52A8\u653E\u7F6E"+ks[u.choice]+" \xB7 \u677E\u624B\u843D\u4F4D":u.tool==="plant"?"\u8F7B\u70B9\u5E95\u7802\u79CD\u4E0B"+Po[u.choice]+" \xB7 \u62D6\u52A8\u8C03\u6574\u4F4D\u7F6E":u.tool==="copy"?"\u62D6\u52A8\u6846\u9009\u5730\u677F\u4E0E\u5BB6\u5177 \xB7 \u677E\u624B\u590D\u5236":u.tool==="paste"?"\u70B9\u9009\u7C98\u8D34\u4F4D\u7F6E\u7684\u5DE6\u4E0A\u89D2":u.reef>=0?"\u62D6\u52A8\u9020\u666F \xB7 \u4EAE\u70B9\u6807\u8BB0\u6839\u90E8 \xB7 \u53CC\u6307\u7F29\u653E":"\u62D6\u52A8\u5C55\u7F38\u6216\u5BB6\u5177 \xB7 \u91D1\u8272\u6807\u8BB0\u4E3A\u901A\u9053\u4E0E\u5EA7\u4F4D\u524D\u65B9")}function w(P=!1){t.frame(u.target,d,P)}function E(P){u.reef=P,u.select(),g=0,x="",d=!1,P>=0&&(u.notice="\u9009\u62E9\u53F3\u4FA7\u9020\u666F\uFF0C\u518D\u70B9\u7F38\u5185\u5E95\u7802 \xB7 \u53EF\u62D6\u52A8\u5DF2\u6709\u9020\u666F"),w()}function T(P=-1){m||(s(),_={...i.goal},m=new Fo(n.record),u=new wc(m,t),o.classList.remove("hide"),o.classList.add("design"),y=!1,E(P),B())}function b(P=!1){m&&(P&&m.commit(n),P&&e.rebuild(null,!1),t.render(P?m.current:m.start,void 0,-1,!0),t.clear(),i.aimAt(1.93),Object.assign(i.goal,_),m=void 0,v.reset(),o.classList.remove("design"))}function S(P){if(!(!m||u.draft)){u.notice=u.error="";try{P()}catch(F){u.error=F.message}m&&B()}}function A(P,F,W,te="",ue=!1){let ce=document.createElement("button");return ce.innerText=F,ce.className=te,ce.disabled=ue,ce.onclick=()=>S(W),P.append(ce),ce}function L(P="row",F=c){let W=document.createElement("div");return W.className=P,F.append(W),W}function U(P,F=""){L("note "+F).innerText=P}function I(P=!1){P?u.project.redo():u.project.undo(),u.select(),x=""}function O(){if(x){x="";return}u.project.changed?x="discard":b()}function B(){let P=u.project,F=u.plan,W=P.base.save,{cost:te,score:ue,list:ce}=Vr(P.base,F),Ve=W.coins-te,We=F.room;c.replaceChildren(),f.replaceChildren(),h.replaceChildren(),a.querySelector("strong").textContent=u.target?u.target.id+" \xB7 \u7F38\u5185\u9020\u666F":"\u81EA\u7531\u5EFA\u9020",a.querySelector(".band span").textContent=u.target?u.target.decor.length+" \u4EF6":"\u7F8E\u89C2 "+ue+" / 100",l("billText").textContent="\u82B1\u8D39 "+te+" \u91D1\u3000 \u4F59 "+Ve+" \u91D1",l("billText").className=Ve<0?"warn":"";let Le=(Y,J,ee=!1)=>A(h,Y,J,ee?"on":"");if(x||(A(h,"\u64A4\u9500",()=>I(),"undo",!P.history.length),A(h,"\u91CD\u505A",()=>I(!0),"undo",!P.future.length),L("cut",h)),d||(Le(u.tool==="pan"?"\u7F16\u8F91":"\u5E73\u79FB",()=>u.select(u.tool==="pan"?"select":"pan"),u.tool==="pan"),Le("\uFF0D",()=>v.zoom(.8)),Le("\uFF0B",()=>v.zoom(1.25)),Le("\u5168\u89C8",()=>w()),u.reef<0?Le("\u5165\u53E3",()=>w(!0)):Le(y?"\u663E\u793A\u9C7C\u7FA4":"\u9690\u85CF\u9C7C\u7FA4",()=>y=!y,y)),Le(d?"\u8FD4\u56DE\u7F16\u8F91":"\u9884\u89C8",()=>{d=!d,w()},d),d&&Le("\u663C\u591C",()=>l("sun").click()),x)x==="discard"?(U("\u653E\u5F03\u672C\u6B21\u4FEE\u6539\uFF1F","brass"),U("\u5C55\u5385\u5C06\u6062\u590D\u8FDB\u5165\u5EFA\u9020\u524D\u7684\u5E03\u5C40\uFF0C\u4E0D\u6263\u91D1\u5E01\u3002\u4E3B\u52A8\u5B58\u4E0B\u7684\u65B9\u6848\u4ECD\u7136\u4FDD\u7559\u3002"),A(f,"\u7EE7\u7EED\u7F16\u8F91",()=>x=""),A(f,"\u653E\u5F03\u4FEE\u6539",()=>b(),"gold")):(U("\u6838\u5BF9\u5EFA\u9020\u6E05\u5355","brass"),U("\u53D7\u5F71\u54CD\u5C55\u7F38\u3000"+(P.affected.join("\u3001")||"\u65E0")),U("\u65B0\u589E\u8D2D\u7F6E\u3000"+(ce.join("\u3001")||"\u65E0")),U("\u5165\u573A\u548C\u89C2\u8D4F\u901A\u9053\u5DF2\u8FDE\u901A \xB7 \u6536\u56DE\u5BB6\u5177\u5B58\u5165\u672C\u5385\u5E93\u5B58","jade"),U("\u4F59\u989D\u3000"+W.coins+" \u2192 "+Ve+" \u91D1"),Ve<0&&U("\u8FD8\u5DEE "+-Ve+" \u91D1\uFF0C\u8BF7\u8C03\u6574\u5E03\u7F6E","warn"),A(f,"\u8FD4\u56DE",()=>x=""),A(f,"\u786E\u8BA4\u5EFA\u9020",()=>b(!0),"gold",Ve<0));else{if(d)U("\u81EA\u7531\u89C2\u8D4F","brass"),U("\u62D6\u52A8\u573A\u666F\u5207\u6362\u89C2\u8D4F\u89D2\u5EA6\uFF0C\u7F29\u653E\u67E5\u770B\u7EC6\u8282\u3002\u672C\u6B21\u5E03\u7F6E\u5C1A\u672A\u7ED3\u7B97\u3002"),L("line"),U("\u672C\u6B21\u5E03\u7F6E","brass"),U("\u5C55\u7F38\u6539\u52A8\u3000"+(P.affected.join("\u3001")||"\u65E0")),U("\u5C55\u5385\u5BB6\u5177\u3000"+F.room.items.length+" \u4EF6"),U("\u65B0\u589E\u8D2D\u7F6E\u3000"+(ce.join("\u3001")||"\u65E0"),"jade"),A(L(),"\u8FD4\u56DE\u4FEF\u89C6\u7F16\u8F91",()=>{d=!1,w()});else if(u.target){let Y=L();if(A(Y,"\u8FD4\u56DE\u5C55\u5385",()=>E(-1)),A(Y,"\u9009\u62E9 / \u79FB\u52A8",()=>u.select(),u.tool==="select"?"on":""),u.piece){U(Po[u.piece.kind]+"   \xB7   "+Math.round(u.piece.size*100)+"%","brass");let ee=L();A(ee,"\u7F29\u5C0F",()=>u.scale(-.18)),A(ee,"\u653E\u5927",()=>u.scale(.18)),A(ee,"\u6536\u56DE",()=>u.remove())}let J=L("tiles");Po.forEach((ee,me)=>A(J,ee,()=>u.select("plant",me),u.tool==="plant"&&u.choice===me?"on":"").insertAdjacentHTML("afterbegin",mh(me+10))),U("\u9020\u666F\u514D\u8D39 \xB7 \u968F\u5C55\u7F38\u4E00\u8D77\u79FB\u52A8\u3001\u65CB\u8F6C\u548C\u6362\u7F38","jade"),A(L(),"\u6E05\u7A7A\u9020\u666F",()=>{P.edit(ee=>ee.poses.find(me=>me.i===u.reef).decor=[]),u.select()},"",!u.target.decor.length)}else{let Y=L("tiles");if(["\u9009\u62E9","\u5730\u677F","\u7EFF\u690D","\u5EA7\u6905","\u706F\u5149","\u65B9\u6848"].forEach((J,ee)=>A(Y,J,()=>{g=ee,u.select(),c.scrollTop=0},ee===g?"on":"")),g===0){let J=u.tank,ee=u.item;if(J||ee){let me=J?t.display(J).asset:void 0;U((me?J.id+" \xB7 "+Rt[me.spec].name:ks[ee.kind])+"\u3000"+(J?.turn??ee?.turn??0)*90+"\xB0","brass");let he=L();A(he,"\u65CB\u8F6C 90\xB0",()=>u.turn(),"on"),ee&&A(he,"\u6536\u56DE",()=>u.remove()),J&&A(he,"\u7F38\u5185\u9020\u666F",()=>E(J.i),"gold"),me&&U("\u5360\u5730 "+Ut(me).cols+" \xD7 "+Ut(me).rows+" \u683C \xB7 \u62D6\u52A8\u91CD\u65B0\u6446\u653E")}else U("\u70B9\u9009\u5C55\u7F38\u6216\u5BB6\u5177\uFF0C\u62D6\u52A8\u79FB\u52A8\u4F4D\u7F6E\u3002\u65CB\u8F6C\u65F6\u540C\u6B65\u8C03\u6574\u89C2\u8D4F\u70B9\u548C\u5EA7\u4F4D\u671D\u5411\u3002","jade");for(let me of F.poses){let he=t.display(me).asset;A(L(),he.id+"   "+Rt[he.spec].name+"   Lv."+he.level,()=>{u.select(),u.selected={type:"tank",i:me.i}},J===me?"on":"")}}else if(g<5){let J=Lr(structuredClone(W.rooms?.[W.wing]??{base:0,tiles:{},items:[]})),ee=L("tiles"),me=g===1;(me?Dr:ks.slice((g-2)*3,(g-1)*3)).forEach((he,ke)=>{let Qe=me?ke:(g-2)*3+ke,N=(J.counts[Qe]??0)-We.items.filter(oe=>oe.kind===Qe).length,it=me?J.floors.includes(Qe)||We.base===Qe||Object.values(We.tiles).includes(Qe)?"\u5DF2\u9009":Ir[Qe]+" \u91D1":N>0?"\u5E93\u5B58 "+N:Bs[Qe]+" \u91D1",j=me?"floor":"add",ne=A(ee,he,()=>u.select(j,Qe),u.tool===j&&u.choice===Qe?"on":"");ne.insertAdjacentHTML("afterbegin",mh(me?20+Qe:Qe)),ne.insertAdjacentHTML("beforeend","<small>"+it+"</small>")}),me?(A(L(),"\u6574\u5385\u94FA\u8BBE",()=>P.edit(he=>{he.room.base=u.choice,he.room.tiles={}}),"",u.tool!=="floor"),U("\u540C\u6B3E\u5730\u677F\u672C\u5385\u4E70\u65AD\uFF0C\u6309\u4F4F\u62D6\u52A8\u8FDE\u94FA\u3002","jade")):U("\u9009\u62E9\u6B3E\u5F0F\uFF0C\u518D\u70B9\u7A7A\u5730\u653E\u7F6E\u3002\u5207\u56DE\u300C\u9009\u62E9\u300D\u53EF\u79FB\u52A8\u3001\u65CB\u8F6C\u548C\u6536\u56DE\u3002","jade")}else{let J=L();if(A(J,"\u6846\u9009\u590D\u5236",()=>u.select("copy"),u.tool==="copy"?"on":""),A(J,"\u7C98\u8D34",()=>u.select("paste"),u.tool==="paste"?"on":"",!u.paste),su(P.base)){U("\u793A\u4F8B\u5E03\u5C40 \xB7 \u53EF\u64A4\u9500","brass");let ee=L();for(let[me,he]of["\u8D1D\u58F3\u5E7F\u573A","\u661F\u5149\u957F\u5ECA"].entries())A(ee,he,()=>{P.edit(ke=>ru(ke,!!me)),u.select(),w(),u.notice="\u5DF2\u8F7D\u5165"+he+" \xB7 \u9884\u89C8\u540E\u53EF\u7EE7\u7EED\u4FEE\u6539"})}U("\u5E03\u5C40\u65B9\u6848 \xB7 \u672C\u5385\u4E13\u7528","brass");for(let ee=0;ee<3;ee++){let me=L();A(me,(P.slots[ee]?"\u8986\u76D6 ":"\u5B58\u5165 ")+["A","B","C"][ee],()=>{P.saveSlot(n,ee),u.notice="\u65B9\u6848\u5DF2\u4FDD\u5B58 \xB7 \u5C1A\u672A\u5E94\u7528\u5230\u5C55\u5385"}),A(me,"\u8F7D\u5165\u8349\u7A3F",()=>{P.load(ee),u.select(),w()},"",!P.slots[ee])}U("\u4FDD\u5B58\u4F4D\u7F6E\u548C\u88C5\u9970\uFF0C\u4E0D\u590D\u5236\u9C7C\u548C\u5E93\u5B58\u3002\u8F7D\u5165\u540E\u53EF\u64A4\u9500\u3002")}}A(f,"\u53D6\u6D88",O),A(f,"\u7ED3\u7B97\u5EFA\u9020",()=>{x="pay",c.scrollTop=0},"gold",!P.changed)}M()}return window.addEventListener("keydown",P=>{m&&(P.key==="Escape"||P.key===" "||P.key==="r"||P.ctrlKey||P.metaKey)&&(P.stopImmediatePropagation(),P.key==="Escape"&&S(O),!x&&P.key==="r"&&!d&&S(()=>u.turn()),!x&&(P.ctrlKey||P.metaKey)&&["y","z"].includes(P.key.toLowerCase())&&(P.preventDefault(),S(()=>I(P.shiftKey||P.key.toLowerCase()==="y"))))},!0),l("build").onclick=()=>T(),{open:T,get active(){return!!m},resize(){m&&w()},state(){if(!m)return null;let P=(W,te)=>t.inspectPoint({x:Vt(W),z:Tt(te)}),F=u.target&&t.display(u.target);return{tool:u.tool,reef:u.reef,tab:g,inspect:d,dialog:x,selected:u.selected,error:u.error,undo:m.history.length,redo:m.future.length,plan:u.plan,cost:Vr(m.base,u.plan).cost,grid:[P(0,0),P(1,0),P(0,1)],basin:F&&t.inspectPoint(F,.86),anchors:F&&u.target?.decor.map(W=>{let te=$i(F,W);return t.inspectPoint(t.at(u.target,te.x,te.z),.86)})}}}}function Kx(){let e=new Uint8Array(262144),t=zn(427),i=Array.from({length:64},()=>[t()*.8+.1,t()*.8+.1]);for(let r=0;r<256*256;r++){let o=r%256/256,a=Math.floor(r/256)/256,l=8*o+.28*de(je*a*2+de(o*je*3))+.08*Re(a*je*7),c=8*a+.24*Re(o*je*2)+.18*de(je*(o*4+a*3)),h=99,p=99;for(let f=Math.floor(c)-1;f<=Math.floor(c)+1;f++)for(let u=Math.floor(l)-1;u<=Math.floor(l)+1;u++){let m=i[(f+16)%8*8+(u+16)%8],_=(u+m[0]-l)**2+(f+m[1]-c)**2;_<h?(p=h,h=_):_<p&&(p=_)}e[r*4]=255*Math.exp(-16*(p-h)),e[r*4+1]=128+55*de(kn*6*o+Re(a*je*4))+53*Re(je*(o*4+a*2)),e[r*4+2]=128+70*de(kn*8*a+de(o*je*5))+42*de(je*(a*8+o*7)),e[r*4+3]=t()*255}let s=new Xi(e,256,256);return s.wrapS=s.wrapT=sr,s.minFilter=s.magFilter=Xt,s.needsUpdate=!0,s}var Vn={clock:{value:0},waves:{value:Kx()},aspect:{value:1.78},sun:{value:1},shadows:{value:Array.from({length:5},()=>new pt)}},Qx=`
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
`;var Mr=Qx;var ut=1652054,si=1667970,st=15841377,Ot=16772030,Hn=8519674,Gn={value:1},un=class extends Si{box(e,t,i,s,r,o,a,l=0){let c=[s,r,o];for(let h=0;h<3;h++)for(let p of[-1,1])this.grid(1,1,(f,u)=>{let m=[e,t,i],_=(h+1)%3,g=(h+2)%3;return m[h]+=p*c[h]/2,m[_]+=(f-.5)*c[_],m[g]+=(u-.5)*c[g],[m,a,l]})}drum(e,t,i,s,r,o,a=0,l=40){this.tube([e,t-r/2,i],[e,t+r/2,i],s,s,o,o,l,a),this.grid(l,1,(c,h)=>[[e+s*h*Re(je*c),t+r/2,i+s*h*de(je*c)],o,a])}},Rs=new ct({uniforms:{...Vn,day:Gn},side:Lt,vertexShader:`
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
}`,fragmentShader:"varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}"});function wi(n){return new qe(n.finish(),Rs)}var ev=new ct({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.015,.045,.12,.62*pow(max(0.,1.-dot(q,q)),2.));}"}),tv=new It;function Ti(n,e,t,i){let s=new qe(tv,ev);return s.rotation.x=-Math.PI/2,s.position.set(n,.012,e),s.scale.set(t,i,1),s.renderOrder=-2,s.layers.set(1),s}function nv(n,e){let t=e===2?.29:.25,i=[Ot,7376353,2795168][e];n.tube([0,.04,0],[0,.48,0],.19,t,i,i,10),n.drum(0,.49,0,t+.028,.08,st,3,10),n.drum(0,.105,0,.216,.065,ut,0,10),n.drum(0,.54,0,t,.022,5713992,0,10);for(let s=0;s<16;s++){let r=s*2.4,o=(e===0?1.29:e===1?.58:.71)*(1-s/31),a=.15+s*.025;if(n.grid(2,9,(l,c)=>{let h=(l-.5)*(.18+.1*(e===2?1:0))*de(c*Math.PI),p=a*c;return[[Re(r)*p-de(r)*h,.51+o*de(c*2.38)+Math.abs(h)*.56,de(r)*p+Re(r)*h],l===.5?11659626:s%2?4377206:1213033,0,.034*c*c]}),e===1&&s<8){let l=.245*Re(r),c=.245*de(r),h=1.15+.09*Re(2*r);for(let p=0;p<6;p++)n.oval([l+.083*Re(p),h+.04*de(2*p),c+.083*de(p)],[.092,.096,.092],p%2?16753608:13596092,5);n.oval([l,h+.09,c],[.065,.06,.066],16767887,6)}}}function iv(n,e){let t=[ut,2832745,1274729][e-3],i=[14385736,4306636,16768689][e-3];for(let s of[-1,1])n.box(.91*s,.55,-.24,.105,1.08,.11,t),n.box(.91*s,.3,.23,.105,.58,.11,t),n.box(.91*s,.69,0,.14,.095,.69,st,3),n.drum(.91*s,1.12,-.24,.084,.12,st,3,8);n.box(0,.41,0,1.88,.13,.55,t);for(let s=0;s<4;s++)n.box(0,.524,(s-1.5)*.154,1.87,.123,.145,e===3&&s%2?16758632:i),n.box(0,.68+s*.128,-.268,1.88,.119,.11,s===3?st:i);if(e===4)for(let s of[-1,1]){n.box(.43*s,.846,-.18,.82,.42,.14,2386059);for(let r=-1;r<=1;r++)n.box(.43*s+r*.21,.86,-.098,.044,.044,.04,Ot)}if(e===5)for(let s=-4;s<=4;s++)n.box(.18*s,.89,-.195,.077,.39,.08,si)}function sv(n,e){let t=e===7?1.62:1.93,i=[16767106,14200319,8715007][e-6];if(n.drum(0,.11,0,.255,.22,ut,0,8),n.drum(0,.236,0,.21,.065,st,3,8),n.drum(0,t/2,0,.063,t,si,0,8),n.drum(0,t-.3,0,.18,.077,st,3,8),e===7){n.oval([0,t+.12,0],[.37,.28,.37],i,12,1),n.drum(0,t+.01,0,.394,.064,16358348,1,12);for(let r=0;r<8;r++)n.grid(1,9,(o,a)=>[[.25*Re(r*je/8)+.064*de(a*5+r)+o*.035,t-a*(.49+.1*Re(r)),.25*de(r*je/8)],a<.65?i:Hn,1,.046*a])}else if(e===8)n.tube([0,t-.26,0],[0,t+.14,0],.055,.295,6001919,i,5,1),n.tube([0,t+.14,0],[0,t+.54,0],.295,.008,i,Ot,5,1),n.drum(0,t+.13,0,.32,.047,st,3,5);else{n.drum(0,t,0,.214,.52,i,1,8),n.tube([0,t+.26,0],[0,t+.46,0],.33,.058,ut,st,8,3);for(let r of[-.16,.16])for(let o of[-.16,.16])n.box(r,t,o,.037,.56,.037,st,3)}let s=new qe(new It,new ct({transparent:!0,depthWrite:!1,blending:ei,uniforms:{tint:{value:new Ye(i)}},vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(p*3.,0.,0.));}",fragmentShader:"varying vec2 p;uniform vec3 tint;void main(){gl_FragColor=vec4(tint,.67*exp(-dot(p,p)*19.));}"}));return s.position.y=t,s.renderOrder=6,s}function yd(n){let e=Array.from({length:9},(i,s)=>{let r=new un,o=new Et,a=s>=3&&s<=5;return s<3?nv(r,s):a?iv(r,s):o.add(sv(r,s)),o.add(wi(r),Ti(0,0,a?3:1.55,1.37)),o}),t=[];return i=>{for(;t.length>i.length;)t.pop().removeFromParent();i.forEach((s,r)=>{t[r]?.userData.kind!==s.kind&&(t[r]?.removeFromParent(),t[r]=e[s.kind].clone(),t[r].userData.kind=s.kind,n.add(t[r])),t[r].position.set(Vt(s.col),0,Tt(s.row)),t[r].rotation.y=(s.turn??0)*Math.PI/2})}}function bd(n){let e=n.catalogSize??(n.stock.length<=24?12:zt),t=i=>i>=e?i-e+zt:i;if(e<zt){let i=Array(Mn.length).fill(0);n.stock.forEach((s,r)=>i[t(r)]=s),n.stock=i;for(let s of n.exhibits??[])s.residents=s.residents.map(t);if(n.best){let s=Array(Mn.length).fill(null);n.best.forEach((r,o)=>{r&&(s[t(o)]={...r,id:t(r.id)})}),n.best=s}if(n.heldScores&&(n.heldScores=Object.fromEntries(Object.entries(n.heldScores).map(([s,r])=>[t(+s),r]))),n.pending&&(n.pending={...n.pending,id:t(n.pending.id)}),n.brood){n.brood.parents=n.brood.parents.map(t);for(let s of n.brood.children)s.id=t(s.id)}}return n.catalogSize=zt,n.stock=Mn.map((i,s)=>n.stock[s]??0),n.best&&(n.best=Mn.map((i,s)=>n.best[s]??null)),n}function xt(n,e){if(!n)throw Error(e)}var vt=(n,e=Number.MAX_SAFE_INTEGER,t=0)=>Number.isSafeInteger(n)&&n>=t&&n<=e;function Tc(n,e=!1){xt(n,"\u672A\u53D1\u73B0\u540C\u6E90\u5B58\u6863\uFF0C\u8BF7\u5BFC\u5165 JSON \u6216\u4F53\u9A8C\u793A\u4F8B\u9986");let t;try{t=JSON.parse(n)}catch{throw Error("JSON \u635F\u574F\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u51FA")}xt(t&&typeof t=="object","\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u9986\u85CF");let i=t.version;xt((i===void 0||i===1)&&[void 0,12,48].includes(t.catalogSize),"\u4E0D\u652F\u6301\u7684\u5B58\u6863\u7248\u672C"),xt(vt(t.coins)&&Array.isArray(t.stock)&&t.stock.length<=192&&t.stock.every(u=>vt(u,1e6)),"\u91D1\u5E01\u6216\u5E93\u5B58\u5F02\u5E38"),xt(Array.isArray(t.tanks)&&t.tanks.length<=500&&Array.isArray(t.exhibits)&&t.exhibits.length===t.tanks.length,"\u5C55\u7F38\u4E0E\u5C45\u6C11\u5217\u8868\u4E0D\u5339\u914D\uFF0C\u8BF7\u4ECE\u539F\u7248\u91CD\u65B0\u5BFC\u51FA");let s=[];(t.catalogSize??(t.stock.length<=24?12:48))===12&&(xt(!t.individuals?.length&&t.stock.length<=24,"\u65E7\u7248\u7269\u79CD\u8868\u4E0E\u4E2A\u4F53\u6863\u6848\u4E0D\u5339\u914D"),s.push("\u5DF2\u6309\u65E7\u8868\u8F6C\u6362\u5F02\u8272\u7F16\u53F7")),bd(t),t.rank??=1,t.wing??=0,t.tickets??=0,t.photos??=0,xt(vt(t.rank,30,1)&&vt(t.wing,Dn(t.rank)-1),"\u5C55\u5385\u7B49\u7EA7\u5F02\u5E38");for(let u of[t.tickets,t.photos,t.press??0,t.decorBuzz??0,t.rests??0,t.premium??0,t.starPhotos??0,t.decorIncome??0])xt(vt(u),"\u7ECF\u8425\u7EDF\u8BA1\u5F02\u5E38");let o=10+5*jn(t.rank);t.tankIds??=t.tanks.map((u,m)=>"T"+(m+1)),xt(Array.isArray(t.tankIds)&&t.tankIds.length===t.tanks.length&&t.tankIds.every(u=>typeof u=="string"&&/^T[0-9]+$/.test(u))&&new Set(t.tankIds).size===t.tanks.length,"\u5C55\u7F38\u7F16\u53F7\u5F02\u5E38"),gu(t,e);let a=!t.individuals;t.individuals??=[],xt(Array.isArray(t.individuals),"\u4E2A\u4F53\u5217\u8868\u635F\u574F");let l=new Map(t.individuals.map(u=>[u.uid,u])),c=1;for(let u of t.individuals)xt(vt(u.uid,1e9,1)&&vt(u.kind,191)&&vt(u.score,1e3)&&l.get(u.uid)===u,"\u91CD\u590D\u6216\u635F\u574F\u7684\u4E2A\u4F53\u7F16\u53F7 "+u.uid),c=Math.max(c,u.uid+1);let h=new Set,p=new Set,f=new Set(t.exhibits.flatMap(u=>u.uids??[]));if(t.tanks.forEach((u,m)=>{let _=u.wing??0,g=t.tankIds[m],d=t.exhibits[m];t.wide||(u.col+=8),xt(vt(_,Dn(t.rank)-1)&&vt(u.col,27,1)&&vt(u.row,o-2,3)&&vt(u.level,5,1),g+" \u8D8A\u754C\u6216\u7B49\u7EA7\u65E0\u6548"),Do(u,t.fleet.active[m],o,_,p,new Set),e&&m===0&&!d.decor&&(d.decor=Array.from({length:18},(x,y)=>({kind:[2,1,0,4,5,3][y%6],size:1.04+.44*Math.cos(y*2.5),x:(y+.5)/18,y:.64+.047*Math.sin(y*2.5)}))),d.decor??=[],d.scores??=[],d.uids??=[],xt(Array.isArray(d.decor)&&d.decor.length<=500&&d.decor.every(x=>vt(x.kind,5)&&[x.x,x.y,x.size].every(Number.isFinite)&&x.x>=0&&x.x<=1&&x.y>=0&&x.y<=1&&x.size>0&&x.size<=3),g+" \u9020\u666F\u5F02\u5E38"),xt(Array.isArray(d.residents)&&Array.isArray(d.scores)&&Array.isArray(d.uids)&&d.scores.length<=d.residents.length&&d.uids.length<=d.residents.length,g+" \u4E2A\u4F53\u6761\u76EE\u6570\u91CF\u5F02\u5E38"),d.residents.length>wn(t.fleet.active[m],t.rank)&&s.push(g+" \u8D85\u5BB9\uFF0C\u5DF2\u5B8C\u6574\u4FDD\u7559"),d.residents.forEach((x,y)=>{let v=d.uids[y],M=d.scores[y]??l.get(v)?.score??0;xt(vt(x,191)&&vt(M,1e3),g+" \u7269\u79CD\u6216\u8BC4\u5206\u5F02\u5E38");let w=l.get(v);if(v==null){let E=t.individuals.filter(T=>!f.has(T.uid)&&!h.has(T.uid)&&T.kind===x&&T.score===M);for(xt(E.length<=1,g+" \u7F3A\u5931 UID\uFF0C\u5B58\u5728\u591A\u4E2A\u76F8\u540C\u4E2A\u4F53");f.has(c);)c++;w=E[0]??{uid:c++,kind:x,score:M,source:"\u65E7\u6863\u8FC1\u5165"},s.push(g+" \u7B2C "+(y+1)+" \u4F4D\u6620\u5C04\u81F3 #"+w.uid)}else xt(vt(v,1e9,1)&&!h.has(v),g+" \u91CD\u590D\u6216\u65E0\u6548 UID "+v);w||(xt(a,g+" \u627E\u4E0D\u5230\u4E2A\u4F53 #"+v),w={uid:v,kind:x,score:M,source:"\u65E7\u6863\u8FC1\u5165"}),xt(w.kind===x&&w.score===M,g+" \u4E2A\u4F53\u4E0E\u6863\u6848\u4E0D\u7B26 #"+w.uid),l.has(w.uid)||(t.individuals.push(w),l.set(w.uid,w)),h.add(w.uid),d.uids[y]=w.uid,d.scores[y]=M})}),a){let u=t.stock.slice();for(let m of[0,2,1,0,1,2])u[m]++;for(let m of t.individuals)u[m.kind]--;xt(u.reduce((m,_)=>m+Math.max(_,0),0)<1e5,"\u5E93\u5B58\u5F02\u5E38"),u.forEach((m,_)=>{for(let g=0;g<m;g++){for(;l.has(c);)c++;t.individuals.push({uid:c++,kind:_,score:t.heldScores?.[_]?.[g]??0,source:"\u65E7\u6863\u8FC1\u5165"})}})}t.wide=!0;for(let[u,m]of Object.entries(t.rooms??{})){xt(vt(+u,Dn(t.rank)-1)&&m&&Array.isArray(m.items)&&m.tiles,"\u88C5\u4FEE\u8BB0\u5F55\u5F02\u5E38"),xt(vt(m.base,5)&&Object.entries(m.tiles).every(([_,g])=>vt(+_,29*(o+1)-1)&&vt(g,5)),"\u5730\u677F\u8BB0\u5F55\u5F02\u5E38"),m.owned&&xt(Array.isArray(m.owned.floors)&&m.owned.floors.every(_=>vt(_,5))&&Array.isArray(m.owned.counts)&&m.owned.counts.every(_=>vt(_)),"\u672C\u5385\u5BB6\u5177\u5E93\u5B58\u5F02\u5E38");for(let _ of m.items)xt(vt(_.kind,8)&&vt(_.col,28)&&vt(_.row,o),"\u5BB6\u5177\u8D8A\u754C");for(let _ of Lo(m.items,o)){let g=+u*2e3+_;xt(!p.has(g),"\u5BB6\u5177\u91CD\u53E0\u6216\u8D8A\u754C"),p.add(g)}}return{save:t,notes:s,count:h.size,reserve:t.individuals.length-h.size}}var rv=[[30,24,14,0,4,19,0,9,0,0,0,0],[14,18,16,19,0,0,9,0,5,19,0,0],[0,0,0,25,0,23,0,13,0,24,10,5]],gh=[180,220,285,235,400,245,360,350,400,290,365,400,...$n.map(n=>n.points)],ES=rv.map((n,e)=>ci.flatMap((t,i)=>t.zones.includes(e)?[[i,n[i]??$n[i-12].weight,gh[i]]]:[]));function ov(n,e=0){let t=gh[Dt(n)]>=350?12:0,i=n>=zt?16:0,s=e>=640?6+Math.floor((e-640)/20):0;return{species:t,colour:i,grade:s,points:t+i+s}}function Md(n){let e=new Set,t=(n.exhibits??[]).map(i=>{let s=0,r=i.residents.map((a,l)=>{e.add(Dt(a));let c=i.scores?.[l]??0,h=ov(a,c);return s+=h.points,{id:a,score:c,slot:l,...h}}),o=r.filter(a=>a.points>0).sort((a,l)=>l.points-a.points||l.score-a.score)[0];return{power:s,star:o,fish:r}});return{tanks:t,appeal:t.reduce((i,s)=>i+s.power,0),stockBonus:cu(t.reduce((i,s)=>i+s.fish.length,0)),diversity:eu(e.size)}}var Sr=class{constructor(e){this.save=e;this.display=Md(e),this.decor=Kc(e),e.decorBuzz=Math.min(Jc,e.decorBuzz??0),e.scenePhotos??=0,e.rests??=0,e.decorIncome??=0,e.press??=0,e.premium??=0,e.starPhotos??=0}save;display;decor;decorFade=0;fade=0;refreshDecor(){this.decor=Kc(this.save),this.decor.points||(this.save.decorBuzz=0,this.decorFade=0)}get decorHeat(){return this.save.decorBuzz??0}get decorExtra(){return this.decor.fee+this.premium-Zc(this.display.appeal+this.buzz)}snapScene(){this.save.scenePhotos++,this.save.decorBuzz=Math.min(Jc,this.decorHeat+1)}refresh(){this.display=Md(this.save),this.display.appeal||(this.save.press=0,this.fade=0)}power(e){return this.display.tanks[e]?.power??0}get buzz(){return this.save.press??0}get value(){return Math.min(100,this.display.appeal+this.buzz+this.decor.popularity+this.decorHeat)}get premium(){return Zc(this.value)}get bonus(){return _u(this.save.rank)}get base(){let e=this.save.tanks.reduce((t,i,s)=>t+(this.save.exhibits?.[s]?.residents.length?i.level:0),0);return 3+tu(e)+this.display.diversity+this.display.stockBonus+this.bonus}get price(){return this.base+this.premium+this.decor.fee}get flow(){return nu(this.value,jn(this.save.rank))}tick(e){this.decorHeat>0&&(this.decorFade+=e)>=10&&(this.decorFade=0,this.save.decorBuzz=this.decorHeat-1),this.buzz>0&&(this.fade+=e)>=8&&(this.fade=0,this.save.press=this.buzz-1)}photo(e){this.power(e)&&(this.save.starPhotos++,this.save.press=Math.min(15,this.buzz+2))}get report(){return{popularity:this.value,photoBuzz:this.buzz,decor:{fee:this.decor.fee,extra:this.decorExtra,popularity:this.decor.popularity,heat:this.decorHeat,ratings:this.decor.rooms.map(e=>e.score)},basePrice:this.base,premium:this.premium,flow:this.flow,...this.display}}};function Sd(n){return 108+n%5*21}function wd(n,e,t){return{id:n,x:e,z:t,phase:"queue",age:0,look:0,cell:-1,path:[],target:null,angle:-Math.PI/2,distance:0,pace:0,sideX:0,sideZ:0,visited:[],rested:!1}}var Td=()=>({sold:0,revenue:0,base:0,premium:0,decor:0,photos:0,rests:0,departed:0});function Rc(){return{serial:0,lastSale:0,day:"",daily:Td(),time:0,arrival:0,people:[],rooms:{},flash:0,amount:0}}var Is=n=>n.phase==="queue"||n.phase==="pay",ri=1/60;function Ps(n,e){n.phase=e,n.age=0}function Ac(n,e){let t=e-n.angle;n.angle+=Math.atan2(Math.sin(t),Math.cos(t))*.155}function Ec(n,e,t=!1){let i=e.x-n.x,s=e.z-n.z,r=Math.hypot(i,s);if(r<.001)return!0;Ac(n,Math.atan2(i,s));let o=1.32+n.id%4*.106,a=Math.min(r,ri*o*Math.min(1,n.pace+.086,t?1:Math.sqrt(r*3.6)));return n.x+=a*i/r,n.z+=a*s/r,n.distance+=a,n.pace+=(a/ri/o-n.pace)*.47,r<=a}var Cc=class{constructor(e,t,i=!1){this.save=e;this.state=t;this.sample=i;if(this.rep=new Sr(e),this.floor=pn(e,i),!t.serial){let s=this.floor.front;for(let r=0;r<3;r++)t.people.push(wd(++t.serial,-1.46+r*.94,s+1.41));t.arrival=2}}save;state;sample;rep;floor;rebuild(){this.floor=pn(this.save,this.sample),this.rep.refresh(),this.rep.refreshDecor()}remainder=0;get count(){return this.state.people.filter(e=>!Is(e)&&e.phase!=="out").length}advance(e,t){let i=this.state;for(t!==i.day&&(i.day=t,i.daily=Td()),this.remainder+=e;this.remainder+1e-9>=ri;)this.remainder-=ri,this.tick()}sale(e){let t=this.state,i=this.rep,s=t.daily;e.id>t.lastSale&&(t.lastSale=e.id,t.amount=i.price,t.flash=1.32,s.sold++,s.revenue+=i.price,s.base+=i.base,s.premium+=i.premium,s.decor+=i.decor.fee,this.save.coins+=i.price,this.save.tickets++,this.save.premium+=i.premium,this.save.decorIncome+=i.decorExtra),Ps(e,"enter")}next(e){let{stops:t,seats:i,route:s,exit:r}=this.floor,o=f=>!this.state.people.some(u=>u!==e&&u.target?.cell===f.cell),a=t.filter(f=>o(f)&&!e.visited.includes(f.index)),l=f=>(e.id*137+f.cell*43)%101+Math.min(65,this.rep.power(f.index));a.sort((f,u)=>l(u)-l(f));let c;e.visited.length&&!e.rested&&e.distance*35>=Sd(e.id)&&(c=i.filter(o).sort((f,u)=>Math.abs(f.cell-e.cell)-Math.abs(u.cell-e.cell))[0]),!c&&e.visited.length<2+e.id%2&&(c=a[0]),e.target=c??null;let h=new Set(this.state.people.flatMap(f=>f!==e&&f.target?[f.target.cell]:[])),p=c?.cell??r;e.path=s(e.cell,p,h)??s(e.cell,p)??[],Ps(e,c?"walk":"leave")}tick(){let e=this.state,{front:t,entrance:i}=this.floor;e.time+=ri,e.flash=Math.max(0,e.flash-ri),this.rep.tick(ri);let s=e.people.filter(Is);if((e.arrival-=ri)<=0&&s.length<4&&e.people.length<13+Math.ceil(this.rep.value*.09)+this.floor.last-10){let r=wd(++e.serial,2.5,t+1.41);e.people.push(r),s.push(r),e.arrival=jh(this.save.wing??0,this.floor.stops.length>3)/this.rep.flow}for(let r of e.people){r.age+=ri;let o=r.distance;switch(r.phase){case"queue":{let c=s.indexOf(r);Ec(r,{x:-1.46+c*.94,z:t+1.41})&&c===0&&Ps(r,"pay");break}case"pay":Ac(r,-Math.PI/2),r.age>=1.65/this.rep.flow&&this.sale(r);break;case"enter":Ec(r,Li(i))&&(r.cell=i,this.next(r));break;case"leave":case"walk":r.path.length?Ec(r,Li(r.path[0]),r.path.length>1)&&(r.cell=r.path.shift()):r.target?r.target.seat?(this.save.rests++,e.daily.rests++,r.rested=!0,Ps(r,"rest")):(r.visited.push(r.target.index),Ps(r,"watch")):Ps(r,"out");break;case"watch":Ac(r,r.target.angle),r.age>2+r.id%3*.54&&((r.id+r.visited.length)%3||this.rep.power(r.target.index)?Ps(r,"photo"):this.next(r));break;case"photo":r.age>=.68&&r.age<.68+ri&&(e.daily.photos++,this.save.photos++,this.rep.photo(r.target.index)),r.age>1.5&&this.next(r);break;case"rest":Ac(r,r.target.angle),r.age>=4.2&&this.next(r);break;case"out":Ec(r,{x:3.66,z:t+2.86})&&(e.daily.departed++,r.cell=-2);break}o===r.distance&&(r.pace*=.78),r.look=(r.look??0)*.92+(r.phase==="watch"||r.phase==="photo"?.08:0);let a=0,l=0;if(r.pace>.1&&!Is(r))for(let c of e.people){if(c===r)continue;let h=r.x-c.x,p=r.z-c.z,f=Math.hypot(h,p);if(f>1.23)continue;let u=Math.sin(r.angle),m=Math.cos(r.angle),_=h*m-p*u,g=Math.max(0,1-Math.abs(_)/.65)*Math.min(1,(1.23-f)*1.65);a+=m*g,l-=u*g}r.sideX+=.14*(.24*Math.tanh(a*1.6)-r.sideX),r.sideZ+=.14*(.24*Math.tanh(l*1.6)-r.sideZ)}e.people=e.people.filter(r=>r.cell!==-2)}};function Ed(){let{save:n}=Tc(JSON.stringify({rank:1,wide:!0,catalogSize:48,coins:520,stock:Array(192).fill(0),tanks:[{col:5,row:6,level:1},{col:23,row:6,level:3}],exhibits:[{residents:[0,1,0,1,0],scores:[870,630,0,0,0]},{residents:[33,33,33,33,33],scores:[940,0,0,0,0]}]}),!0);return n.individuals=n.individuals?.slice(0,10),{format:"sea3d-1",save:n,sample:!0,shift:Rc()}}function Ad(n){let e=Tc(n);for(let t=0;t<Dn(e.save.rank);t++)pn({...e.save,wing:t},!1);return{...e,record:{format:"sea3d-1",save:e.save,shift:Rc(),sample:!1}}}function vo(n){let e=JSON.parse(n);if(e?.format!=="sea3d-1"||typeof e.sample!="boolean")throw Error("3D \u5B58\u6863\u7248\u672C\u4E0D\u517C\u5BB9");let{save:t}=Tc(JSON.stringify(e.save),e.sample),i=e.shift;if(!i||!Array.isArray(i.people)||!i.rooms||!i.daily||!Number.isSafeInteger(i.serial)||!Number.isSafeInteger(i.lastSale)||!Number.isFinite(i.time)||i.lastSale>i.serial)throw Error("\u8425\u4E1A\u6570\u636E\u635F\u574F");if(![i.time,i.arrival,i.amount,i.flash].every(Number.isFinite)||!Object.keys(Rc().daily).every(s=>Number.isSafeInteger(i.daily[s]))||!Object.values(i.rooms).every(Array.isArray))throw Error("\u8425\u4E1A\u7EDF\u8BA1\u5F02\u5E38");if(e.sample&&(t.tanks.length!==2||t.rank!==1))throw Error("\u793A\u4F8B\u9986\u5E03\u5C40\u5F02\u5E38");for(let s=0;s<Dn(t.rank);s++)pn({...t,wing:s},e.sample);for(let s of[...i.people,...Object.values(i.rooms).flat()])if(s.sideX??=0,s.sideZ??=0,![s.sideX,s.sideZ,s.x,s.z,s.id,s.age,s.angle,s.distance].every(Number.isFinite)||!Array.isArray(s.path)||!Array.isArray(s.visited)||!["queue","pay","watch","photo","rest","walk","leave","out","enter"].includes(s.phase)||["watch","photo","rest"].includes(s.phase)&&!s.target)throw Error("\u6E38\u5BA2\u8BB0\u5F55\u65E0\u6548");return{...e,save:t}}var ji="seabreeze-3d-v1",Cd=()=>localStorage.getItem("seabreeze-v1"),Pc=class{record=Ed();error="";previous=null;invalid=!1;get readOnly(){return this.invalid}constructor(){try{this.previous=localStorage.getItem(ji),this.previous&&(this.record=vo(this.previous))}catch{this.invalid=!0,this.error="\u65E0\u6CD5\u8BFB\u53D6 3D \u8FDB\u5EA6\uFF0C\u5F53\u524D\u4E3A\u793A\u4F8B\u9884\u89C8\u3002\u53EF\u5C1D\u8BD5\u6062\u590D\u5907\u4EFD\u3002"}}backup(){let e=localStorage.getItem(ji+".bak");if(!e)throw Error("\u8FD8\u6CA1\u6709\u53EF\u6062\u590D\u7684\u5907\u4EFD");return vo(e)}alternate(){let e=localStorage.getItem(ji+(this.record.sample?".mine":".demo"));if(e)return vo(e);if(!this.record.sample)return Ed();throw Error("\u8BF7\u5148\u5BFC\u5165\u4F60\u7684\u9986\u85CF")}write(e=this.record){try{if(this.invalid&&e===this.record)return!1;if(localStorage.getItem(ji)!==this.previous)throw Error("\u5176\u4ED6\u9875\u9762\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u7EE7\u7EED");let t=JSON.stringify(e);return t!==this.previous&&(this.previous&&!this.invalid&&(e!==this.record&&this.record.sample!==e.sample&&localStorage.setItem(ji+(this.record.sample?".demo":".mine"),JSON.stringify(this.record)),(e!==this.record||!localStorage.getItem(ji+".bak"))&&localStorage.setItem(ji+".bak",e===this.record?this.previous:JSON.stringify(this.record))),localStorage.setItem(ji,t),this.previous=t),this.invalid=!1,this.error="",this.record=e,!0}catch(t){return this.error="\u4FDD\u5B58\u5931\u8D25\uFF0C\u53EF\u91CD\u8BD5\u6216\u5BFC\u51FA\u3002"+String(t),!1}}switchWing(e){let t=structuredClone(this.record),i=t.shift;return i.rooms[t.save.wing]=i.people.filter(s=>!Is(s)),t.save.wing=e,i.people=i.rooms[e]??[],delete i.rooms[e],i.arrival=0,this.write(t)}};function Rd(n){let e=document.createElement("a"),t=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));e.href=t,e.download="\u6211\u7684\u6C34\u65CF\u4E16\u754C-3D.json",e.click(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}function Ls({save:n},e,t,i=""){let{col:s,row:r}=n.tanks[e],o=n.fleet.active[e];return{i:e,id:o.id,action:t,revision:n.fleet.revision,choice:i,col:s,row:r,light:o.light,remove:[],add:[]}}function Ds(n,e){let t=n.save,i=t.fleet,s=i.active[e.i];if(!s||e.revision!==i.revision||s.id!==e.id||(t.tanks[e.i].wing??0)!==t.wing)throw Error("\u5C55\u4F4D\u5DF2\u6539\u53D8\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");let r={...s},o=0;switch(e.action){case"upgrade":if(s.level>=5)throw Error("\u5DF2\u8FBE\u5230\u6700\u9AD8\u7B49\u7EA7");o=Io(s),r.level++;break;case"buy":{let h=e.choice;if(!kr.includes(h))throw Error("\u672A\u77E5\u89C4\u683C");let p=1,f=new Set([...i.active,...i.stock].map(u=>u.id));for(;f.has("T"+p);)p++;r={id:"T"+p,spec:h,level:1,light:0},o=Rt[h].price;break}case"reuse":{let h=i.stock.find(p=>p.id===e.choice);if(!h)throw Error("\u4ED3\u5E93\u4E2D\u5DF2\u6CA1\u6709\u8FD9\u53E3\u7F38");r={...h};break}case"light":if(s.spec!=="cylinder"||!Number.isInteger(e.light)||!ls[e.light])throw Error("\u706F\u8272\u4E0D\u53EF\u7528");r.light=e.light;break;case"move":case"residents":break;default:throw Error("\u64CD\u4F5C\u65E0\u6548")}let a=wn(r,t.rank),l=r.id!==s.id,c=Math.max(0,t.exhibits[e.i].residents.length-a);return{before:s,after:r,capacity:a,cost:o,needed:c,swap:l}}function xh(n,e){let t=n.save,{after:i,swap:s}=Ds(n,e),r=e.i,o=t.tanks[r];if(!s&&e.action!=="move"&&(e.col!==o.col||e.row!==o.row))throw Error("\u539F\u4F4D\u5347\u7EA7\u4E0D\u80FD\u6539\u53D8\u5730\u5757");let a=t.tanks.slice(),l=t.fleet.active.slice();return a[r]={...o,level:i.level,col:e.col,row:e.row},l[r]=i,pn({...t,tanks:a,fleet:{...t.fleet,active:l}},n.sample)}function vh(n,e){let t=Ds(n,e),{i,remove:s,add:r}=e;if(t.cost>n.save.coins)throw Error("\u8FD8\u5DEE "+(t.cost-n.save.coins)+" \u91D1");let o=xh(n,e),a=structuredClone(n),l=a.save,c=l.exhibits[i],h=l.fleet;if(e.action!=="residents"&&(r.length||s.length!==(t.swap?t.needed:0)))throw Error("\u8BF7\u9009\u62E9\u6070\u597D "+t.needed+" \u53EA\u6682\u517B");let p=new Set(l.exhibits.flatMap(g=>g.uids)),f=new Set(s);if(f.size!==s.length||s.some(g=>!c.uids.includes(g)))throw Error("\u6682\u517B\u540D\u5355\u65E0\u6548");for(let g=c.uids.length-1;g>=0;g--)f.has(c.uids[g])&&(c.uids.splice(g,1),c.scores.splice(g,1),c.residents.splice(g,1));for(let g of r){let d=l.individuals.find(x=>x.uid===g);if(!d||p.has(g))throw Error("\u4E2A\u4F53\u4E0D\u5728\u6682\u517B\u7BB1\u4E2D");p.add(g),c.uids.push(g),c.residents.push(d.kind),c.scores.push(d.score)}if((t.swap||r.length)&&c.residents.length>t.capacity)throw Error("\u5BB9\u91CF\u4E0D\u8DB3");t.swap&&(h.stock=h.stock.filter(g=>g.id!==t.after.id),h.stock.push({...t.before})),e.action==="upgrade"&&(h.upgradeXP+=12),l.coins-=t.cost,h.revision++,h.active[i]=t.after,l.tankIds[i]=t.after.id;let u=l.tanks[i],m=u.col!==e.col||u.row!==e.row||t.swap;if(Object.assign(u,{col:e.col,row:e.row,level:t.after.level}),m||e.action==="residents"){let g=pn(l,a.sample);for(let d of a.shift.people){if(d.cell<0||d.phase==="out")continue;let x=!g.route(g.entrance,d.cell);x&&(d.cell=g.entrance,Object.assign(d,Li(d.cell)));let y=d.target?.index===i;if(y){let v=g.stops.filter(w=>w.index===i&&!a.shift.people.some(E=>E!==d&&E.target?.cell===w.cell)),M=v.find(w=>w.cell===d.target?.cell);if(d.target=M??v[0]??null,M&&!x&&!d.path.some(w=>o.blocked.has(w)))continue}(x||y||d.path.some(v=>o.blocked.has(v)))&&(d.phase=d.target?"walk":"leave",d.age=0,d.path=g.route(d.cell,d.target?.cell??g.exit),Object.assign(d,Li(d.cell)))}}let _=new Sr(l);return _.refresh(),{...t,next:a,ticket:_.price}}function Pd(n,e){let t=n.record,i=vh(t,e);if(!n.write(i.next))throw Error(n.error||"\u4FDD\u5B58\u5931\u8D25");return Object.assign(t.save,i.next.save),Object.assign(t.shift,i.next.shift),n.record=t,i}function _h(n,e,t,i,s){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,s),r.addColorStop(1,s.slice(0,7)+"00"),n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}var{sin:Wn,cos:Ld,abs:av}=Math,Ic=["#ff648f","#ffbc58","#fbff97","#42ffd0","#52cdff","#8971ff","#ee74ff"],cv=["#ffbc47","#62deff","#ff9269","#7df3ce"];function Dd(){let n=document.createElement("canvas");return n.width=192,n.height=160,n.getContext("2d")}var Ki,Rn;function Id(n,e,t,i,s){i<.38||(_h(n,e,t,i*2.7,s+"74"),n.fillStyle=s,n.fillRect(e-.38,t-i,.76,2*i),n.fillRect(e-i*.78,t-.38,i*1.56,.76),n.fillStyle="#ffffed",n.fillRect(e-.57,t-.57,1.14,1.14))}function lv(n,e,t,i,s){let r=e*.86+t*.48,o=Wn(r)*7;Rn??=Dd(),Rn.save(),Rn.translate(96,80),Rn.scale(2,2);let a=9+5*Wn(r*.83),l=i?Rn.createLinearGradient(-75+o,-27-a,75+o,2*a+9):Rn.createLinearGradient(-25+o,-9,25+o,a);if(i){let f=e*.23%1;for(let u=-21;u<=21;u++){let m=(1+u/7+f)/3;m>=0&&m<=1&&l.addColorStop(m,Ic[(u+21)%7])}}else{let f=cv[t%4];["#563998",f,"#fff6c5",f,"#8562bf","#feebaf",f].forEach((u,m)=>l.addColorStop(m/6,u))}Rn.fillStyle=l,Rn.fillRect(-48,-40,96,80),Rn.globalCompositeOperation="luminosity",Rn.drawImage(n.canvas,-48,-40,96,80),Rn.restore(),n.globalCompositeOperation="source-atop",n.globalAlpha=i?.91:.82,n.drawImage(Rn.canvas,-48,-40,96,80),n.globalAlpha=1;let c=Wn(r*1.48)*29+s*4,h=n.createLinearGradient(c-9,-4,c+9,4),p=[[0,"#ffe3a300"],[.27,"#fff4c42e"],[.42,"#fff4c483"],[.48,"#ffffefce"],[.53,"#fffff580"],[.66,"#a4faff00"],[.76,"#b6fcff7e"],[.82,"#adfaff00"],[1,"#ffffff00"]];for(let[f,u]of p)h.addColorStop(f,u);n.fillStyle=h,n.globalAlpha=i?.56:.86,n.fillRect(-48,-40,96,80);for(let f=0;f<(i?3:1);f++){n.fillStyle=i?["#95ffff","#fff8e2","#ffb9f5"][f]:"#fff4c0";for(let u=-29;u<29;u++){n.globalAlpha=.14+.28*(.5+.5*Ld(u*.32-r*4+f));let m=-5+f*5+Wn(u*.19-r*2+f*.75)*2+s*u*.08;n.fillRect(u,m,1,.78)}}n.globalAlpha=1}function Ud(n,e,t,i,s,r){let o=e.k,a=Dt(o),l=Ur(o)===3,c=e.clock,h=e.size*s;if(h<=0)return;Ki??=Dd(),Ki.clearRect(0,0,192,160),Ki.save(),Ki.setTransform(2,0,0,2,96,80);let p=e.size;try{e.k=a,e.size=1,r(Ki,e,0,0,1)}finally{e.k=o,e.size=p}if(lv(Ki,c,a,l,e.turn),Ki.restore(),n.save(),n.translate(t,i),n.scale(h,h),n.imageSmoothingEnabled=!1,h>1&&_h(n,0,0,29,l?"#87aaff54":"#ffe69938"),l&&h>1){let f=ai(a),u=a>=33&&a<=35;for(let m=0;m<13;m++){let _=(c*.68+m*.383)%1,g=m*17.41,d=f||u?Wn(g)*15+3*Wn(_*4):-(13+_*23)*e.trunk,x=f?-_*19:u?7+_*15:Wn(g)*4+3*Wn(_*5-e.beat*.52)-_*4,y=Wn(_*Math.PI);n.fillStyle=Ic[m%7]+"bf",n.fillRect(d,x,y*1.3,y*1.3),m%4===0&&Id(n,d,x,y*1.6,Ic[m%7])}}n.drawImage(Ki.canvas,-48,-40,96,80);for(let f=0;f<(h>1?7:2);f++){let u=c*(1.9+f*.09)+f*13.71+a,m=Math.max(0,Wn(u))**5,_=Wn(f*3.84+a)*(10+9*av(e.trunk));Id(n,_,Ld(f*4.53+a)*10-2*m,m*(f%2?2.7:1.85),l?Ic[f%7]:"#ffed9b")}n.restore()}var{sin:iw,cos:sw,PI:hv}=Math,uv=["065375 61efdd fff4c9 e9ffff","25152e fcbc31 64351c ffffaa","331b77 3181f6 56ffff ffffff","ad4258 ffb279 fffff3 fff1b0","9b265c f469a1 ffd063 fff8de","783979 ff74a8 79e7fd ffeabe","92254e fa674e ffe3af fffff5","8b361e fda733 ffe263 fffacb","723275 ec88ae ffe4ba fffbe7","855565 f6d8b5 a65c6e ffffff","b5395e ff8594 ffe9bf ffffea","004c6e 01c18c f4b443 c4fff1","5669a0 b3daff 89fff8 ffffff","8f1452 ff536c fdbf57 fffcd4","9b2043 ff6261 b1306c ffc8ae","871526 ef472f ffad3b fff296","172563 4b93e7 203667 a3fff5","682eb0 982da8 ffd837 fffda2","342ba4 664bee 81ffda fffade","0c1e40 3e6286 152348 77f6dc","9d4527 df9155 856739 fff3ac","982768 db4e97 ff9e65 ffe0be","81388e ff9fda f95376 fffffd","a7571d ff9731 c2ed58 fffdd5","077083 29e5c5 f1ff92 fffff0","a73832 ff625b 42e3ec ffff75","1c3379 5fa6ff 72ffff eaffff","7e2d61 fc4289 ffc61a fff09b","8b2443 e5416a ff924e ffe691","4a2e82 9b76ff 3a78c6 f7d8ff","92225a f4447e ff89c3 ffe0c6","115275 39fbd7 334dea e4fff4","1b183e 384e71 67d8c6 aedafa","381687 7658ff 46bdff f8f5ff","852734 ff7138 ffcb41 ffffaa","9b496f ffb3cd 812759 fffffe"].map(n=>n.split(" ").map(e=>"#"+e)),Pn="#081a3a",Xn="#fffef0";function Nd(n,e,t,i){let[s,r,o,a]=i?uv[t-12]:$n[t-12].colors,l=e.beat,c=e.finBeat,h=e.clock;function p(v,M){n.fillStyle=v,n.fill(),M&&(n.lineWidth=M,n.strokeStyle=Pn,n.stroke())}function f(v,M,w,E,T,b=0,S=0){n.beginPath(),n.ellipse(v,M,Math.abs(w),Math.abs(E),b,0,2*hv),p(T,S)}function u(v){n.beginPath();for(let M=0;M<v.length;M+=2)n.lineTo(v[M],v[M+1])}function m(v,M,w=.85){u(M),n.closePath(),p(v,w)}function _(v,M,...w){u(w),n.strokeStyle=v,n.lineWidth=M,n.stroke()}function g(v,M,w,E){f(v,M,w,w,E)}function d(v,M,w=r,E=a,T=s){let b=n.createLinearGradient(0,v,0,M);return b.addColorStop(0,E),b.addColorStop(.38,w),b.addColorStop(1,T),b}function x(v,M,w=2){g(v,M,w+.6,Pn),g(v,M,w,a),g(v+.16*w,M,.78*w,Pn),g(v-.16*w,M-.35*w,.29*w,Xn)}function y(v,M,w,E,T,b=o,S=0){let A=Math.hypot(w,E)||1,L=-E/A*T,U=w/A*T;m(b+"dc",[v,M,v+.46*w+L*.6,M+.46*E+U*.6,v+w+L,M+E+U,v+w*1.14+S,M+E*1.14,v+w-L,M+E-U,v+.4*w-L*.6,M+.4*E-U*.6],.68);for(let I=-2;I<=2;I++)_(I===2?a:s+"a0",.48,v,M,v+w+L*I/2,M+E+U*I/2)}return{c:n,f:e,id:t,d:s,b:r,a:o,h:a,w:l,l:c,t:h,oval:f,poly:m,line:_,dot:g,grad:d,eye:x,fin:y}}var{sin:Bt,cos:Qi,abs:Lc,PI:fv}=Math,dv=[[17,13,8,11,2],[13,12,10,10,6],[16,13,12,9,1],[14,12,11,7,0],[19,15,6,11,6],[15,11,10,6,-1],[17,13,8,12,4],[22,18,5,12,8],[12,9,13,3,0],[23,16,6,11,5]];function Fd(n){let{id:e,f:t,c:i,d:s,b:r,a:o,h:a,w:l,l:c,oval:h,poly:p,line:f,dot:u,grad:m,eye:_,fin:g}=n,[d,x,y,v,M]=dv[e-12],w=Bt(l-2.7),E=t.turn*4,T=2.2*w+E+t.coil*3,b=T+Bt(l-3.6)*3+t.turn*3,S=e===18?18:e===19?11:9,A=-x-S*(1-.5*Lc(t.turn))+2*w*w,L=P=>Math.pow(Math.max(0,-P/x),2)*T;if(e!==20){let P=[-x+3,T-2];for(let F=-8;F<=8;F++){let W=F/8;P.push(A+M*(1-Lc(W))+(e===21?W*4:0)+.85*Bt(W*3+l),b+v*W*(1+.1*Qi(l)))}P.push(-x+3,T+2),p(m(b-v,b+v,e===14?r:o),P);for(let F=2;F<36;F+=4)f(F%8===2?a:s,.58,-x,T,P[F],P[F+1]);if(e===12||e===16)for(let F=-2;F<3;F++)u(A+3,b+F*3,1.1,r)}if(e===20){for(let P of[-1,1])g(-5,P*7,-4+Bt(c)*4,P*15,4,o);for(let P=-3;P<=3;P++)h(-10+Lc(P),P*2.5,2.3,2.1,o,0,.65)}else if(e===21||e===19)p(m(-16,-2),[-10,-3,-4,-9,-4,e===21?-15:-11,6,-4,13,-3]),p(r,[-15,T,-15,-7+T,-8,T]),e===19&&p(r,[8,-3,36,-3.4,15,.3]);else if(e===17)g(-7,-6,-3+Bt(c),-6,2,a),g(-8,6,-3+Qi(c),5,2,a);else{let P=e===13?13:e===12?9:5,F=[-x,T-1,-x-2+Bt(c),-y-.5,-6,-y-P*.54,1,-y-P,6,-y*.73,9,-y*.42];e===13&&F.splice(4,2,-8,-y-3,-15+3*Bt(c*.6),-y-P,0,-y-4),p(m(-y-P,-2,e===14?r:o),F);for(let W=-9;W<=2;W+=2)f(a,.6,W,-y*.54,W-2,-y-P*.55-W*.22);g(-4,y*.59,-8,y*.5,3,e===14?r:o)}if(e===18||e===13)for(let P of[-1,1]){let F=[];for(let W=0;W<=20;W++)F.push(4-W*1.62,y*.72+P*W*.45+2.6*Bt(l-W*.25));f(o,1.8,...F),f(a,.68,...F)}let U=[];for(let P=0;P<48;P++){let F=P*fv/24,W=(d+x)/2*Qi(F)+(d-x)/2,te=e===17||e===14,ue=e===21||e===19,ce=Bt(F),Ve=Math.sign(ce)*Lc(ce)**(te?.48:.95)*y*(.86+.22*Math.tanh((W+5)/6))*(ue?.85:1);U.push(W,Ve+L(W))}p(m(-y,y),U,1.2),i.save(),i.clip();for(let P=-4;P<=4;P++)for(let F=-6;F<=6;F++)(F+P)%2===0&&f(Xn+"47",.54,F*2.3,P*2,F*2.3-.8,P*2+.7,F*2.3,P*2+1.5);switch(e){case 12:for(let P=-2;P<=2;P++){let F=[];for(let W=-15;W<13;W++)F.push(W,P*4+2*Bt(W*.51+P));f(s,3.6,...F),f(o,1.9,...F)}for(let P of[-6,2,11])u(P,-3,2.3,s),u(P,-3,1.3,a);break;case 13:for(let P of[-9,1,9]){f(o,4,P-3,-13,P+1,10);for(let F=-2;F<=2;F++)u(P+F*.55-1,F*3,.76,a)}break;case 14:for(let P=-5;P<=5;P++)f(o,1.43,-17,P*2.45+3,-6,P*2.45+1,4,P*2.35-1,12,P*2.3-2);f(a,7,6,-11,11,5),f(s,5,6,-11,11,5);break;case 15:p(o,[0,-14,15,-13,18,2,8,0],0),f(a,2,3,-12,11,3),u(-7,5,2.6,Pn),u(-7,5,1.4,a);break;case 16:for(let P=-3;P<=3;P++)f(o,1,-20,2*P,7,P*1.6,12,P*.5,20,2*P);h(-10,0,3,5,a);break;case 17:for(let P=-2;P<=2;P++)for(let F=-2;F<=2;F++)u(P*5+F%2*2.3,F*4,1.14,o);break;case 18:for(let P=0;P<7;P++)h(-11+P*3.5,3*Bt(P*4),2+Qi(P),3.1,P%2?a:o,P);break;case 19:case 21:p(a,[-20,0,23,.5,25,9,-22,8],0);for(let P=-4;P<=4;P++)e===21?(u(P*4,-2.5,1.22,o),u(P*4-1,0,.68,o)):f(o,.81,P*4,-6,P*4-1,-1);break;case 20:for(let P=0;P<38;P++)u(10*Qi(P*4)*Bt(P),10*Bt(P*3),.38+P%3*.34,a+"9e")}f(Xn+"8c",1,-12,-y*.55,0,-y*.78,10,-y*.59),i.restore(),e===15&&p(r,[10,-2,22,2,22,4,10,3]);let I=d-(e===20?3:5);e!==17&&f(s,.83,I-3,-y*.5,I-4,0,I-2,y*.54);let O=Bt(c)*2;if(g(I-3,1,-6-.25*y+O,3.7+Qi(c)*2,e===21?1.7:3.3,e===13||e===17?a:r),e===21)for(let P=0;P<4;P++)f(s,.6,10+P,-2,9+P,1);_(I,-y*.26,e===21||e===19?1.55:2.1);let B=e===15?22:d;f(Pn,.82,B-2,1,B,1.5+t.chomp),e===18&&f(o,.65,B,2,B+3,5,B-3,7+2*Qi(c))}function yh(n){let{id:e,f:t,d:i,b:s,a:r,h:o,w:a,l,poly:c,line:h,eye:p,dot:f,grad:u}=n,m=e===22,_=M=>Bt(a-M*.18)*(1+M*.155)+t.turn*M*.11,g=[],d=[],x=[],y=[];for(let M=0;M<=42;M++){let w=19-M*1.17,E=_(M),T=(m?3.6:5.2)*(1-M/51);g.push(w,E-T),d.unshift(w,E+T),x.push(w,E-T-(m?2:1)-.6*Bt(M*.6-a)),y.push(w,E-T*.2)}c(r,[...x,...d],.6),c(s,[...g,...d],.86),h(i,1.45,...y),h(o,.6,...g);for(let M=3;M<42;M++){let w=19-M*1.17,E=_(M),T=1-M/51;if(m)h(o,.66,w,E+T*2,w-.7,E-T*2),M%5===0&&f(w,E,.77,i);else{let b=1.3*Bt(M*1.7)*T;f(w,E+b,2*T,M%3?o:r),f(w+.5,E-b+2*T,T,i),f(w+.6,E-3*T,T,o)}}let v=_(0);if(n.oval(17,v,7,5,u(-5,6),0,.9),m)for(let M=0;M<3;M++)h(r,1.2,15+M*2,v-4,11+M*3,-13,-4+M*3,-13+Bt(l+M)*2);else for(let M=0;M<6;M++)f(12+M,v-3+Qi(M),.65,o);c(Pn,[18,v+1,24,v,24,v+2+Bt(l)],0),p(19,v-1.6,1.65)}var{sin:Ke,cos:sn,PI:es,abs:Od}=Math;function bh(n){let{id:e,b:t,a:i,d:s,h:r,w:o,line:a,eye:l,dot:c,poly:h,grad:p,oval:f}=n,u=e===24,m=[];for(let _=0;_<25;_++)m.push(-6-_,2+3*Ke(o-_*.19));a(s,1.8,...m),a(r,.52,...m);for(let _ of[-1,1]){let g=[13,0];for(let d=0;d<=18;d++){let x=d/18,y=x*2*es,v=u?1-Od(x*2-1):Ke(es*x),M=13-25*x-v*(u?10:3),w=_*v*((u?13:12)+5*Ke(o-v*1.6+y*.2));g.push(M,w)}h(p(-15,15,t,u?t:i,s),g);for(let d=1;d<9;d++){let x=10-d*2.2;c(x-4,_*(5+3*Ke(d*.37)),d%2?.7:1.2,r),a(i+"85",.62,x,_*2,x-3,_*(5+3*Ke(d*.35)))}}f(1,0,14,5.4,p(-6,6),0,.6);for(let _ of[-1,1]){if(u){a(t,2.7,12,_*2,18,_*4,18,_*2),a(r,.74,12,_*2,18,_*4),a(i,1,-9,_*3,-1,_*2,4,_*3);for(let g=0;g<7;g++)c(-7+g*1.3,_*(4+Ke(g)),.52,r)}else for(let g=0;g<7;g++)c(-10+3*g,_*2.3,1+Ke(o+g)*.43,i);l(10,_*3.3,1.3)}}function Mh(n){let{id:e,d:t,b:i,a:s,h:r,w:o,l:a,t:l,fin:c,line:h,dot:p,oval:f,grad:u,eye:m}=n,_=e===27,g=[];for(let d=0;d<38;d++){let x=d*.21+.8,y=_?-5-d*.55+4*Ke(x*.6+l):-3+(8-d*.18)*sn(x+2.8),v=_?8+d*.19+Ke(x*.7+l)*4:12+(8-d*.18)*Ke(x+2.8);g.push(y,v),_&&d%8===0&&c(y,v,-6,5*Ke(d)+Ke(o),2.4,i)}h(t,3.1,...g),h(i,1.8,...g);for(let d=0;d<g.length;d+=6)p(g[d],g[d+1],.74,r);h(t,5,2,-12,-4,-7,-3,3,g[0],g[1]),h(i,3,2,-12,-4,-7,-3,3,g[0],g[1]),c(-4,-2,-6+Ke(a)*2,1,4,_?i:r),f(-1,2,5.3,8.7,u(-6,10),-.3,.85);for(let d=-4;d<=4;d++)h(r,.65,-3,d*1.6+1,1,d*1.6+1,3,d*1.6),p(-4,d*1.9,1,s),_&&d%2===0&&c(-3,d*2,-7+sn(d),-4+Ke(l+d)*3,2.5,i);for(let d=0;d<4;d++)c(1+d,-13,-5+d,-4-d%2*3,1.2,_?i:s);f(3,-11,6,5,u(-16,-5),0,1),h(t,4,6,-10,15,-7),h(i,2.3,6,-10,15,-7),p(15,-7,1.3,s),m(5,-12,2.1)}function Sh(n,e,t,i){let{b:s,a:r,d:o,h:a,grad:l,line:c,oval:h}=n;h(e,t,i,i,l(t-i,t+i),0,1);let p=[];for(let f=0;f<=64;f++){let u=f*es/16,m=i*(.06+f*f/4300);p.push(e+m*sn(u),t+m*Ke(u)),f>36&&f%2===0&&c(f%4?o:r,1.6,e+m*sn(u),t+m*Ke(u),e+i*sn(u+.19),t+i*Ke(u+.19))}c(o,1.65,...p),c(a,.76,...p),c(a,1.3,e-i*.7,t-i*.53,e-i*.4,t-i*.78,e,t-i*.84)}function _o(n){let{id:e,b:t,d:i,a:s,h:r,w:o,l:a,oval:l,grad:c,line:h,eye:p,dot:f,poly:u,fin:m}=n,_=e===29,g=e===31,d=e===30,x=1+.08*Ke(o);if(g)Sh(n,-4,-3,13);else if(_){l(-2,-5,10*x,10/x,c(-16,5),0,1);for(let v=0;v<7;v++)f(-3+6*sn(v*2.4),-6+5*Ke(v*2.4),1.95,s),f(-3+6*sn(v*2.4),-6+5*Ke(v*2.4),.95,i)}else{if(d)for(let v of[-1,1])m(8,0,5,v*(7+2*Ke(a)),5,t);else for(let v of[-1,1])for(let M=0;M<24;M++)l(-8+M,v*(6+Ke(o-M*.48)*1.5)*Ke(es*M/24),2.5,3,M%3?s:r,.3);u(c(-8,8),[-9,-5,0,-8*x,11,-6*x,21,0,11,6*x,0,8*x,-9,5]);for(let v=0;v<7;v++)h(v%2?s:r,1,-4+v*2.7,-4,-2+v*2.7,0,-4+v*2.7,3)}for(let v=0;v<(g?12:8);v++){let M=[];for(let w=0;w<=14;w++){let E=w/14,T=a*.62+v*2.38-w*.34,b=_?(v-3.5)*(1.4+4*E)+E*4*Ke(T):g?7+12*E+3*E*sn(T):-8-E*(13+(d&&v%4===0?10:0)),S=_?2+E*(12+4*sn(T)):(v-3.5)*(g?.91:1.1)+Ke(T)*E*3+(g?4:0);M.push(b,S)}if(h(i,g?1.15:_?3.4:2.1,...M),h(v%2?r:t,g?.62:_?2.2:1.2,...M),_||d)for(let w=8;w<=28;w+=8)f(M[w],M[w+1],_?1.15:.85,s)}let y=_?4:g?8:-6;l(y,0,6,5.3,c(-6,6),0,.75),p(y+1,-1,2.6),!g&&!_&&h(Pn,1,y-1,-1,y+3,-1)}function Bd(n){let{d:e,b:t,a:i,h:s,w:r,fin:o,oval:a,line:l,dot:c,grad:h,eye:p}=n;for(let f of[-1,1]){o(-8,0,-9,f*(9+Ke(r+.7)*2),3,t);let u=Ke(r)*8;o(7,f*4,u-3,f*(12+3*sn(r)),3.9,t);for(let m=1;m<4;m++)c(7+(u-3)*m/4,f*(4+(12+3*sn(r))*m/4),1.15,s)}a(15,0,6.4,4.7,h(-5,5),0,.92);for(let f=0;f<5;f++)c(12+sn(3*f)*2,Ke(3*f)*3,1,e);p(17,-1.6,1.5),l(Pn,.72,18,1,21,1),a(-1,0,14,9.5,h(-10,10,i,s,e),0,1);for(let f=-1;f<=1;f++)for(let u=-1;u<=1;u++){let m=-1+u*(f?6:7),_=5.4*f;a(m,_,3.7,f?2.2:3.3,f?t:e,.22*f*u,.67),l(s,.65,m-2,_,m-1,_-1,m+1,_-1)}}function Dc(n){let{id:e,w:t,l:i,t:s,d:r,b:o,a,h:l,oval:c,poly:h,dot:p,line:f,grad:u}=n,m=e===35,_=e===34,g=(1+Ke(t))*.5,d=(_?16:14)-g*(m?2.5:4),x=-2-4*g,y=m?6:10+3*g;for(let M=-5;M<=5;M++){let w=[],E=(m?10:_?14:24)*(1-.08*Od(M)+.13*sn(M*4));for(let T=0;T<=16;T++){let b=T/16,S=M*d*.155+b*(2.5*Ke(s*2.6-T*.32+M)+Ke(i*.5-T)*.7),A=x+b*E;w.push(S,A),T%3===1&&M%2===0&&p(S,A,m?2.15:1.1,m?a:o+"aa")}f(M%2?l+"ac":a+"cc",m?2.2:_?1.05:.86,...w),_||p(w[32],w[33],m?1.5:1,l)}m&&c(0,x-4,7.2,7.3,u(-16,-6,o,l,r));let v=[];for(let M=-20;M<=20;M++){let w=es*M/40;v.push(Ke(w)*d,x-y*sn(w))}for(let M=20;M>=-20;M--)v.push(M*d/20,x+1.4*Ke(M*.87+i*.31));h(u(x-y,x,m?l+"cb":o+"b0",l+"d9",r+"96"),v,.68);for(let M=-4;M<=4;M++){let w=M*d/4.5;f(l+"8a",.64,w*.3,x-y*.85,w*.93,x-y*.5,w,x),p(w,x+Ke(i*.31+M)*.76,m?1.5:1,M%2?l:a)}if(_)for(let M=0;M<4;M++)c(3.6*sn(M*es/2),x-5+2.3*Ke(M*es/2),2.6,1.5,a+"b8",M*es/2);c(-d*.33,x-y*.75,3.8,1.2,Xn+"aa",-.29)}var{sin:lt,cos:qn,PI:wh,abs:pv,max:Th}=Math;function Uc(n){let{id:e,d:t,b:i,a:s,h:r,l:o,w:a,fin:l,line:c,dot:h,oval:p,eye:f,grad:u}=n,m=e===37,_=e===38,g=lt(a)*(.8+n.f.effort);for(let d of[-1,1]){let x=[];for(let y=0;y<=14;y++)x.push(11+y*(_?1.85:1.2),-4-y*(d<0?_?1.65:1.1:.52)+y*y*.038+y*.16*lt(o*.34-y*.13+d));c(_?s:r,_?1.12:.7,...x)}if(_)for(let d=0;d<4;d++){let x=5-d*4;c(t,2.5,x,1,x-3,5,x-10+lt(o+d)*2,10+d*.9),c(s,1,x,1,x-3,5,x-10+lt(o+d)*2,10+d*.9)}for(let d=0;d<6;d++){let x=8-d*3,y=lt(o-d*1.4);c(t,1.7,x,1,x+3+y,7,x+1+y*3,12-2*qn(o-d*1.4)),c(d%2?s:r,.85,x,1,x+3+y,7,x+1+y*3,12-2*qn(o-d*1.4))}for(let d=7;d>=0;d--){let x=3-2.8*d,y=-4+.19*d*d+g*d*d*.071;if(d===7)for(let v=-1;v<=1;v++)l(x,y,-6+v*v*2,v*5+g,2.1,v?i:s);p(x,y,3.4,5.8-.4*d,u(y-5,y+5,d%2&&m?s:i),d*.095,.8),c(_?s:r,1,x-1,y-3,x,y+1,x-1,y+2)}p(6,-2,9,6,u(-9,5),.2,.9);for(let d=0;d<8;d++)h(d*1.7,-3+lt(4*d)*1.8,.82,_?s:r);for(let d of[-1,1]){let x=12+d*2+lt(a+d),y=-7+d;c(t,2.5,10,-3,x,y),f(x,y,m?2.4:1.6);let v=m?Th(0,qn(a*.43))**9*8:0;c(t,2.5,9,1,13,6,18+v,4+d*2+lt(o*.52)),c(s,1.23,9,1,13,6,18+v,4+d*2+lt(o*.52)),m&&p(17+v,3+d*2,3.6,2,s,-.65,.88)}if(_)for(let d=0;d<5;d++)n.poly(s,[d*2,-5,d*2-2,-10+qn(d),d*2+2,-6],.45);!m&&!_&&c(r,1.8,-14,-1,-6,-6,5,-7,14,-4)}function Nc(n){let{id:e,d:t,b:i,a:s,h:r,t:o,l:a,w:l,oval:c,dot:h,eye:p,poly:f,line:u,grad:m}=n,_=e===41,g=e===40;_&&Sh(n,-4,-5,12);let d=_?5:0;for(let y of[-1,1])for(let v=0;v<4;v++){let M=l*1.2+v*2.5+y,w=y*(22-v*3.7)+2*lt(M),E=13-3*Th(0,qn(M)),T=[d+5*y,3,d+y*(16-v*2),1+v*1.4,d+w,E];u(Pn,2.55,...T),u(v%2?s:i,1.48,...T),h(T[2],T[3],1,r),g&&!v&&c(w,E-2,3.8,1.7,i,y*lt(l),.72)}let x=_?7:g?15:11;f(m(-8,9),[d-x,0,d-x*.67,-6,d+x*.67,-6,d+x,0,d+x*.54,8,d-x*.54,8],1);for(let y=-3;y<=3;y++)h(d+y*x*.23,1.5*qn(y*3),1.14,y%2?r:s);for(let y of[-1,1]){let v=y===-1&&e===39,M=d+y*(v?17:_?10:18),w=v?-9+5*lt(o*2):-2+2*lt(l*.6+y);u(t,4,d+y*5,4,M,5,M,w),u(i,2,d+y*5,4,M,5,M,w);let E=v?7:4;c(M,w,E,E*.85,m(w-E,w+E,v?s:i),y*.4,.9),u(v?s:i,2.6,M+y*E*.6,w,M+y*E*.68,w-E,M,w-E*1.4),u(r,1.75,M-y*E*.4,w,M-y*E*.5,w-E*(1+.3*lt(a*.5)));let T=d+y*4,b=-7.4+(_?lt(l)*2:0);u(i,2.8,T,-3,T,b),p(T,b,1.8)}u(t,.85,d-2,4,d,5,d+2,4)}function Fc(n){let{id:e,d:t,b:i,a:s,h:r,l:o,w:a,t:l,poly:c,dot:h,oval:p,line:f,grad:u}=n,m=e===43,_=e===44,g=(m?3+lt(a):_?5+3*lt(a):3+3*lt(a+.45))-n.f.chomp*3,d=m?19:15,x=M=>Math.sqrt(Th(0,1-M*M))*(m?1+qn(5*wh*M)*.22:1);p(0,7,d,6,u(1,14),0,1);let y=[-7,9,-d,3];for(let M=-24;M<=24;M++){let w=M/24;y.push(w*d,3-(9+g)*x(w)+.5*qn(M*1.57))}y.push(d,3,7,9),c(u(-16,9,_?t:i,r,t),y);for(let M=-10;M<=10;M++){let w=M*.095;f(M%2?t:r,.84,w*4,8,w*d,3-(8+g)*x(w))}if(_){p(0,1,13,7,u(-7,9,r,Xn,s),0,.75);let M=5+lt(l)*.35;h(0,1,M+.6,t),h(0,1,M,u(-4,6,r,Xn,i)),h(-2,-1,1.45,Xn),h(1,-2.5,.65,Xn),f(r,.76,1,4,3,3,4,1)}if(m)for(let M=-2;M<=2;M++){let w=M*6;p(w,-1+qn(M*o*.05),4,3.6+g*.55,i,M*.21,.72);for(let E=-1;E<=1;E++)h(w+1.7*E,-3+lt(l+M+E),.9,E?s:r)}let v=[];for(let M=-16;M<=16;M++){let w=M/16,E=3+(g-2)*x(w);v.push(w*d,E)}c(u(1,14,m?r:i,r,t),[...v,9,12,0,14,-9,12]),f(r,1.3,...v);for(let M=-6;M<=6;M++)f(s,1,M*1.15,12-pv(M)*.3,M*2.23,5+x(M/7)*(g-2))}function kd(n){let{b:e,a:t,h:i,w:s,d:r,poly:o,grad:a,line:l,dot:c}=n;for(let h=0;h<5;h++){let p=h*wh*.4-wh*.5+lt(s*.28)*.14,f=qn(p),u=lt(p)*.72,m=lt(s-h*2)*2,_=f*20-u*m,g=u*20+f*m;o(a(-14,15),[-u*7,f*6,f*12-u*3,u*12+f*3,_,g,f*12+u*3,u*12-f*3,u*7,-f*6]),l(t,2,0,0,_*.86,g*.86);for(let d=2;d<=5;d++)c(_*d/6,g*d/6,1,i)}c(0,0,5,e),c(0,0,2.9,t),c(0,0,1,r)}function Eh(n){let{id:e,d:t,b:i,a:s,h:r,t:o,w:a,line:l,dot:c,oval:h,eye:p,grad:f,fin:u}=n;if(e===46){for(let m=0;m<3;m++)for(let _ of[-1,1])for(let g=0;g<6;g++){let d=9-m*8,x=g*2.6-8+lt(a-g*.3+m)*2,y=_*(16-m*3-g*.85);u(d,0,x,y,1.2,g%2?i:s),c(d+x,.93*y,1,t)}for(let m=0;m<=30;m++)c(14-m,2*lt(a-m*.2),4-m*.12,m%2?r:i);p(12,-1,1.3)}else{for(let m=0;m<8;m++)h(-10,0,1.6,7,r,m*.5+lt(a)*.25,.62);h(0,3,16,8,f(-6,12,i,r,t),0,.92);for(let m=0;m<17;m++)c(11*lt(7*m),2+4*qn(m*4),.62,s);for(let m=-6;m<=6;m++)h(m*2,9+lt(a-m*.87),2.25,1.5,r);for(let m of[-1,1]){let _=9+4*m;l(r,3,_,0,_+m*2,-10),h(_+m*2,-10,2.4,5,s,m*.32+lt(o+m)*.22,.6),c(_,-10,.8,r)}p(12,1,1.2)}}var mv=[...Array.from({length:10},()=>Fd),yh,yh,bh,bh,Mh,Mh,_o,_o,_o,_o,Bd,Dc,Dc,Dc,Uc,Uc,Uc,Nc,Nc,Nc,Fc,Fc,Fc,kd,Eh,Eh],Ah;function zd(n,e,t,i,s,r,o){if(!Ah){let y=document.createElement("canvas");y.width=176,y.height=128,Ah=y.getContext("2d")}let a=Ah;a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,176,128),a.setTransform(2,0,0,2,88,64),a.lineJoin="round",a.lineCap="round";let l=e.trunk,c=t===24||t===25||t===32,h=c||t===29||t>=33&&t<=35||t>=39&&t<=45,p=l<0?-1:1,f=t===26||t===27,u=Math.abs(l),m=t===28||t===30?-1:1,_=t===19||t===21||t===22||t===23?.83:t===33||f?.91:1,g=o*e.size*_,d=e.pulse*.32*Math.sin(e.beat)+(t===43||t===44?0:.035*Math.sin(e.finBeat*.41));a.save(),a.scale(h?1:p*m*(.21+.79*u),1),h||(a.globalAlpha=Math.min(1,.08+u*4.4));let x=Nd(a,e,t,i);if(mv[t-12](x),a.restore(),!h&&u<.48){a.save(),a.globalAlpha=Math.min(1,(.48-u)*3);let y=t===24||t===25?3.7:t===20?11:t===22?4.8:6,v=f?-9:0;x.oval(0,v,5.7,y,x.grad(v-y,v+y),0,.9);for(let M of[-1,1])x.eye(4*M,v-1.4,1.28);x.line(x.d,1,-1.6,v+1,1.6,v+1),a.restore()}if(i)for(let y=0;y<4;y++){let v=Math.max(0,Math.sin(e.clock*3+y*4));if(v>.25){let M=14*Math.sin(y*5),w=8*Math.cos(y*2);x.line("#fffacb",.72,M-v*2,w,M+v*2,w),x.line("#fffacb",.72,M,w-v*2,M,w+v*2)}}n.save(),n.translate(s,r),n.rotate((c?Math.acos(Math.max(-1,Math.min(1,l))):0)+d+(ai(t)?0:e.pitch*(h||f?.23:.9))),n.imageSmoothingEnabled=!1,n.drawImage(a.canvas,-44*g,-32*g,88*g,64*g),n.restore()}var{sin:wr,cos:yo,abs:Ue}=Math,Us=[["#cc351c","#ff791b","#ffcb64","#ff7224",10,1],["#1141b4","#1765ef","#42dcff","#ffdc27",11,1.06],["#fb9912","#ffe32a","#fff6a0","#ffb91a",13,.94],["#6b2bc9","#aa44ec","#ffabf4","#ffac20",7.6,1.04],["#0d779c","#5ce4ef","#f2ffff","#41b6e7",6,1.21],["#cf2350","#ff545d","#ffd481","#ff994b",8,.96],["#344576","#fff8d9","#fae3ad","#ffcf39",13,.91],["#996237","#f4c26c","#fff7c7","#f59038",12,.81],["#841934","#e96540","#ffb95f","#ff6034",11,1.06],["#0a8098","#18c7a4","#96f2ca","#7870ee",10,1.13],["#304e77","#8dc8e4","#edfbff","#3b8cbc",5,1.45],["#b01844","#fa5032","#ffaf38","#294894",12,.94]],bo=[["#3870be","#9ce1ff","#ffffff","#ff9140"],["#5940da","#09dec4","#ffbcfb","#ff70ce"],["#7978aa","#fff5e6","#aaddff","#98f9ff"],["#c12e83","#ff9329","#ffec87","#c44580"],["#342176","#835cff","#e9f2ff","#34deed"],["#c6488e","#ff97be","#fff1f9","#ffe093"],["#a54808","#ffc637","#fff1c1","#ff7622"],["#b95102","#ff9731","#ffdc7a","#ffe542"],["#3d50af","#75d5ff","#ddf8ff","#b992ff"],["#07587b","#0ba88d","#f4eb77","#e3fa58"],["#412a93","#4675dd","#6cf9ee","#ab64fc"],["#6531b5","#148bdc","#96fff1","#ed70e4"]],rn="#0c173a",Oc=[-14,-11,-7,-2,3,7,11,14,16,18],gv=[[.23,.39,.7,.93,1,.96,.82,.6,.41,.15],[.16,.36,.73,.94,1,.96,.78,.56,.31,.1],[.21,.53,.82,1,.97,.8,.53,.26,.14,.09],[.29,.47,.72,.91,1,.99,.8,.6,.4,.1],[.23,.38,.53,.75,.93,1,.94,.67,.46,.14],[.21,.37,.66,.95,1,.9,.72,.53,.28,.09],[.17,.47,.74,1,.96,.77,.51,.29,.16,.08],[.14,.28,.68,.94,1,.97,.83,.61,.41,.19],[.22,.5,.73,.91,1,.9,.69,.58,.36,.15],[.24,.43,.7,.91,1,.98,.88,.68,.41,.12],[.24,.48,.7,.87,1,.93,.71,.41,.28,.13],[.19,.51,.82,.96,1,.94,.77,.55,.33,.1]];function xv(n){return parseInt(n.slice(1),16)}function kt(n,e,t){let i=1-t;return i*(n>>16)+t*(e>>16)<<16|i*(n>>8&255)+t*(e>>8&255)<<8|(i*(n&255)+t*(e&255)|0)}var Yn=3,Vd=new Map;function Ch(n,e=!1){let t=e?~n:n,i=Vd.get(t);if(i)return i;let s=Dt(n),r=n>=zt,o=Us[s][4],[a,l,c,h]=(r?bo[s]:Us[s]).slice(0,4).map(b=>xv(String(b))),p=document.createElement("canvas"),f=p.width=36*Yn,u=p.height=30*Yn,m=p.getContext("2d"),_=m.createImageData(f,u),g=_.data,d=r?16776689:16775654,x=r?2496839:792892,y=kt(x,a,.42),v=gv[s],M=r?16774087:12778239;function w(b,S,A){let L=A<-.72?a:A<-.39?kt(a,l,.56):A<-.19?kt(a,l,.83):A>.54?c:A>.35?kt(l,c,.66):A>.17?kt(l,c,.28):l;if(e){let I=Ue(b-2);return s===0&&I>10?d:s===6&&I<3?x:s===7&&A<-.48&&Ue(I-5)<1.6?y:s===8&&Ue(I-3+S*.24)<1.1?d:s===2&&I>9?x:L}let U=b+.024*S*S;switch(s){case 0:{let I=Math.min(Ue(b+11-.1*S)-1.1,Ue(U+1)-1.55-Math.max(0,1-Ue(S)/3)*1.6,Ue(b-7.1-.13*S-.018*S*S)-1.35);if(I<1.04)return I<0?A>.38?12443125:d:r?3232133:x;if(r&&b<6&&Ue(A)<.2)return 15728383;if(r&&b>9)return A>.48?c:h;break}case 1:if(r&&Ue(S-3.1+wr(b*.38)*1.6)<.51)return 16774578;if(b<-9&&Ue(S)<(-b-8)*.68)return h;if((b+2)**2/32+(S+2.6)**2/4.4>1&&((S+3+.02*(b-1)**2)**2/21+(b-2)**2/109<1||b<1&&Ue(S+1+.18*b)<1.6))return x;if(r&&Ue(S-3+yo(b*.46)*1.4)<.8)return c;break;case 2:{let I=Math.hypot(b+6,S+5);if(I<3.65)return I<2.36?x:I<2.98?d:r?h:16287760;if(Ue(b-11.4-S*.27)<2.6)return Ue(b-11.4-S*.27)<1.65?x:d;if(b<7&&Ue((b+.55*Ue(S-1)+24)%3.6-1.8)<.48)return r?a:16030234;break}case 3:if(Ue(S+1.5+.024*b*b)<.35&&b>0)return r?16769685:7727871;if(b<-3+1.3*wr(S*.6)+.23*S)return A<-.4?kt(h,a,.33):A>.4?kt(h,d,.43):h;if(Ue(S+2.7+.02*(b-6)**2)<.78&&b>2)return x;if(r&&A<-.24&&b<10)return 15286140;break;case 4:if(S>1&&S<2&&b<10)return r?10660863:10158079;if(Ue(S+.4+.009*b*b)<.65)return d;if(S<0&&S>-2.1-.009*b*b)return x;if(r&&S<0&&yo(b*2.1+S*1.2)>.85)return c;break;case 5:if(b<6&&Ue(S+.026*b*b)<.38&&yo(2*b)>.06)return 16774320;if(Ue(S-2+.53*(b-6))<.8&&b>2)return r?15357083:12265575;if(b<7&&Ue(S+2+.022*b*b)<.72)return r?d:16759626;if(r&&A<-.52)return 15361690;break;case 6:if(L=r?L:d,Ue(b+6-.34*S)<2.17&&r)return 12407335;if(Ue(b-8-.32*S)<1.72&&r)return 12079386;if(!r&&b<-6&&A<-.58)return h;if(Ue(b+6-.34*S)<3.2||Ue(b-8-.32*S)<2.7)return r?8663341:x;if(b<-7&&S>1)return h;if(r&&Ue(b-.32*S)<1)return d;break;case 7:{if(A>.08+.09*yo(b*.64))return c;let I=Math.hypot((b+24+Math.floor((S+15)/4)%2*2.6)%5.2-2.6,(S+15)%4-2);if(I<1.5)return I>1.22?16768640:r?I<.84?d:a:I<.85?x:y;break}case 8:{let I=(b+24-S*.39+wr(S*.65+b*.3)*.62)%5.2;return I<.85||I>4.7?d:I>2.35&&I<2.81?c:I<1.56||I>3.72?a:L}case 9:{if(b>15)return S<.6?d:9952220;if(b>8&&Ue(S-3+.19*b)<.41)return 16762473;if(b>7){if(Ue(S-2.2*wr((b-7)*.7))<.72||Ue(S+5-.39*(b-9))<.6)return h}else{let I=(S+16)%4-2,O=(b+28+Math.floor((S+16)/4)%2*2.1)%4.2;if(Ue(O-1-.42*I*I)<.68)return a;if(Ue(O-2-.42*I*I)<.57)return r?c:7339990}break}case 10:if(b<10&&Ue(S-.63)<.38)return 16056319;if(b<9&&Ue(S+.7+.004*b*b)<.72)return x;if(S<0&&b<8&&(b+26-S*.45)%3.3<1.22)return y;if(b>10&&Ue(S-.7)<.36)return x;break;case 11:if(b<9&&A<.47&&Ue((b+23-S*.16)%4.75-2.37)<1.05-.74*A&&S<3+2*wr(b*1.3))return r?4268921:x;if(b<-7&&Ue(S)>3.7&&yo(b*2.5+S)>.25)return r?16766975:7724287;if(b<-8&&Ue(S)>2)return h;if(Ue(b-1)<7&&Ue(A)<.38)return r?4781803:16749351}return L}function E(b,S,A){let L=4*(S*f+b);g[L]=A>>16,g[L+1]=A>>8&255,g[L+2]=A&255,g[L+3]=255}let T=new Uint8Array(f*u);for(let b=0;b<f;b++){let S=(b+.5)/Yn-16;if(S<-14||S>18)continue;let A=Oc.findIndex(W=>W>=S),L=(S-Oc[A-1])/(Oc[A]-Oc[A-1]),U=v[A-1],I=v[A],O=(I-(v[A-2]??U))*.5,B=((v[A+1]??I)-U)*.5,P=o*(e?Math.sqrt(1-((S-2)/16)**2):U+(I-U)*L*L*(3-2*L)+L*(1-L)*(O*(1-L)-B*L)),F=e?0:(s===7?.25:s===10?.48:s===6||s===2?1.58:1)*Math.max(0,(S-9)/9);for(let W=0;W<u;W++){let te=(W+.5)/Yn-15,ue=(te-F)/P;if(Ue(ue)>1)continue;let ce=w(S,te,ue),Ve=e?Ue(S-2)/16:Math.abs(S-3)/19,We=ue*.73+Ve*.32;if(We>.35&&(ce=kt(ce,2564182,We>.74?.4:We>.56?.24:.115)),ue>.89&&(ce=kt(ce,7786239,.39)),ue<-.79&&(ce=kt(ce,8511487,ue<-.92?.61:.26)),!e&&Ue(ue)<.74&&S<6&&s!==7&&s!==9){let Y=te+.016*(S-1)**2,J=Math.floor((Y+30)/2),ee=(Y+30)%2-1,he=(S+30+1.24*(J%2))%2.48-.78*ee*ee,ke=wr(J*7+Math.floor((S+30+1.24*(J%2))/2.48)*4.3);he>.13&&he<.49?ce=kt(ce,y,.135):he>.54&&he<1.16&&ee<.15&&ee>-.65&&(ce=kt(ce,M,ke>.78?.41:ke>0?.19:.085))}if(!e&&S>5&&S<12&&Ue(te)<o*.56){let Y=S-6.1-.08*(te+.65)**2;Ue(Y)<.32?ce=kt(ce,y,.6):Y>.32&&Y<.96&&(ce=kt(ce,d,.52)),(S-10)**2/5+(te-1.6)**2/1.4<1&&s!==10&&(ce=kt(ce,r?16756703:16746616,.37)),Ue(S-10+.48*te)<1.82&&Ue(te-1)<.3&&(ce=kt(ce,d,.65))}let Le=ue+.64+.003*(S-2)**2;Ue(Le)<.12&&S>-8&&S<12&&ue<-.26&&(ce=kt(ce,M,Ue(Le)<.058?.37:.14)),ue<-.84&&S>-3&&S<10&&(ce=kt(ce,16777215,.39)),!e&&r&&S<6&&Ue(ue)<.68&&(b*17+W*37)%197===0&&(ce=16775340),E(b,W,ce),T[W*f+b]=1}}for(let b=2;b<u-2;b++)for(let S=2;S<f-2;S++){let A=b*f+S;T[A]||(T[A+1]||T[A-1]||T[A+f]||T[A-f]?E(S,b,kt(x,a,b<u/2?.52:.29)):(T[A+2]||T[A-2]||T[A+f*2]||T[A-f*2]||T[A+1+f]||T[A+1-f]||T[A-1+f]||T[A-1-f])&&E(S,b,x))}return m.putImageData(_,0,0),Vd.set(t,p),p}var Hd=[[[10,5,6,11,3,12,-1,11,-3,10,-6,12,-9,12,-12,10,-13,5],[4,7,-5,11,-9,10,-12,7,-12,3]],[[11,6,7,10,2,12,-5,13,-10,12,-13,8,-14,4],[9,5,4,10,-4,12,-10,11,-13,8,-13,3]],[[9,6,4,13,0,16,-5,18,-9,17,-12,14,-13,9,-13,4],[7,6,0,13,-6,15,-11,13,-13,8,-13,4]],[[10,4,5,8,-1,9,-6,10,-12,10,-10,7,-13,4],[4,4,-3,9,-11,10,-10,6,-12,3]],[[-3,3,-7,7,-10,9,-14,9,-12,6,-13,2],[-5,2,-10,6,-14,7,-12,4,-12,1]],[[9,4,6,9,4,10,2,14,1,16,0,11,-3,9,-8,10,-12,9,-12,4],[4,4,-2,9,-9,12,-12,13,-10,8,-12,3]],[[9,5,3,12,-2,16,-6,18,-10,16,-13,11,-14,4],[6,6,0,14,-6,16,-10,14,-12,10,-12,4]],[[-5,5,-8,11,-11,13,-14,12,-12,8,-11,3],[-6,4,-9,8,-12,9,-11,3]],[[12,3,11,10,7,11,4,14,0,13,-5,15,-11,13,-14,10,-13,4],[7,4,1,11,-6,15,-11,16,-14,12,-12,4]],[[11,4,8,9,4,12,-3,13,-9,13,-13,12,-12,7,-14,3],[6,4,0,10,-7,11,-13,10,-12,3]],[[-4,2,-7,6,-11,7,-14,7,-11,2],[-4,2,-10,7,-14,7,-12,3]],[[11,4,8,11,4,14,-2,15,-7,15,-11,14,-13,11,-14,6,-13,3],[8,5,3,12,-3,14,-8,14,-12,12,-13,7,-13,3]]],Gd=new Map;function Xd(n){let e=Gd.get(n);if(e)return e;let t=Dt(n),i=n>=zt,[s,r,o,a]=i?bo[t]:Us[t],l=[0,1,2,6,9,11].includes(t),c=[0,1,2,9].includes(t)?r:a,h=t===11||t===9||t===1?i?"#ffbdf6":"#57efff":t===0?"#ffedcf":o,p=document.createElement("canvas");p.width=102,p.height=126;let f=p.getContext("2d");f.translate(51,63),f.scale(3,3);function u(m,_){f.save(),f.scale(1,_);let g=new Path2D;g.moveTo(m[0],m[1]);for(let y=2;y<m.length;y+=2)g.lineTo(m[y],m[y+1]);g.lineTo(m[m.length-2]+1.55,.55),g.lineTo(m[0]-.45,.55),g.closePath();let d=Math.max(...m.filter((y,v)=>v%2)),x=f.createLinearGradient(-2,d*.38,-2,d);x.addColorStop(0,rn),x.addColorStop(.38,s),x.addColorStop(.81,c),x.addColorStop(1,h),f.fillStyle=x,f.fill(g),f.lineJoin="round",f.strokeStyle=rn,f.lineWidth=1.34,f.stroke(g),f.clip(g);for(let y=-15;y<=11;y+=1.62)f.beginPath(),f.moveTo(y+6,2),f.quadraticCurveTo(y+1,d*.8,y,d+1),f.lineWidth=.38,f.strokeStyle=o+"b8",f.stroke(),f.translate(.48,0),f.strokeStyle=rn+"55",f.stroke(),f.translate(-.48,0);if(t===11||t===9||t===8||t===2){f.fillStyle=h;for(let y=0;y<7;y++)f.fillRect(-12+y*2,d-2.4-(y-4)**2*.175,.74,.74)}l&&(f.lineWidth=2.15,f.strokeStyle=t===9?a:rn,f.stroke(g)),f.strokeStyle=h,f.lineWidth=l?.84:1.16,f.stroke(g),_>0&&(f.fillStyle="#15165142",f.fillRect(-17,0,34,20)),f.restore()}return u(Hd[t][0],-1),u(Hd[t][1],1),t===10&&u([6,3,2,8,-2,10,0,7,-2,3],-1),Gd.set(n,p),p}var Wd=new Map;function qd(n){let e=Wd.get(n);if(e)return e;let t=Dt(n),s=n>=zt?"#59ffef":["#ffb02c","#ffce6f","#ffb031","#63e9ff","#9affff","#ffb344","#ffc72b","#47ecff","#ffab38","#ff7750","#ffde79","#57cbff"][t],r=document.createElement("canvas");r.width=r.height=20;let o=r.getContext("2d");for(let a=0;a<20;a++)for(let l=0;l<20;l++){let c=l-9.5,h=a-9.5,p=Math.hypot(c,h);if(p>9.7)continue;let f=Math.hypot(c-.75,h+.4),u=p>8.58?rn:p>7.64?h<0?"#713854":"#fff3ce":h<-3?"#584266":h>4?"#ffeb99":s;f<6.05&&(u=h>3?"#193970":"#04122f"),f<6.2&&h>3.8&&c<1&&(u="#377db1"),Math.hypot(c+2.25,h+3.25)<2.75&&(u="#ffffff"),Math.hypot(c-3.4,h-2.6)<1.26&&(u="#92faff"),o.fillStyle=u,o.fillRect(l,a,1,1)}return Wd.set(n,r),r}var{sin:Ct,cos:Mo,abs:Ns}=Math;function Bc(n,e,t,i,s){if(e.k>=zt*2)return Ud(n,e,t,i,s,Yd);Yd(n,e,t,i,s)}function Yd(n,e,t,i,s){let r=Dt(e.k),o=e.k>=zt;if(r>=12)return zd(n,e,r,o,t,i,s);let[a,l,c,h]=o?bo[r]:Us[r],[,,,,p,f]=Us[r],{g:u,offset:m,bend:_,push:g}=pu(e),d=e.trunk,x=Ns(d),y=d<0?-1:1,v=e.beat,M=Ct(v)*e.pulse,w=e.finBeat,E=Ct(w*.5),T=.5+.5*x,b=j=>m(j)*x,S=s*e.size>.66;n.save(),n.translate(t+M*2,i+s*e.size*(E*.31*u.lift+Ct(v)*.18*g)+M*3),n.rotate(e.pitch+.024*Ct(v-.8)*g*u.flex+.59*M),n.scale(s*e.size*f,s*e.size),n.imageSmoothingEnabled=!1,n.lineJoin="round";let A=n.globalAlpha;function L(j,ne,oe=0){n.beginPath();for(let Oe=0;Oe<ne.length;Oe+=2)n.lineTo(ne[Oe],ne[Oe+1]);n.closePath(),n.fillStyle=j,n.fill(),oe&&(n.lineWidth=oe,n.strokeStyle=rn,n.stroke())}function U(j,ne,oe,Oe,be,De=.55){n.strokeStyle=j,n.lineWidth=De,n.beginPath(),n.moveTo(ne,oe),n.lineTo(Oe,be),n.stroke()}let I=2*d-15*y*T,O=x*I+(1-x)*(-9*e.tailFace),B=b(-13),P=(e.tailFace+e.tipFace)*.5,F=Ri(Ns(P)*1.65,0,1),W=g*u.sweep*F;n.save(),n.globalAlpha=A*Ri(Ns(P)*4-.68,0,1);let te=Ct(v-3.6),ue=O-6*e.tailFace-6*e.tipFace+P*1.55*W*te*te,ce=B*.94+3.05*W*te+3.1*_*F,Ve=[-1,2,1,3,5,5.5,2,-1,-1,2,6,0][r],We=[6,7,6,6,6,8,6,4,8,7,7,6][r]*(.16+.84*F**2)*(.93+.12*_+.07*Mo(v-3.22)),Le=j=>ue+P*(Ve*(1-Ns(j))*(.55+.45*F)+(Ve<1?3*j*j:0)+j*(ce-B)*.33),Y=j=>ce+We*j+.66*W*(Ct(v-3.6-Ns(j)*.84)-te),J=O-3.4*P,ee=B+1.43*W*Ct(v-2.91)+1.8*_*F,me=[O+d*1.4,B-1.82,J,ee-2.24];for(let j=-4;j<=4;j++)me.push(Le(j/4),Y(j/4));me.push(J,ee+2.24,O+d*1.4,B+1.82);let he=n.createLinearGradient(O,B,ue,ce);if(he.addColorStop(0,a),he.addColorStop(.31,h),he.addColorStop(.72,h+"ec"),he.addColorStop(1,c+"e6"),L(he,me,.95),n.save(),n.clip(),S)for(let j=-4;j<4;j++){let ne=j/4,oe=ne+.25,Oe=.8*P;U(c+"d9",Le(ne)+Oe,Y(ne),Le(oe)+Oe,Y(oe),.63),(r===8||r===7||r===2||r===11||o)&&(n.fillStyle=o?"#fffad1":r===11?"#73f8ff":rn+"bc",n.fillRect(O+(Le(ne)-O)*.68-.4,B+(Y(ne)-B)*.68-.4,.86,.86))}if(S){for(let j=-3;j<=3;j++){let ne=j/4;n.beginPath(),n.moveTo(O,B+ne),n.quadraticCurveTo(J,ee+ne*1.9,Le(ne),Y(ne)),n.lineWidth=.64,n.strokeStyle=j%2?"#fffbc68f":"#24185066",n.stroke()}if([0,1,8,9].includes(r))for(let j=-4;j<4;j++){let ne=j/4,oe=ne+.25;U(r===9?c:rn,Le(ne)+P*1.35,Y(ne)*.91+ce*.09,Le(oe)+P*1.35,Y(oe)*.91+ce*.09,.82)}}n.restore(),n.restore(),n.save(),n.scale(y*Math.max(x,.075),1);let ke=(r===7?1.3:.42)*Ct(w-1.2);if(n.transform(1,-b(-11)/14,.045*Ct(v-1.45)*x,1+.047*ke+.05*_,0,b(-4)),n.drawImage(Xd(e.k),-17,-21,34,42),r===6){let j=2.5*Ct(w*.73-1.6)+1.4*Ct(v-2.8)+_*3,ne=n.createLinearGradient(0,-13,0,-26);ne.addColorStop(0,h),ne.addColorStop(.46,c),ne.addColorStop(1,"#fffef3"),n.beginPath(),n.moveTo(-.6,-p+1),n.bezierCurveTo(-4,-22,-6,-27,-15,-26+j*.6),n.quadraticCurveTo(-21,-25+j,-24,-27+j),n.bezierCurveTo(-19,-22+j,-14,-25+j,-10,-21),n.quadraticCurveTo(-8,-19,-8,-10),n.closePath(),n.lineWidth=1.15,n.strokeStyle=rn,n.stroke(),n.fillStyle=ne,n.fill(),n.beginPath(),n.moveTo(-5,-14),n.quadraticCurveTo(-6,-24,-14,-25+j*.72),n.lineWidth=.78,n.strokeStyle=h,n.stroke(),U("#ffffffdc",-3,-16,-6,-21,.57)}if(r===8)for(let j=-3;j<=3;j++){let ne=j*5.5-3+Ct(w-.4*j)*1.6,oe=-22+Ns(j)*2+Ct(v*.4+j);L(h,[j*3-2,-6,ne,oe,j*3+2,-7],1),U(c,j*3,-8,ne,oe,.8);for(let Oe of[.44,.69,.85]){let be=j*3+(ne-j*3)*Oe,De=-7+(oe+7)*Oe;U(Oe===.69?a:c,be-.74,De,be+.74,De,.88)}U(rn,(j*3+ne)*.5-1,(oe-7)*.5,(j*3+ne)*.5+1,(oe-7)*.5,1.2)}n.restore();let Qe=Ri((x-.07)*2.55,0,1);if(n.save(),n.translate(2*d,0),n.scale(y*T,1),Qe<1&&(n.globalAlpha=A*(1-Qe**12),n.drawImage(Ch(e.k,!0),-18,-15,36,30)),Qe>0){n.globalAlpha=A*Qe;let j=Ch(e.k);if(!S)n.drawImage(j,-18,-15,36,30);else{let ne=s*e.size>1.45?2:4;for(let oe=0;oe<24*Yn;oe+=ne){let Oe=oe/Yn-16;n.drawImage(j,oe,0,ne+1,j.height,Oe,b(Oe+.5*ne/Yn)-15,(ne+1)/Yn,30)}n.drawImage(j,24*Yn,0,12*Yn,j.height,8,-15,12,30)}}n.restore();let N=d+.34*(e.face-d),it=.57+e.chomp*(1.4+Ct(v*2));L(rn,[16*N-1.65,1.5,16*N+1.65,1.53-.1*x,16*N+1,1.6+it,16*N-1,1.5+it]),e.chomp>.25&&U("#ff9877",16*N-.8,1.7+it*.6,16*N+.8,1.7+it*.6);for(let j of[-1,1]){let ne=Ri(1+Math.min(0,j*N)*3.3+.28,0,1);if(!ne)continue;n.globalAlpha=A;let oe=j*N<0?j*(5+Ns(N)*9):(r===2||r===6?5:6)*N+j*5,Oe=-p*.29;n.save(),n.translate(oe,Oe);let be=r===10?1.81:r===7?3.15:2.57;n.scale(ne*be/2.5,(.65+.35*ne)*be/2.5),n.drawImage(qd(e.k),-2.86,-2.86,5.72,5.72),n.restore();let De=e.wing,St=[.89,1,.82,.79,1.75,.86,.9,.7,1.74,.98,.7,.95][r],et=5*d+j*(1-x)*5,D=w+.55*j*(1-x)+.41*j*e.turn,C=Ct(D+.22*Ct(D)),G=u.fan*(1-.36*e.effort+.46*_)*(1-De),Z=-(8+De*8+1.45*G*Mo(D))*d*St+j*(1-x)*(8+2*C)*ne,Q=1.56+C*G*1.72+De*8+b(-4)*.47,$=St*(4.1+G*Mo(D-.43)+De*2+1.16*_),Ce=[0,1,5,7,8,9].includes(r)?h:l,le=r===4||r===10,Me=fe=>et+Z*(le?1-.66*fe:1-.35*fe*fe+.07*Ct(fe*3)),Se=fe=>Q+$*(le?fe*.62:fe)+G*.94*(Ct(D-fe*1.28)-Ct(D)),ie=[et,.6,et+Z*.72,Q-.47];for(let fe=0;fe<=5;fe++)ie.push(Me(fe/5),Se(fe/5));ie.push(et+Z*.34,Se(1)-.55,et,2.85),n.globalAlpha=A*ne*.88;let ge=n.createLinearGradient(et,0,et+Z,Q+$*.68);if(ge.addColorStop(0,a),ge.addColorStop(.37,Ce),ge.addColorStop(.81,(r===4?h:Ce)+"c0"),ge.addColorStop(1,c+"da"),L(ge,ie,.62),S)for(let fe=0;fe<5;fe++){let _e=fe/5;U(r===0?rn:c+"ef",Me(_e),Se(_e),Me(_e+.2),Se(_e+.2),r===0?.65:.38)}if(S){for(let fe=0;fe<4;fe++){let _e=.1+.25*fe;U(fe%2?"#ffffff97":"#15254e66",et,1+fe*.34,Me(_e),Se(_e),r===8?.76:.33)}U("#fffccebe",et,.67,et+Z*.72,Q-.39,.57)}if(r===8)for(let fe=0;fe<5;fe++){let _e=fe*.25;U(fe%2?c:h,et,1+fe*.42,Me(_e)+Z*(.1+.09*Mo(fe)),Se(_e)+fe*.91,1.14),U(rn,Me(_e)-Z*.18,Se(_e)*.9,Me(_e)-Z*.13,Se(_e)*.94,.94)}}if(n.globalAlpha=A,o&&S)for(let j=0;j<3;j++){let ne=.12+1.07*(.5+.5*Ct(e.clock*3+j*2))**3,oe=Mo(e.clock*.66+j*2.1)*21,Oe=Ct(e.clock*.66+j*2.1)*17;n.fillStyle="#fffdba",n.fillRect(oe-.45,Oe-ne,.9,2*ne),n.fillRect(oe-ne,Oe-.45,2*ne,.9)}n.restore()}var Rh=n=>Rt[n.spec].name+"  Lv."+n.level;function Zd(n,e,t,i){let{button:s,line:r,tank:o}=i,a=e.save,l=null;function c(x){i.show(x,"work"),l=null}function h(x){let y=Ut(x);return x.id+" \xB7 "+Rh(x)+`
`+y.cols+"\xD7"+y.rows+" \u683C   /   \u5BB9\u91CF "+wn(x,a.rank)+(x.spec==="cylinder"?"   /   "+ls[x.light]:"")}function p(x,y,v){let M=a.individuals.find(b=>b.uid===x),w=s("#"+x+"  "+Mn[M.kind]+`
`+Ao(M.kind)+" \xB7 "+M.score+" \u5206",v);w.className="pick",w.setAttribute("aria-pressed",String(y));let E=document.createElement("canvas");E.width=104,E.height=76;let T=new cs(M.kind,0,0,1);return T.size=1,T.beat=0,Bc(E.getContext("2d"),T,52,38,1.45),w.prepend(E),w}function f(x){let y=Ds(n.record,x),{before:v,after:M,cost:w,capacity:E}=y,T=x.i;c(x.action==="upgrade"?"\u5347\u7EA7\u9884\u89C8":"\u786E\u8BA4\u53D8\u66F4");let b=wn(v,a.rank);if(r(zr[M.level-1]+"   Lv."+M.level,"tierName"),r(Rt[M.spec].name+"   \xB7   "+M.id+"   /   \u5BB9\u91CF "+b+" \u2192 "+E,"highlight"),x.action==="upgrade"){let I=r("","stepRow");Rt[M.spec].capacity.forEach((P,F)=>{let W=document.createElement("span");W.innerText="Lv."+(F+1)+`
`+wn({...M,level:F+1},a.rank)+" \u53EA",F+1===M.level&&(W.className="next"),I.append(W)});let O=!1,B=s("\u67E5\u770B\u539F\u7F38",()=>{O=!O,t.focus(T,O?void 0:M),B.innerText=O?"\u67E5\u770B\u5347\u7EA7\u540E":"\u67E5\u770B\u539F\u7F38"})}else y.swap&&r(v.id+" "+Rh(v)+" \u5C06\u4F5C\u4E3A\u7A7A\u7F38\u5165\u5E93");x.action==="light"&&r("\u706F\u8272   "+ls[M.light]);let S=a.coins-w,A;try{A=vh(n.record,x)}catch(I){r(I.message,"warning")}if(r((w?w+" \u91D1":"\u514D\u8D39")+"   \xB7   \u4F59\u989D "+a.coins+(S>=0?" \u2192 "+S:""),"sum"),t.focus(T,M,A?.next.save.exhibits[T].residents),A){let I=A.next.save.exhibits[T].residents.length;r("\u5728\u5C55 "+I+" \u53EA  \xB7  \u9020\u666F\u4FDD\u7559 "+a.exhibits[T].decor.length+` \u4EF6
\u7968\u4EF7 `+e.rep.price+" \u2192 "+A.ticket+" \u91D1"+(x.action==="upgrade"?"   \xB7   \u6210\u957F +12 XP":""))}x.remove.length&&r("\u8F6C\u5165\u6682\u517B   #"+x.remove.join("\u3001#")),x.add.length&&r("\u8F6C\u5165\u5C55\u7F38   #"+x.add.join("\u3001#")),l={...x,cost:w,capacity:E,valid:!!A};let L=!1,U=s(x.action==="upgrade"?"\u786E\u8BA4\u5347\u7EA7":"\u786E\u8BA4\u53D8\u66F4",()=>{if(L||!A)return;let I=Pd(n,x);L=!0,c(x.action==="upgrade"?"\u5347\u7EA7\u6210\u529F":"\u5E03\u7F6E\u5B8C\u6210"),t.rebuild(T,x.action==="upgrade"||y.swap),r("\u2726  "+zr[M.level-1]+"  \u2726","tierName prize"),r(Rh(M)+" \xB7 "+M.id,"highlight"),r("\u5BB9\u91CF "+b+" \u2192 "+E+" \u53EA","sum prize"),y.swap&&r(v.id+" \u5DF2\u5165\u5E93 \xB7 \u53EF\u514D\u8D39\u590D\u7528"),r("\u5269\u4F59 "+a.coins+" \u91D1   \xB7   \u95E8\u7968 "+I.ticket+" \u91D1"),s("\u5B8C\u6210",()=>o(T),!0),M.level<5?s("\u7EE7\u7EED\u5347\u7EA7",()=>f(Ls(n.record,T,"upgrade"))):r("\u5DF2\u8FBE\u5230\u6700\u9AD8\u7B49\u7EA7","highlight")},!0);U.disabled=!A,(y.swap||x.action==="move")&&s("\u91CD\u65B0\u6446\u653E",()=>m(x)),s("\u53D6\u6D88",()=>o(T))}function u(x){let y=Ds(n.record,x),v=x.i,M=x.action==="residents",w=a.exhibits[v].uids;c(M?"\u8C03\u6574\u5C45\u6C11":"\u9009\u62E9\u6682\u517B\u4E2A\u4F53"),t.focus(v,y.after);let E=r("","highlight"),T=s("\u6838\u5BF9\u540D\u5355",()=>f(x),!0);s("\u53D6\u6D88",()=>o(v));let b=()=>{let A=w.length-x.remove.length+x.add.length;E.innerText=M?"\u5728\u5C55 "+A+" / "+y.capacity+"   \xB7   \u9009\u4E2D\u540E\u79FB\u5230\u53E6\u4E00\u4FA7":"\u8FD8\u9700\u9009\u62E9 "+(y.needed-x.remove.length)+" \u53EA\u8F6C\u5165\u6682\u517B\u7BB1",T.disabled=M?A>y.capacity||!(x.add.length+x.remove.length):x.remove.length!==y.needed};function S(A,L){for(let U of A){let I=p(U,L.includes(U),()=>{let O=L.indexOf(U);O>=0?L.splice(O,1):(M||L.length<y.needed)&&L.push(U),I.setAttribute("aria-pressed",String(L.includes(U))),b()})}}if(r("\u5728\u5C55 \xB7 \u52FE\u9009\u8F6C\u5165\u6682\u517B\u7BB1"),S(w,x.remove),M){let A=new Set(a.exhibits.flatMap(U=>U.uids)),L=a.individuals.filter(U=>!A.has(U.uid)).map(U=>U.uid);r("\u6682\u517B\u7BB1 \xB7 "+L.length+" \u53EA"),S(L,x.add)}b()}function m(x){let{after:y,needed:v,swap:M,cost:w}=Ds(n.record,x),E=x.i;c("\u6446\u653E\u5C55\u7F38"),r(h(y),"highlight"),r("\u70B9\u6309\u6216\u62D6\u52A8\u5B9A\u4F4D\uFF0C\u9EC4\u8272\u4E3A\u89C2\u8D4F\u70B9\u3002");let T=r(""),b=!1;function S(L,U){if(b&&L===x.col&&U===x.row)return;b=!0,x.col=L,x.row=U;let I=Ii({...a.tanks[E],col:L,row:U},y,E),O="";try{xh(n.record,x)}catch(B){O=B.message}T.className=O?"warning":"highlight",T.innerText=O||"\u53EF\u653E\u7F6E   \xB7   \u7B2C "+(L+1)+" \u5217\uFF0C\u7B2C "+(U+1)+" \u884C",t.draw(I,!O),A.disabled=!!O,l={...x,cost:w,valid:!O,error:O}}for(let[L,U,I]of[["\u2190",-1,0],["\u2191",0,-1],["\u2193",0,1],["\u2192",1,0]])s(L,()=>S(x.col+U,x.row+I));r((w?"\u8D2D\u7F6E "+w+" \u91D1":"\u514D\u8D39")+(v&&M?"   \xB7   \u9700\u6682\u517B "+v+" \u53EA":""));let A=s(v&&M?"\u9009\u62E9\u6682\u517B":"\u4E0B\u4E00\u6B65",()=>v&&M?u(x):f(x),!0);M&&s("\u91CD\u9009",()=>_(E)),s("\u53D6\u6D88",()=>o(E)),t.place(E,S),S(x.col,x.row)}function _(x){c("\u66FF\u6362\u5C55\u7F38"),t.focus(x),r("\u5C55\u7F38\u4ED3\u5E93   \xB7   "+a.fleet.stock.length+" \u53E3","highlight"),a.fleet.stock.length||r("\u65E7\u7F38\u4F1A\u81EA\u52A8\u5165\u5E93\uFF0C\u518D\u6B21\u4F7F\u7528\u514D\u8D39\u3002");function y(v,M){let w=Rt[v.spec],E=a.fleet.stock.filter(A=>A.spec===v.spec).length,T=M?w.name+"   "+w.price+` \u91D1
`+w.cols+"\xD7"+w.rows+" \u683C   Lv.1 \xB7 "+wn(v,a.rank)+" \u53EA"+(E?"   \u5E93\u5B58 "+E:""):h(v)+"  \xB7  \u514D\u8D39",b=s(T,()=>{let A=Ls(n.record,x,M?"buy":"reuse",M?v.spec:v.id);c("\u89C4\u683C\u9884\u89C8"),t.focus(x,v),r(h(Ds(n.record,A).after),"highlight"),r("\u5BB9\u91CF\u4E0A\u9650   "+w.capacity[4]+" \u53EA   \xB7   "+(M?w.price+" \u91D1":"\u4ED3\u5E93\u590D\u7528\u514D\u8D39"));let L=(M?w.price:0)-a.coins;L>0&&r("\u8FD8\u5DEE "+L+" \u91D1","warning"),E&&M&&r("\u4ED3\u5E93\u5DF2\u6709 "+E+" \u53E3\u540C\u89C4\u683C\u5C55\u7F38\uFF0C\u53EF\u8FD4\u56DE\u514D\u8D39\u9009\u7528\u3002"),s("\u9009\u62E9\u4F4D\u7F6E",()=>m(A),!0).disabled=L>0,s("\u91CD\u9009",()=>_(x)),s("\u53D6\u6D88",()=>o(x))});b.className="pick";let S=document.createElement("span");S.className="mini "+v.spec,S.innerText="L"+v.level,b.prepend(S)}for(let v of a.fleet.stock)y(v,!1);r("\u8D2D\u7F6E\u65B0\u7F38   \xB7   \u4F59\u989D "+a.coins+" \u91D1","highlight");for(let v of kr)y({spec:v,id:"",level:1,light:0},!0);s("\u8FD4\u56DE",()=>o(x))}function g(x,y){let v={...a.fleet.active[x],level:y};c("\u4E94\u7EA7\u5916\u89C2 \xB7 "+Rt[v.spec].name),t.focus(x,v),r("\u81EA\u7531\u9884\u89C8 \xB7 \u4E0D\u6D88\u8017\u91D1\u5E01","highlight");let M=["\u6696\u6728\u677F\u4E0E\u94C6\u9489\uFF0C\u7425\u73C0\u8272\u5E95\u7802","\u94F6\u8272\u5305\u89D2\u4E0E\u51B0\u84DD\u706F\u5E26","\u78A7\u7389\u5E95\u5EA7\u4E0E\u6447\u66F3\u7684\u6C34\u8349","\u60AC\u6D6E\u91D1\u8FB9\u4E0E\u53CC\u5C42\u6D41\u5149","\u68F1\u9762\u6C34\u6676\u4E0E\u6781\u5149\u6C34\u8272"];for(let w=1;w<=5;w++){let E=s("Lv."+w+"   "+zr[w-1]+"  \xB7  "+wn({...v,level:w},a.rank)+` \u53EA
`+M[w-1],()=>g(x,w));E.className="pick grade g"+w,E.setAttribute("aria-pressed",String(y===w))}s("\u8FD4\u56DE\u5C55\u7F38",()=>o(x),!0)}function d(x){let y=a.fleet.active[x];r(zr[y.level-1]+"   \xB7   "+Ut(y).cols+"\xD7"+Ut(y).rows+" \u683C","tierName"),s(y.level===5?"\u5DF2\u6EE1\u7EA7":"\u5347\u7EA7 \xB7 "+Io(y)+" \u91D1",()=>f(Ls(n.record,x,"upgrade")),!0).disabled=y.level===5,s("\u66FF\u6362\u5C55\u7F38",()=>_(x)),s("\u4E94\u7EA7\u9884\u89C8",()=>g(x,y.level)),s("\u79FB\u52A8",()=>m(Ls(n.record,x,"move"))),s("\u8C03\u6574\u5C45\u6C11",()=>u(Ls(n.record,x,"residents"))),y.spec==="cylinder"&&s("\u706F\u8272 \xB7 "+ls[y.light],()=>{let v=Ls(n.record,x,"light");v.light=(y.light+1)%3,f(v)})}return{menu:d,preview:()=>l}}var kc=n=>n===0?2:n===1?3:n===24?4:n===33?5:0;function Jd(n){let e=new Map;return(t,i,s,r,o)=>{let a=e.get(s);if(!a){let p=document.createElement("canvas");p.width=144,p.height=114;let f=p.getContext("2d"),u=new cs(s,0,0,1);u.size=1;let m=new _s(p);m.colorSpace=Wt,m.magFilter=$t,m.minFilter=Xt,m.generateMipmaps=!1,e.set(s,m),a=m;let _=-1;n.push(g=>{let d=Math.floor(g*15);d!==_&&(_=d,u.clock=g,u.beat=g*4,u.finBeat=g*6,u.pulse=.76,f.clearRect(0,0,144,114),f.save(),Bc(f,u,72,57,1.93),f.restore(),m.needsUpdate=!0)})}let l=new qe(new It,new tn({map:a,transparent:!0,depthWrite:!1,side:Lt}));l.onBeforeRender=(p,f,u)=>{l.quaternion.copy(t.quaternion).invert().multiply(u.quaternion),l.updateMatrixWorld()},l.renderOrder=2,l.layers.set(1),t.add(l);let c=zs(s%48),h=ai(s%48);return n.push(p=>{let f=r*2.41+p*(h?.29:.63),u=c?(r+.5)/o*2-1:de(f);l.position.set(i.x+u*(i.w*.5-.51),h?1.053:.92+i.h*(.22+.54*((r+.5)/o))+.078*de(f*2),i.z+.27*Re(f)),l.scale.set(c?1.04:1.15*Math.tanh(6*Re(f)),.89,1)}),l}}var on=n=>document.getElementById(n);function $d(n,e,t,i,s){let r=e.save,o=e.state,a=on("panel"),l=on("content"),c=document.querySelector("main"),{focus:h,solo:p}=t,f=Zd(n,e,t,{show:d,line:y,button:v,tank:S}),u=r.wing??0,m="",_=-1,g="";function d(I,O){c.classList.remove("hide"),(m==="tank"||m==="work")&&O!=="tank"&&O!=="work"&&(p(_,-1),h(null)),m=O,a.hidden=!1,on("title").textContent=I,l.replaceChildren(),l.scrollTop=0}function x(){(m==="tank"||m==="work")&&(p(_,-1),h(null)),m="",a.hidden=!0,l.replaceChildren()}function y(I,O=""){let B=document.createElement("div");return B.className=O,B.innerText=I,l.append(B),B}function v(I,O,B=!1){let P=document.createElement("button");return P.innerText=I,P.className=B?"gold":"",P.onclick=()=>{try{O()}catch(F){M(String(F))}},l.append(P),P}function M(I){let O=y(I,"warning");l.prepend(O),l.scrollTop=0}function w(I){n.write(I)?location.reload():M(n.error)}function E(I,O=[]){d("\u786E\u8BA4\u9986\u85CF\u526F\u672C","confirm");let B=I.save,P=B.exhibits.reduce((F,W)=>F+W.residents.length,0);y("Lv."+B.rank+"   \xB7   "+B.coins+" \u91D1\u5E01","highlight"),y(B.tanks.length+" \u53E3\u5C55\u7F38   /   "+P+" \u53EA\u5728\u5C55   /   "+(B.individuals.length-P)+" \u53EA\u6682\u517B"),y("\u5C06\u66FF\u6362\u5F53\u524D 3D \u8FDB\u5EA6\u5E76\u4FDD\u7559\u4E0A\u6B21\u5FEB\u7167\u3002\u539F\u7248\u4E0D\u53D7\u5F71\u54CD\uFF0C\u4E24\u8FB9\u8FDB\u5EA6\u72EC\u7ACB\u3002"),v("\u786E\u8BA4\u8F7D\u5165",()=>w(I),!0),v("\u53D6\u6D88",x),O.length&&y(O.join(`
`))}function T(I){if(I&&JSON.parse(I)?.format)E(vo(I));else{let O=Ad(I);E(O.record,O.notes)}}function b(){d("\u6211\u7684\u6C34\u65CF\u9986","library"),y((e.sample?"\u793A\u4F8B\u9986":"\u72EC\u7ACB\u9986\u85CF")+"   \xB7   "+r.tanks.length+" \u7F38   \xB7   "+r.individuals.length+" \u53EA","highlight"),v("\u8BFB\u53D6\u539F\u7248\u526F\u672C",()=>T(Cd()),!0),v("\u5BFC\u5165 JSON",()=>on("file").click()),y("\u53EA\u8BFB\u5BFC\u5165\uFF0C\u786E\u8BA4\u524D\u53EF\u9884\u89C8\u3002\u4E24\u7248\u8FDB\u5EA6\u72EC\u7ACB\u3002\u82E5\u672A\u627E\u5230\u540C\u6E90\u5B58\u6863\uFF0C\u8BF7\u7528\u539F\u6D4F\u89C8\u5668\u6253\u5F00\u539F\u7248\u5730\u5740\u5E76\u5728\u672B\u5C3E\u52A0 #export-3d\u3002");let I=document.createElement("a");I.href="../index.html#export-3d",I.target="_blank",I.rel="noopener",I.innerText="\u6253\u5F00\u539F\u7248\u53EA\u8BFB\u5BFC\u51FA\u9875 \u2197",l.append(I),y("3D \u5B58\u6863","highlight"),v("\u5BFC\u51FA\u8FDB\u5EA6",()=>Rd(n.record)),v("\u6062\u590D\u5907\u4EFD",()=>E(n.backup())),v(e.sample?"\u7EE7\u7EED\u6211\u7684\u9986":"\u4F53\u9A8C\u793A\u4F8B\u9986",()=>w(n.alternate())),n.error&&(M(n.error),v("\u91CD\u8BD5\u4FDD\u5B58",()=>{n.write()?x():M(n.error)})),y("\u5C55\u5385\u4E0E\u9986\u85CF","highlight");for(let P=0;P<Dn(r.rank);P++){let F=P;v(Uo[F].name,()=>{if(F===u)return b();n.switchWing(F)?location.reload():M(n.error)},P===u)}for(let P of e.floor.tanks)v(r.tankIds[P.index]+"  \xB7  "+r.exhibits[P.index].residents.length+" \u53EA",()=>S(P.index));let O=new Set(r.exhibits.flatMap(P=>P.uids)),B=r.individuals.filter(P=>!O.has(P.uid));y("\u6682\u517B\u7BB1   \xB7   "+B.length+" \u53EA","highlight");for(let P of B)y("#"+P.uid+"  "+Mn[P.kind]+"  "+P.score+" \u5206")}function S(I){if(I<0){d("\u9CB8\u9CA8\u5168\u666F\u7F38","feature"),y("\u516C\u5171\u5C55\u666F \xB7 \u4E0D\u5360\u7528\u9986\u85CF\u540D\u989D"),v("\u6F5C\u5165\u73CA\u745A\u6D45\u6E7E",()=>s(1),!0);return}_=I,d(r.tankIds[I]+"   "+Rt[r.fleet.active[I].spec].name+"   Lv."+r.tanks[I].level,"tank"),h(I),p(I,-1),f.menu(I),v("\u7F38\u5185\u9020\u666F",()=>i(I));let O=r.exhibits[I];y("\u5C45\u6C11 "+O.residents.length+" / "+wn(r.fleet.active[I],r.rank)+"     \u9020\u666F "+O.decor.length+" \u4EF6","highlight"),O.residents.length||y("\u8FD9\u53E3\u5C55\u7F38\u6682\u65F6\u6CA1\u6709\u5C45\u6C11\u3002"),O.residents.length&&y("\u70B9\u9009\u4E2A\u4F53\u72EC\u8D4F\uFF0C\u518D\u70B9\u4E00\u6B21\u6062\u590D\u7FA4\u6E38"),O.residents.forEach((B,P)=>{let F=document.createElement("button");F.className="resident",l.append(F),F.innerText=Mn[B]+"   #"+O.uids[P]+`
`+Ao(B)+"  \xB7  "+O.scores[P]+" \u5206"+(kc(B)?"":"  \xB7  \u50CF\u7D20\u9884\u89C8"),F.setAttribute("aria-pressed","false"),F.onclick=()=>{let W=F.getAttribute("aria-pressed")!=="true";l.querySelectorAll(".resident").forEach(te=>te.setAttribute("aria-pressed","false")),F.setAttribute("aria-pressed",String(W)),p(I,W?P:-1)},F.style.borderLeftColor=ou[Ur(B)]}),e.sample&&v("\u6F5C\u5165\u73CA\u745A\u6D45\u6E7E",()=>s(I===0?2:5),!0),v("\u8FD4\u56DE\u5C55\u5385",x,!0),v("\u5168\u90E8\u5C55\u7F38",b)}function A(){d("\u4ECA\u65E5\u8425\u4E1A","report");let I=o.daily,O=e.rep;y(o.day+"   \xB7   \u5168\u9986\u95E8\u7968","highlight"),y("\u5165\u9986 "+I.sold+" \u4EBA   \xB7   \u6536\u5165 "+I.revenue+" \u91D1","sum"),y("\u57FA\u7840 "+I.base+"   +   \u4EBA\u6C14 "+I.premium+"   +   \u88C5\u4FEE "+I.decor),y("\u62CD\u7167 "+I.photos+" \u6B21    \u4F11\u606F "+I.rests+" \u6B21    \u79BB\u9986 "+I.departed+" \u4EBA"),y("\u5F53\u524D\u7968\u4EF7 "+O.price+" \u91D1 / \u4EBA","highlight"),y("\u57FA\u7840 "+O.base+"   +   \u4EBA\u6C14 "+O.premium+"   +   \u88C5\u4FEE "+O.decor.fee),y("\u4EBA\u6C14 "+O.value+" / 100   \xB7   \u6392\u961F "+o.people.filter(Is).length+" \u4EBA"),y("\u5C55\u7F38\u6210\u957F "+r.fleet.upgradeXP+" XP   \xB7   \u4ED3\u5E93 "+r.fleet.stock.length+" \u53E3","highlight"),y("\u4EC5\u7ED3\u7B97\u5F53\u524D\u5C55\u5385\u5728\u7EBF\u95E8\u7968\u3002\u67E5\u770B\u62A5\u8868\u65F6\u6682\u505C\u8425\u4E1A\u3002"),v("\u8FD4\u56DE\u8425\u4E1A",x,!0)}on("close").onclick=x,on("library").onclick=b,on("report").onclick=A,on("warning").onclick=b;let L=0;l.addEventListener("touchstart",I=>{L=I.touches[0].clientX}),l.addEventListener("touchmove",I=>{if(innerWidth<innerHeight){let O=I.touches[0].clientX;l.scrollTop+=O-L,L=O}});let U=on("file");return U.onchange=async()=>{let I=U.files?.[0];if(U.value="",!!I)try{if(I.size>8*1024*1024)throw Error("\u6587\u4EF6\u8FC7\u5927");T(await I.text())}catch(O){M(String(O))}},on("name").textContent=(e.sample?"\u793A\u4F8B\u9986":Uo[u].name)+" Lv."+r.rank,{close:x,tank:S,preview:()=>m==="work"?f.preview():null,get selected(){return m==="tank"?_:null},get open(){return!!m},get frozen(){return!!m&&m!=="tank"},update(){let I=r.coins+" \u91D1  \xB7  "+e.count+" \u4EBA\u5728\u9986";g!==I&&(g=I,on("stats").textContent=I),on("warning").hidden=!n.error,on("gain").style.opacity=String(Math.min(1,o.flash*3)),on("gain").style.transform="translateY("+(-1.5+o.flash)+"em)",o.flash>0&&(on("gain").textContent="\u95E8\u7968 +"+o.amount)}}}var Ph=[15750469,5495242,16756277,16222381,7180799,16774105,9655477],vv=[3744570,6568497,16297810,2105656,11161649];function Ih(n){let e=new un,t=Ph[n%7],i=[16761751,16767662,12481618,16758145][n%4],s=vv[n%5],r=n%2?ut:4611201,o=1643820,a=e.box.bind(e);a(0,.727,0,.44,.517,.32,t),a(0,.98,0,.24,.115,.24,i),a(0,.58,0,.46,.059,.335,n%2?Ot:ut),n%3===0&&a(0,.532,0,.52,.164,.398,t),a(0,1.267,0,.562,.523,.498,i),a(0,1.52,-.026,.62,.183,.571,s),a(0,1.307,-.197,.59,.36,.22,s);for(let h of[-1,1]){a(h*.119,1.235,.255,.059,.093,.028,o),a(h*.13,1.26,.274,.022,.026,.012,Ot),a(h*.178,1.158,.252,.088,.039,.011,16025714),a(h*.287,1.35,0,.067,.225,.45,s),a(h*.284,1.206,-.025,.076,.12,.116,i);let p=h===1?4:5,f=h===1?6:7;a(h*.124,.308,0,.175,.428,.212,r,p),a(h*.124,.094,.039,.199,.161,.309,n%2?7222336:o,p),a(h*.124,.042,.039,.204,.069,.315,Ot,p),a(h*.289,.848,0,.147,.212,.257,t,f),a(h*.286,.666,.024,.139,.203,.171,i,f),a(h*.154,.832,.172,.052,.267,.031,ut)}a(0,.765,-.207,.361,.383,.183,ut),a(0,.721,-.304,.302,.18,.037,Ph[(n+2)%7]),a(0,.82,-.332,.086,.056,.025,Ot);for(let h=0;h<4;h++)a(.077*h-.172,1.444-h%2*.04,.24,.094,.152,.069,s);n%3===0?(a(0,1.601,0,.661,.162,.602,Ph[(n+2)%7]),a(0,1.544,.295,.633,.064,.298,Ot),a(0,1.705,0,.113,.052,.117,Ot)):n%3===1?(a(0,1.32,-.331,.26,.28,.226,t),a(0,1.12,-.422,.28,.431,.21,s)):a(.161,1.62,0,.239,.111,.398,s),a(0,.67,.232,.29,.156,.125,o,8),a(0,.67,.31,.122,.114,.059,9627115,8);let l=Rs.clone();l.uniforms={...Rs.uniforms,motion:{value:new pt}},l.vertexShader=`uniform vec4 motion;
`+Rs.vertexShader.replace("vec3 N=",`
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
 vec3 N=`);let c=new qe(e.finish(),l);return c.scale.setScalar(n%5===2?.69:.9+.048*(n%4)),c}var zc=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)};function _v(n,e){let t=Ih(n),i=Ti(0,0,1.35,.99),s=new qe(new ao(.16),new tn({color:16776424}));return t.add(s),s.position.set(0,1.16,.51),e.add(t,i),{body:t,foot:i,flash:s}}function jd(n,e){let t=new Map;return{update(i){let s=new Set(e.state.people.map(r=>r.id));for(let[r,{body:o,foot:a,flash:l}]of t)s.has(r)||(n.remove(o,a),o.geometry.dispose(),o.material.dispose(),l.geometry.dispose(),l.material.dispose(),t.delete(r));for(let r of e.state.people){t.has(r.id)||t.set(r.id,_v(r.id,n));let{body:o,foot:a,flash:l}=t.get(r.id),c=r.age,h=r.phase==="rest"?zc((c-.17)*1.7)*zc((4.2-c)*1.7):0,p=r.phase==="photo"?zc(c*2.6)*zc((1.5-c)*2.4):0,f=r.phase==="pay"?Math.sin(Math.min(kn,c*3.35)):0,u=r.target?.seat,m=r.distance*8.6/o.scale.x,_=hn(r.x+r.sideX,u?.x??r.x,h),g=hn(r.z+r.sideZ,u?.z??r.z,h),d=.043*r.pace*de(m)**2+.009*de(i*3+r.id);o.position.set(_,.018+d+h*(.56-.51*o.scale.x),g),a.position.set(_,.014,g),o.rotation.y=r.angle,o.rotation.z=.031*r.pace*Re(m),o.material.uniforms.motion.value.set(.63*r.pace*de(m),p-f,.046*de(i*2+r.id)+.26*(r.look??0),h),l.visible=p>.9&&Math.abs(c-.68)<.094,l.scale.setScalar(Math.max(0,1-Math.abs(c-.68)*10))}}}}function Kd(n,e,t){let s=t+1.43;n.add(Ti(-3.02,s,3.5,2.42)),e.box(-3.02,.39,s,1.77,.8,1.46,si);for(let h of[.12,.73])e.box(-3.02,h,s,1.87,.083,1.54,st,3);e.box(-3.02,.84,s,1.98,.14,1.57,Ot);for(let h of[-1,1])e.box(-3.02-.8,1.52,s+.63*h,.096,1.66,.096,st,3),e.box(-3.02+.74,1.52,s+.63*h,.081,1.66,.081,ut);for(let h=-4;h<=4;h++){let p=h%2?Ot:15948102;e.box(-3.02+h*.24,2.25,s,.243,.157,1.94,p),e.box(-3.02+h*.24,2.12,s+.91,.243,.21,.118,p)}let r=Ih(5);r.position.set(-3.02,.35,s),r.rotation.y=1.21,n.add(r),e.box(-3.02,.42,s+.78,1.19,.36,.04,ut);let o=document.createElement("canvas");o.width=192,o.height=54;let a=o.getContext("2d");a.font="bold 46px Microsoft YaHei,sans-serif",a.textAlign="center",a.fillStyle="#ffe596",a.fillText("\u552E \u7968 \u5904",96,44);let l=new _s(o);l.colorSpace=Wt;let c=new qe(new It(1.16,.33),new tn({map:l,transparent:!0}));c.position.set(-3.02,.435,s+.81),n.add(c);for(let h=0;h<4;h++){let p=-1.46+.94*h;e.drum(p,.024,s,.246,.024,ut,0,8),e.drum(p,.041,s,.201,.011,st,3,8)}for(let h=0;h<2;h++){let p=h?3.58:2.16;for(let f of[-1,1])e.box(p+f*.12,.036,t+2.32,.2,.044,.15,h?16750953:Hn,1);e.box(p,.036,t+2.32+(h?.15:-.15),.16,.044,.167,h?16750953:Hn,1)}}function Qd(n,e,t,i){let{extra:s,front:r}=t,o=zn(331),a=new un;a.box(0,-.39,0,23.1,.76,16.1,ut),a.box(0,-.17,0,23.18,.09,16.18,st,3);let l=wi(a);l.scale.z=1+s/16,l.position.z=s/2,l.layers.set(1),n.add(l);function c(u,m,_){n.add(Ti(u,m,_*3.8,_*3.6)),e.drum(u,.36,m,_,.72,Ot,0,10),e.drum(u,.69,m,_+.045,.13,st,3,10),e.drum(u,.77,m,_*.85,.05,ut,0,10),e.drum(u,.15,m,_+.02,.16,si,0,10);for(let g=0;g<24;g++){let d=g*2.4,x=_*(.69+o()*1.31),y=_*(1.1+o()*1.84);e.grid(2,10,(v,M)=>{let w=(v-.5)*_*.73*de(M*3.14);return[[u+x*M*Re(d)-w*de(d),.78+y*de(M*2.09)+.06*(v===.5?1:0),m+x*M*de(d)+w*Re(d)],v===0?681819:g%2?3520377:9689455,0,.041*M]})}}function h(u,m,_){e.drum(u,.12,m,.3,.24,ut,0,8),e.drum(u,_/2,m,.082,_,st,3,8);for(let x of[-1,1])e.drum(u,_+.29*x,m,.26,.095,ut,0,8);e.drum(u,_,m,.215,.53,16768915,1,8),e.oval([u,_+.38,m],[.13,.14,.13],st,8,3);for(let x=0;x<4;x++)e.box(u+.16*Re(x*1.57+.78),_,m+.16*de(x*1.57+.78),.033,.54,.033,st,3);let g=new ct({transparent:!0,depthWrite:!1,blending:ei,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*(modelViewMatrix*vec4(0.,0.,0.,1.)+vec4(p*3.6,0.,0.));}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(1.,.52,.14,.48*exp(-dot(p,p)*21.));}"}),d=new qe(new It,g);d.position.set(u,_,m),d.renderOrder=6,n.add(d)}for(let u of[-1,1]){for(let m=-3;m<4+Math.floor(s/2.3);m++){let _=m*2.3;e.box(11.26*u,.3,_,.32,.6,2.3,si),e.box(11.26*u,.62,_,.42,.08,2.3,st,3),e.box(11.26*u,.51,_,.45,.044,1.7,Hn,1)}for(let m of[-6.7,-3.22]){e.box(8.07*u,3.17,m,.87,6.34,.84,ut);for(let _ of[-1,1])e.box(8.07*u,3.17,m+.43*_,.46,5.78,.04,si),e.box(8.07*u,3.17,m+.47*_,.11,5.63,.05,16768913,1),e.box(8.07*u+.43*_,3.17,m,.06,5.9,.42,st,3);for(let _ of[.22,.57,5.98,6.25])e.box(8.07*u,_,m,1.09,.15,1.1,st,3);e.drum(8.07*u,6.42,m,.49,.18,ut,0,8),e.oval([8.07*u,6.55,m],[.28,.29,.28],Ot,10,1)}c(9.55*u,-3.7,.73),c(8.76*u,-2.96,.51),c(u*9.82,r+1.45,.77),h(4.99*u,r+1.5,2.24),c(8.48*u,r+1.37,.48)}for(let u of t.seats.slice(0,2)){let{x:m,z:_}=u.seat,g=u.angle===0?-1:1;n.add(Ti(m,_,3,1.2));for(let d=0;d<4;d++)e.box(m,.53,_+(d-1.5)*.15,2.11,.1,.136,d%2?14251586:16759661);for(let d=0;d<3;d++)e.box(m,.73+d*.16,_+.29*g,2.11,.134,.085,15178068);for(let d of[-1,1])e.box(m+d*.92,.53,_+.26*g,.1,1.06,.106,ut),e.box(m+d*.92,.25,_-.23*g,.11,.5,.12,ut),e.box(m+d*.92,.64,_,.1,.1,.61,st,3)}Kd(n,e,r);let p=new un;p.box(0,3.02,-7.64,22.75,6.04,.34,ut);for(let u=-11;u<=11;u++)p.box(u,3.1,-7.46,.87,6.12,.1,si),p.box(u,6.34,-7.63,.86,.36,.5,2516102),p.box(u,6.32,-7.35,.43,.09,.09,Hn,1);p.box(0,6.57,-7.63,23,.12,.57,st,3);let f=wi(p);return n.add(wi(e),f),f}var ep=1056062,yv=13533749,bv=[16760945,8510463,5504973,16768378,11993087];function tp(n,e){let{x:t,z:i,w:s,d:r,h:o,asset:a}=e,l=a.level,c=a.spec==="cylinder",h=o+.72,p=[8733735,3365241,479836,1515341,5330863][l-1],f=[15111756,12245227,15520664,st,16771503][l-1],u=c?[15838463,6617087,16766340][a.light]:bv[l-1];function m(y,v,M,w,E=0){c?n.drum(t,y,i,s/2+M,v,w,E,56):n.box(t,y,i,s+M*2,v,r+M*2,w,E)}function _(y,v,M,w,E=0){if(c){let T=s/2+M;n.tube([t,y-v/2,i],[t,y+v/2,i],T,T,w,w,56,E),n.grid(56,1,(b,S)=>[[t+(T-.094*S)*Re(b*je),y+v/2,i+(T-.094*S)*de(b*je)],w,E])}else for(let T of[-1,1])n.box(t,y,i+T*(r/2+M-.047),s+M*2,v,.094,w,E),n.box(t+T*(s/2+M-.047),y,i,.094,v,r+2*M-.18,w,E)}function g(y,v,M,w,E){n.tube([y,v-w,M],[y,v,M],.001,w*.71,E,u,5,3),n.tube([y,v,M],[y,v+w,M],w*.71,.001,u,16777215,5,3)}if(m(.065,.13,.108,l===1?4597303:ep),m(.16,.071,.08,f,3),m(.386,.39,l===4?-.094:.018,p),m(.61,.1,.082,l===1?5383729:ep),m(.688,.061,.111,f,3),m(.76,.083,.025,l===1?11821880:u,l===1?0:9),m(.823,.063,-.018,[12882275,3635097,4241820,3559570,6847181][l-1],2),_(h,.12,.067,p),l===1){for(let y=0;y<3;y++)_(.266+y*.123,.1,.036,[11559217,10045476,13398845][y]);_(h+.087,.062,.085,f)}else _(h-.074,.042,.055,u,9),_(h+.08,.05,.095,f,3),m(.227,.048,.061,u,9);let d=c?16:Math.ceil(s/.64);for(let y=0;y<d;y++)for(let v of c?[1]:[-1,1]){let M=y*je/d,w=c?de(M):0,E=c?Re(M):v,T=t+(c?w*(s/2+.04):s*((y+.5)/d-.5)),b=i+E*(r/2+.04);if(l===1){n.box(T,.385,b,.045,.36,.045,6502435);for(let S of[.265,.51])n.oval([T,S,b],[.036,.034,.036],f,6,3);c||n.box(T+.075,.36,b,.16,.015,.02,8206884)}else if(l===2)n.oval([T,.415,b],[.055,.054,.055],f,8,3);else if(l===3)for(let S=-1;S<=1;S++)n.oval([T+.083*S,.398-Math.abs(S)*.04,b],[.045,S?.065:.106,.045],S?4831628:u,7,3);else g(T,.405,b,.122,l===4?yv:7762175),l===5&&(g(T,h+.16,b,y%2?.11:.19,8881661),c||n.box(T,.273,b,.24,.024,.033,u,9))}l>=3&&(_(h+.155,.057,.055,l===3?2266753:p),_(.556,.031,.086,f,3),l===3&&_(.877,.055,-.004,8454114,9)),l>=4&&(_(h+.213,.063,.084,f,3),_(h+.3,.037,.038,u,9),_(.316,.041,.053,f,3),l===5&&_(.495,.034,.063,16756735,9));for(let y=0;y<4;y++){let v=y%2?1:-1,M=y<2?1:-1,w=c?.707:1,E=t+v*(s/2-.018)*w,T=i+M*(r/2-.018)*w;l<=3&&n.box(E,.72+o/2,T,l===1?.104:.061,o,l===1?.104:.061,l===1?6698024:f,3);for(let b of[0,1]){let S=b?h-.086:.91;n.box(E,S,T,.154,.207,.154,f,3),l>=3&&n.box(E,S,T,.168,.069,.168,u,9),l>=4&&(n.box(E,S,T,.22,.083,.22,f,3),g(E,S+(b?-.19:.19),T,l===5?.235:.147,p))}l===5&&g(E,h+.34,T,.235,12028415)}let x=zn(175+e.index);for(let y=0;y<s*r*13;y++){let v=x()-.5,M=x()-.5;if(c&&v*v+M*M>.24)continue;let w=.009+.034*x()**2;n.oval([t+(s-.18)*v,.855,i+M*(r-.18)],[w*1.24,w*.64,w],[16768929,4166031,16773322,8837580][y%4],4,2)}for(let y=0;y<s*5;y++){let v=(y+.5)/Math.ceil(s*5)-.5,M=t+v*(s-.36),w=i-r*.32*(c?Math.sqrt(1-4*v*v):1);if(n.oval([M,.85,w],[.153,.038+.032*(1+de(y*4)),.139],y%2?11465420:7321e3,6,2),l>=3)for(let E=0;E<3;E++){let T=.15+.25*(1+de(y*4+E))*(.5+Math.abs(v));n.grid(1,5,(b,S)=>[[M+(E-1)*.086*S+(b-.5)*.072*de(S*3.14),.85+S*T,w+.05*E],S>.6?u:1551504,2,.04*S])}}}var Ei=1054769,Mv=16774858;function Lh(n,e,t,i=0){n.grid((e.length-1)*3,30,(s,r)=>{let o=s*(e.length-1),a=Math.min(e.length-2,Math.floor(o)),l=e[a],c=e[a+1],h=o-a;return[[hn(l[0],c[0],h),hn(l[1],c[1],h)+hn(l[2],c[2],h)*de(r*je),hn(l[3],c[3],h)*Re(r*je)],i,t]})}function In(n,e,t,i,s,r,o=0,a=0){n.grid((i.length-1)*6,9,(l,c)=>{let h=xo(e,t,l),p=l*(i.length-1),f=Math.min(i.length-2,Math.floor(p)),u=xo(i[f],i[f+1],p-f),m=xo(h,u,c);return m[2]+=.012*de(c*kn)*Re(l*je*6),[m,c>.91?r:dh(s,r,.12+.18*Re(l*je*9)*c+.17*c),a,o*c]})}function Dh(n,e,t,i,s,r){for(let o of[-1,1]){for(let[a,l]of[1,.88,.63].entries())n.oval([e,t,o*(i+a*s*.13)],[s*l,s*l,s*.48],[Ei,r,331809][a],14,6);n.oval([e+s*.21,t+s*.28,o*(i+s*.75)],[s*.22,s*.22,s*.09],16777215,8,6)}}function np(n){let e=new Si,t=n===2,i=t?16742422:2644205;Lh(e,[[.81,-.063,.022,.026],[.731,.015,.146,.094],[.57,.057,.255,.161],[.36,.041,.351,.217],[.04,.012,.407,.233],[-.24,.013,.389,.205],[-.45,.007,.287,.137],[-.68,0,.116,.065],[-.79,0,.091,.032]],n),In(e,[-.68,.08,0],[-.68,-.08,0],t?[[-.98,.256,0],[-1.12,.214,0],[-1.166,.08,0],[-1.166,-.12,0],[-1.08,-.24,0],[-.96,-.245,0]]:[[-1.19,.317,0],[-1.056,.13,0],[-1.017,0,0],[-1.066,-.14,0],[-1.205,-.31,0]],t?i:16768035,Ei),In(e,[.46,.21,0],[-.65,.07,0],[[.34,.398,0],[.2,.505,0],[-.09,.53,0],[-.24,t?.4:.51,0],[-.4,.456,0],[-.53,.37,0],[-.66,.11,0]],i,Ei),In(e,[-.03,-.28,0],[-.65,-.075,0],[[-.16,-.39,0],[-.4,-.412,0],[-.548,-.36,0],[-.63,-.08,0]],i,Ei);for(let s of[-1,1])In(e,[.25,.007,s*.216],[.19,-.14,s*.203],[[.048,-.011,s*.395],[-.112,-.09,s*.456],[-.153,-.197,s*.45],[-.074,-.277,s*.408],[.07,-.247,s*.326]],t?16750867:16768582,Ei,1),In(e,[.29,-.245,s*.094],[.13,-.25,s*.105],[[.178,-.421,s*.173],[.043,-.473,s*.185],[-.012,-.318,s*.112]],i,Ei,.42),e.tube([.819,-.062,0],[.744,-.096,s*.079],.012,.008,Ei),e.tube([.744,-.096,s*.079],[.678,-.085,s*.129],.009,.005,Ei),e.oval([.783,-.088,0],[.033,.022,.063],t?16356422:2386900,12);return Dh(e,.538,.099,.166,.103,t?16758571:13692415),e.finish()}function Sv(){let n=new Si;Lh(n,[[.846,-.044,.042,.196],[.826,-.012,.088,.242],[.738,-.005,.142,.302],[.54,0,.183,.303],[.282,.01,.195,.256],[.04,.014,.18,.211],[-.255,.018,.147,.154],[-.57,.015,.091,.085],[-.841,.012,.046,.037],[-.936,0,.027,.019]],1),n.oval([.843,-.047,0],[.015,.023,.199],465201,28),n.oval([.84,-.073,0],[.016,.009,.182],13754847,20);for(let e of[-1,1])In(n,[.29,-.038,e*.18],[-.056,-.109,e*.101],[[.175,-.153,e*.402],[-.12,-.296,e*.642],[-.197,-.319,e*.66],[-.119,-.182,e*.421],[-.14,-.097,e*.122]],2642289,12313304,.22,8),In(n,[-.4,-.046,e*.088],[-.56,-.037,e*.065],[[-.61,-.127,e*.203],[-.646,-.103,e*.162],[-.579,-.054,e*.091]],2642289,9746115);return Dh(n,.736,.001,.299,.021,11917258),In(n,[.12,.149,0],[-.28,.104,0],[[-.045,.285,0],[-.206,.388,0],[-.254,.387,0],[-.193,.24,0],[-.309,.115,0]],2376802,8636116,0,8),In(n,[-.489,.078,0],[-.69,.048,0],[[-.661,.173,0],[-.658,.096,0],[-.721,.05,0]],2376802,7050141),In(n,[-.85,.041,0],[-.849,-.034,0],[[-1.164,.462,0],[-1.177,.38,0],[-1.048,.08,0],[-1.033,-.009,0],[-1.155,-.286,0],[-1.147,-.326,0]],2442084,10207959,0,8),n.finish()}function wv(){let n=new Si;for(let e of[-1,1])n.grid(26,30,(t,i)=>{let s=i*1.37,r=.51-.21*i-.51*i*i,o=-.606+.38*i+.013*i*i;return[[hn(r,o,t),.092*de(t*kn)*(1-i)+.032*i,s*e],0,4]}),n.oval([.49,.01,e*.235],[.109,.066,.085],2380153),In(n,[.39,0,e*.26],[.46,-.054,e*.113],[[.68,.04,e*.28],[.779,.021,e*.302],[.692,-.042,e*.161]],12379881,2177890);Dh(n,.525,.036,.305,.028,Mv),Lh(n,[[.534,-.01,.025,.17],[.423,-.004,.08,.268],[.09,.001,.135,.356],[-.32,.012,.105,.261],[-.59,0,.029,.057]],4),n.oval([.529,-.021,0],[.018,.025,.148],Ei);for(let e=0;e<16;e++)n.tube([-.57-.065*e,0,0],[-.635-.065*e,0,0],.02-e*.001,.019-e*.001,1586513);return In(n,[-.283,.073,0],[-.51,.04,0],[[-.47,.22,0],[-.447,.079,0],[-.53,.032,0]],2310756,9887207),n.finish()}function Tv(){let n=new Si;n.grid(64,18,(e,t)=>{let i=e*je,s=t*kn*.56,r=.664*de(s)*(1+.024*Re(i*16));return[[r*Re(i),.24+.63*Re(s)+.03*de(i*16)*t,r*de(i)],0,5]});for(let e=0;e<19;e++){let t=e*2.4,i=e<5?.16:.54,s=e<5?1.12:.97+.55*(de(e*3.8)*.5+.5);n.grid(5,25,(r,o)=>{let a=t+.25*de(o*8+e),l=(e<5?.064+.023*Re(o*43+e):.018)*(1.05-o*.88);return[[i*Re(a)+l*Re(r*je)+.072*de(o*11+e),.21-o*s,i*de(a)+l*de(r*je)],dh(e<5?16756187:10877695,9657321,o),0,o]})}return n.finish()}var Vc=[null,Sv(),np(2),np(3),wv(),Tv()];function ip(n=0,e=!1){return new ct({uniforms:{...Vn,kind:{value:n},visibility:{value:1},beat:{value:0},turn:{value:0},tankDepth:{value:0},tankCenter:{value:0}},side:Lt,transparent:e,depthWrite:!e,vertexShader:`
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
 }`,fragmentShader:Mr+`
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
 }`})}function sp(n,e){let t=n.focus===5,i=new qe(t?new ys(.5,.5,1,56):new An,new ct({uniforms:{...Vn,day:Gn,kind:{value:n.focus},tier:{value:n.asset?.level??3},lamp:{value:n.asset?.light??0}},side:e?Bn:Yt,transparent:e,depthWrite:!e,vertexShader:"varying vec3 P,L,N;void main(){L=position;N=normalize(mat3(modelMatrix)*normal);P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:Mr+`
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
 }`,defines:e?{}:{BACK_WALL:1}}));return i.position.set(n.x,.72+n.h/2,n.z),i.scale.set(n.w,n.h,n.d),i.renderOrder=4,i.userData.focus=n.focus,i}function Ev(n,e){let{x:t,z:i,w:s,d:r,h:o,focus:a}=e;function l(c,h,p,f,u=0){a===5?n.drum(t,c,i,s/2+p,h,f,u,56):n.box(t,c,i,s+2*p,h,r+2*p,f,u)}l(.34,.68,.13,ut),l(.08,.16,.25,1056825),l(.18,.046,.21,Hn,1),l(.43,.32,.16,2646137),l(.64,.13,.21,st,3),l(.72,.07,.14,Ot,1),l(.79,.11,-.01,a===5?4466563:2123144,2);for(let c=0;c<2;c++){let h=o+.69+c*.14,p=c?st:ut;if(a===5)n.tube([t,h-.06,i],[t,h+.06,i],s/2+.04,s/2+.04,p,p,56,3);else for(let f of[-1,1])if(n.box(t,h,i+f*r/2,s+.18,.13,.12,p,3),n.box(t+f*s/2,h,i,.14,.13,r,p,3),!c)for(let u of[-1,1])n.box(t+f*s/2,.72+o/2,i+u*r/2,.085,o,.085,st,3)}if(a!==5)for(let c=-Math.floor(s/2);c<=s/2;c++)for(let h of[-1,1])n.box(t+c,.42,i+h*(r/2+.171),.73,.19,.035,ut),n.box(t+c,.42,i+h*(r/2+.196),.29,.048,.03,Hn,1)}function Av(n,e){let t=zn(301+e.focus);for(let i=0;i<e.w*6;i++){let s=t()-.5,r=e.x+s*(e.w-.98),o=e.z+(t()-(e.index<0?.5:.91))*(e.d-1.37)*(e.focus===5?.67:1),a=(e.index<0?1:.54)*(.31+t()*.51)*(1+Math.abs(s)*1.45);n.oval([r,.847,o],[.6,.03,.49],1258339,8,2),n.oval([r,.89,o],[.46,a*.58,.36],i%2?2184316:3307403,7,2);for(let l=0;l<5;l++){let c=t()*je,h=a*(.67+.54*t()),p=i%3===0,f=[r,.97,o],u=[r+.43*Re(c),.97+h,o+.38*de(c)];if(p){let m=i%2?16738408:16751416;n.tube(f,u,.065,.043,m,16758650,5,2);for(let _ of[-1,1]){let g=[r+.21*Re(c),.97+h*.45,o+.17*de(c)];n.tube(g,[g[0]+_*.16,g[1]+.24,g[2]],.045,.026,m,16751763,5,2)}n.oval(u,[.06,.077,.06],16765322,5,2)}else n.grid(1,6,(m,_)=>[[r+.4*Re(c)*_+.13*de(_*6+c)+(m-.5)*.18*de(Math.PI*_),.88+h*_,o+.37*de(c)*_],_>.7?8645548:1160600,2,_*.075])}}}function Hc(n,e,t,i){let s=[],r=[],o=new Map,a=Jd(r),l=new Map,c=new Map;function h(m,_){let g=t??e.floor.tanks.find(M=>M.index===m),d=c.get(m),x=JSON.stringify(_);if(x===d?.key)return;if(d?.mesh?.geometry.dispose(),d?.mesh?.removeFromParent(),!_.length){c.set(m,{key:x});return}let y=new un;pd(y,g,_);let v=wi(y);l.get(m).add(v),c.set(m,{key:x,mesh:v})}function p(m,_,g,d){let x=t??e.floor.tanks.find(v=>v.index===m),y=l.get(m);y.rotation.y=d*Math.PI/2,y.position.set(_,0,g).sub(new V(x.x,0,x.z).applyQuaternion(y.quaternion))}let f=t?[t]:[{asset:void 0,x:0,z:-5,w:15,d:4.8,h:5.35,focus:1,index:-1},...e.floor.tanks];for(let m of f){let w=function(E,T,b,S,A,L,U){let I=ip(E,E===5),O=new qe(Vc[E],I);I.uniforms.sun={value:.91},I.uniforms.tankDepth.value=m.d/2,I.uniforms.tankCenter.value=m.z,O.scale.setScalar(T),T<.62&&O.layers.set(1),_.add(O),o.get(m.index)?.push(O),r.push(B=>{let P=S+B*U;O.position.set(m.x+de(P)*A,b+(m.index<0?.19:.071)*de(P*2+B*.37+S),m.z+Re(P)*L),O.rotation.y=E===5?P:Math.atan2(de(P)*L,Re(P)*A),O.rotation.z=E===5?.13*de(P):.064*Re(P*2),I.uniforms.beat.value=B*(E===1?2:E===5?2.8:5.3)+S,I.uniforms.turn.value=E===5?0:-.31*Math.pow(de(P),8)})};var u=w;let _=new Et,g=new un;l.set(m.index,_),n.add(_),m.asset?tp(g,{...m,asset:m.asset}):Ev(g,m),m.asset?(p(m.index,m.x,m.z,m.asset.turn??0),h(m.index,e.save.exhibits[m.index].decor)):Av(g,m),_.add(wi(g));let d=[],x=zn(39);for(let E=0;E<12*m.w;E++)d.push((E%2?1:-1)*(.29+.11*x())*m.w,x(),(x()-.5)*m.d*.44);let y=new qt().setAttribute("position",new bt(d,3)),v=new vi(y,new ct({transparent:!0,depthWrite:!1,uniforms:{...Vn,h:{value:m.h}},vertexShader:`uniform float clock,h;varying float alpha;
 void main(){vec3 p=position;float v=fract(p.y+clock*(.081+.061*fract(p.x*51.)));
 p.y=.91+v*(h-.26);p.x+=.117*sin(v*11.+clock+p.z);alpha=.64*sin(3.14*v);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=clamp((14.+24.*fract(position.y*21.))*projectionMatrix[1][1],1.,11.);} `,fragmentShader:"varying float alpha;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.81,1.,1.,alpha*smoothstep(.12,.38,d)*(1.-smoothstep(.39,.5,d)));}"}));v.position.set(m.x,0,m.z),v.frustumCulled=!1,v.layers.set(1),_.add(v);let M=sp(m,!0);if(M.userData.index=m.index,s.push(M),_.add(M,sp(m,!1)),m.focus===1){w(1,2.64,3.63,-.1,4.03,.57,.184);for(let E=0;E<10;E++)w(E%4?3:2,.25+E%3*.062,1.95+E%4*.28,E*.31+.31,6,.94,.28)}else{o.set(m.index,[]);let E=i??e.save.exhibits[m.index].residents;E.forEach((T,b)=>{let S=kc(T),A=S===5;if(!S){o.get(m.index).push(a(_,m,T,b,E.length));return}let L=e.sample&&m.w>3&&E.length<=8?A?.54:b?.41:.63:A?.39:.305;w(S,L,.89+m.h*(.25+.51*(b+.5)/E.length),b*2.41,(m.w/2-L*1.32)*(A?.59:.93),m.d*(A?.255:.12+.04*(b%4)),A?.18+b%3*.03:(1.24+.13*(b%5))/Math.max(2.5,m.w))})}}return{panes:s,plant:h,arrange:p,groups:l,solo(m,_){o.get(m)?.forEach((g,d)=>g.visible=_===-1||_===d)},update(m){r.forEach(_=>_(m))}}}function rp(n,e){let t=new Et,i=zn(880),s={value:0};n.add(t),t.rotation.y=(e.asset.turn??0)*Math.PI/2,t.position.set(e.x,0,e.z).sub(new V(e.x,0,e.z).applyQuaternion(t.quaternion));let r=e.focus===5?new ys(.51,.51,1,52,1,!0):new An(1.012,1,1.018),o=new ct({transparent:!0,depthWrite:!1,blending:ei,side:Lt,uniforms:{clock:s},vertexShader:"varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 q;uniform float clock;void main(){
 float h=q.y+.5+.035*sin(q.x*18.+q.z*7.+clock*12.);
 float wave=abs(h-smoothstep(.05,1.08,clock));
 float k=floor(12.*(q.x+.5))/12.;
 float lamps=step(.41,abs(q.y))*smoothstep(k,k+.08,clock-.36)*step(.12,fract(q.x*12.));
 gl_FragColor=vec4(mix(vec3(.21,.99,1.),vec3(1.,.76,.32),lamps),(.54*exp(-wave*18.)+.23*exp(-wave*5.)+.61*lamps)*(1.-smoothstep(1.28,2.1,clock)));
 }`}),a=new qe(r,o);a.position.set(e.x,.5*(e.h+.95),e.z),a.scale.set(e.w,e.h+.8,e.d),a.renderOrder=9,t.add(a);let l=new qt,c=[],h=[];for(let m=0;m<128;m++){let _=i()*je;c.push(Re(_)*.57,i(),de(_)*.65),h.push(...m%3?[1,.79,.31]:[.48,1,1])}l.setAttribute("position",new bt(c,3)),l.setAttribute("tint",new bt(h,3));let p=new ct({uniforms:{clock:s},transparent:!0,depthWrite:!1,vertexShader:`uniform float clock;attribute vec3 tint;varying vec4 c;void main(){
 float t=clamp((clock-.44-position.y*.61)*.82,0.,1.);
 vec3 p=position;p.xz*=1.+.55*t;p.y=.22+position.y*.62+t*.95-t*t*.54;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=2.+10.*sin(t*3.14159)*(.7+.3*cos(position.y*120.+clock*15.));c=vec4(tint,sin(3.14159*t));
 }`,fragmentShader:"varying vec4 c;void main(){vec2 p=abs(gl_PointCoord-.5);if(min(p.x,p.y)>.115&&p.x+p.y>.4)discard;gl_FragColor=c;}"}),f=new vi(l,p);f.position.set(e.x,0,e.z),f.scale.set(e.w,e.h+.72,e.d),f.renderOrder=11,f.frustumCulled=!1,t.add(f);function u(){t.parent&&(t.removeFromParent(),r.dispose(),o.dispose(),l.dispose(),p.dispose())}return{end:u,update(m){s.value+=m,s.value>2.34&&u()}}}function Gc(n){n.removeFromParent(),n.traverse(e=>{(e instanceof qe||e instanceof vi)&&(Vc.includes(e.geometry)||e.geometry.dispose(),e.material!==Rs&&(e.material.map?.dispose(),e.material.dispose()))})}function op(n,e,t,i,s,r){let o=document.querySelector("main"),a=Hc(n,i),l,c,h,p,f,u,m=new Et;n.add(m);function _(){h?.end(),h=void 0,f=void 0,p=void 0,u=void 0,o.classList.remove("building");for(let T of l?.groups.values()??[])Gc(T);l=void 0;for(let T of[...m.children])Gc(T)}function g(T){p=T;let b=t.clientWidth/t.clientHeight,S=Math.max(13.1,22/b),A=Math.max((T.h+1.35)*1.21+T.d*.16,(T.w+.54)/(.53*b));s.aimAt((T.h+1)/2),Object.assign(s.goal,{x:T.x+A*b*.19*Math.cos(li(T.asset)),z:T.z-A*b*.19*Math.sin(li(T.asset)),yaw:li(T.asset)+.085,pitch:.228,zoom:Math.min(4.4,S/A)})}function d(T,b,S){_(),o.classList.toggle("detail",T!==null),e.visible=T===null;for(let[L,U]of a.groups)U.visible=T===null||!b&&L===T;if(T===null){s.aimAt(1.93),c&&Object.assign(s.goal,c),c=void 0;return}c??={...s.goal};let A=Ii(i.save.tanks[T],b??i.save.fleet.active[T],T);b&&(l=Hc(n,i,A,S)),g(A)}function x(T,b){for(let S of a.groups.values())Gc(S);i.rebuild(),r(),a=Hc(n,i),d(T),b&&T!==null&&(h=rp(n,i.floor.tanks.find(S=>S.index===T)))}function y(T,b,S,A,L,U,I,O=.04){let B=new qe(new An(S,L,A),new tn({color:U,transparent:!0,opacity:I,depthWrite:!1}));B.position.set(T,O+L/2,b),B.renderOrder=12,m.add(B)}function v(T,b){u=T;for(let O of[...m.children])Gc(O);let S=b?3604396:16724047,{cols:A,rows:L}=Ut(T.asset),U=Math.floor(T.x/.73+14.01),I=Math.round((T.z+1.92)/.74+(L-1)/2);for(let O=0;O<A;O++)for(let B=0;B<L;B++)y(Vt(U+O-Math.floor((A-1)/2)),Tt(I-B),.685,.695,.06,S,.72);for(let O of Gs({...i.save.tanks[T.index],col:U,row:I},T.asset))y(Vt(O.col),Tt(O.row),.45,.45,.07,16768096,.94);y(T.x,T.z,A*.73-.25,L*.74-.25,T.h+.7,S,.28),y(T.x,T.z,A*.73-.25,L*.74-.25,.08,S,.67,T.h+.7)}function M(T,b){_(),f=b,e.visible=!0,o.classList.add("building");for(let[S,A]of a.groups)A.visible=T!==S;w()}function w(){let T=t.clientWidth/t.clientHeight,b=Math.max(25/(.59*T),i.floor.last*.74+5);s.aimAt(.06),Object.assign(s.goal,{yaw:0,pitch:1.402,x:b*T*.192,z:Tt(i.floor.last/2),zoom:Math.max(13.1,22/T)/b})}function E(T){if(!f||!u||(T.stopImmediatePropagation(),T.type==="pointerdown"&&t.setPointerCapture(T.pointerId),!t.hasPointerCapture(T.pointerId)))return;let b=t.getBoundingClientRect(),S=innerWidth<innerHeight?new Be((T.clientY-b.top)/b.height,(b.right-T.clientX)/b.width):new Be((T.clientX-b.left)/b.width,(T.clientY-b.top)/b.height),A=new _i;A.setFromCamera(new Be(2*S.x-1,1-2*S.y),s.camera);let L=A.ray.intersectPlane(new ln(new V(0,1,0),0),new V);L&&f(Math.round(L.x/.73+14-(Ut(u.asset).cols%2?0:.5)),Math.round((L.z+1.92)/.74+(Ut(u.asset).rows-1)/2))}for(let T of["pointerdown","pointermove","pointerup"])t.addEventListener(T,E,!0);return t.addEventListener("wheel",T=>{f&&(T.stopImmediatePropagation(),T.preventDefault())},{capture:!0,passive:!1}),{get overview(){return c??s.view},resize(){f?w():p&&g(p)},get layout(){return a},get panes(){return a.panes},focus:d,place:M,draw:v,rebuild:x,solo(T,b){a.solo(T,b)},update(T,b){a.update(T),l?.update(T),h?.update(b)}}}function ap(n,e,t,i,s,r){let o=new Uint8Array(5336),a=[0,14127449,16775391,4832410,15189640,4353478],l=new Xi(o,29,46),c=116,h=184,p=new Uint8Array(c*h*4),f=new Xi(p,c,h);f.magFilter=f.minFilter=Xt;let u;function m(M,w){let E=M?.items.filter(b=>b.kind>=6)??[],T=JSON.stringify([E,w]);if(u!==T){u=T,p.fill(0);for(let{kind:b,col:S,row:A}of E){let L=[[255,155,47],[197,100,248],[63,209,255]][b-6],U=S*4+2,I=A*4+2;for(let O=Math.max(0,I-13);O<Math.min(h,I+13);O++)for(let B=Math.max(0,U-13);B<Math.min(c,U+13);B++){let P=(O*c+B)*4,F=Math.exp(-((O+.5-I)**2+(B+.5-U)**2)/34)*.83;for(let W=0;W<3;W++)p[P+W]=Math.min(255,p[P+W]+L[W]*F)}}for(let b of w){let{cols:S,rows:A}=Ut(b.asset),L=(b.x/.73+14.5)*4,U=((b.z+1.92)/.74+.5)*4,I=S*2,O=A*2,B=b.focus===5?[[124,66,234],[44,128,248],[243,159,57]][b.asset.light]:b.asset.level===5?[123,132,254]:[24,211,222];for(let P=Math.max(0,Math.floor(U-O-14));P<Math.min(h,U+O+14);P++)for(let F=Math.max(0,Math.floor(L-I-14));F<Math.min(c,L+I+14);F++){let W=Math.abs(F+.5-L),te=Math.abs(P+.5-U),ue=b.focus===5?Math.hypot(W,te)-I:Math.hypot(Math.max(0,W-I),Math.max(0,te-O)),ce=(P*c+F)*4,Ve=.61*Math.exp(-Math.max(0,ue)*.23);for(let We=0;We<3;We++)p[ce+We]=Math.min(255,p[ce+We]+B[We]*Ve)}}f.needsUpdate=!0}}let _={value:0};function g(M,w=!1,E=r){m(M,E),o.fill(0),_.value=+w;for(let T=0;T<1334;T++){let b=a[M?.tiles[T]??M?.base??0];b&&o.set([b>>16,b>>8&255,b&255,255],4*T)}l.needsUpdate=!0}g(s);let d=new En(1,1),x=new Be,y=new qe(new It(23,16+i),new ct({uniforms:{...Vn,finishes:{value:l},guide:_,lamps:{value:f},extra:{value:i},day:Gn,size:{value:x},mirror:{value:d.texture}},vertexShader:"varying vec2 p;void main(){p=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Mr+`
 uniform sampler2D mirror,finishes,lamps;uniform float day,extra,guide;uniform vec2 size;varying vec2 p;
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
 if(grid.x>=0.&&grid.x<29.&&grid.y>=0.&&p.y<5.85+extra-.95){
 vec4 paint=texture2D(finishes,grid/vec2(29.,46.));
 vec2 f=fract(grid);float grain=hash(floor(grid*18.));
 vec3 finish=paint.rgb;
 if(paint.a>.5){
 if(finish.r>.8&&finish.b<.5){float k=floor(f.y*4.);finish*=.85+.18*hash(vec2(k,floor(grid.x)))+.085*sin(f.y*74.+noise.g*2.);if(fract(f.y*4.)<.048)finish*=.65;}
 else if(finish.b>.7&&finish.g>.8)finish*=.89+.1*sin(9.*length(f-vec2(.5,.12))+.35*grain);
 else if(finish.g>.68&&finish.r<.4)finish*=.73+.32*noise.g+.13*grain;
 else if(finish.b>.68){float v=abs(f.x-.5)+abs(f.y-.5);if(abs(v-.35)<.05||v<.12)finish=vec3(.97,.86,.57);else if(v>.65)finish*=.65;}
 else {finish*=.9+.15*grain;if(grain>.96)finish=vec3(1.,1.,.86);}
 stone=mix(stone,finish,.94);}
 float line=min(min(f.x,f.y),min(1.-f.x,1.-f.y));
 if(guide>.5)stone=mix(stone,vec3(.57,1.,.99),.66*(1.-smoothstep(.006,.03,line)));
 if(paint.a>.5){vec2 f=fract(grid);grout=min(min(f.x,f.y),min(1.-f.x,1.-f.y));}
 }
 stone*=.83+.17*smoothstep(.001,.019,grout);
 vec2 sunGrid=fract(mat2(1.,.23,-.46,1.)*p/vec2(4.,6.));
 float sunPatch=smoothstep(.06,.16,min(sunGrid.x,sunGrid.y))*smoothstep(-2.,5.,p.y-p.x*.48);
 vec3 col=stone*mix(vec3(.18,.26,.41),vec3(.72,.81,.92)+vec3(.46,.34,.14)*sunPatch,day);
 float blue=exp(-max(0.,abs(p.y+2.5)+max(abs(p.x)-7.,0.))*.6);
 col+=vec3(.0,.76,.89)*blue*(.34+.52*ripple(p))*(1.-day*.54);
 col+=vec3(1.,.53,.17)*.72*exp(-length(vec2(abs(p.x)-4.7,p.y-5.7)));
 if(grid.y>0.&&grid.y<46.&&grid.x>0.&&grid.x<29.)col+=texture2D(lamps,grid/vec2(29.,46.)).rgb*(.68+.26*ripple(p)-.47*day);
 vec2 t=vec2(.0018,.004);
 uv+=(noise.gb-.5)*.004;
 vec3 ref=(texture2D(mirror,uv).rgb*2.+texture2D(mirror,uv+t).rgb+texture2D(mirror,uv-t).rgb+texture2D(mirror,uv+vec2(t.x,-t.y)).rgb+texture2D(mirror,uv+vec2(-t.x,t.y)).rgb)/6.;
 gl_FragColor=vec4(mix(col,ref,.27+.14*(1.-day)),1.);
 }`}));return y.position.z=i/2,y.rotation.x=-Math.PI/2,y.layers.set(1),n.add(y),Object.assign(M=>{t.getDrawingBufferSize(x),d.setSize(Math.round(x.x*.55),Math.round(x.y*.55)),M.layers.disable(1),e.scale.y=-1,t.setRenderTarget(d),t.render(n,M),M.layers.enable(1),e.scale.y=1,t.setRenderTarget(null),t.render(n,M)},{paint:g})}var Cv={yaw:.22,pitch:.5,zoom:1,x:0,z:0};function cp(n,e,t){let i={...Cv,z:t/2,zoom:Math.max(.39,13.1/(13.85+t*.57))},s=new fr(-1,1,1,-1,.1,130),r={...i},o={...i},a=ql.clamp;function l(){Object.assign(r,i,{yaw:i.yaw+Math.round((o.yaw-i.yaw)/(2*Math.PI))*2*Math.PI})}function c(x){r.zoom=a(r.zoom*x,Math.min(.6,i.zoom),4.5)}let h=13,p=1.93,f=1.93;function u(x){for(let b of Object.keys(r))o[b]+=(r[b]-o[b])*(1-Math.exp(-x*14));p+=(f-p)*(1-Math.exp(-x*12));let y=n.width/n.height;h=Math.max(13.1,22/y)/o.zoom,s.top=h/2,s.bottom=-h/2,s.right=h/2*y,s.left=-s.right,s.updateProjectionMatrix();let{x:v,z:M,pitch:w,yaw:E}=o,T=50*Math.cos(w);s.position.set(v+T*Math.sin(E),p+50*Math.sin(w),M+T*Math.cos(E)),s.lookAt(v,p,M),s.updateMatrixWorld()}let m=new Map;function _(x){return innerWidth<innerHeight?new Be(x.clientY,innerWidth-x.clientX):new Be(x.clientX,x.clientY)}let g=new Be,d=!1;return n.oncontextmenu=x=>x.preventDefault(),n.onpointerdown=x=>{n.setPointerCapture(x.pointerId),g=_(x),m.set(x.pointerId,g),d=m.size===1&&x.button===0},n.onpointermove=x=>{let y=m.get(x.pointerId);if(!y)return;let v=_(x),M=v.x-y.x,w=v.y-y.y,E=n.clientHeight;if(v.distanceTo(g)>5&&(d=!1),m.size===1&&x.buttons!==2&&!x.shiftKey)r.yaw-=M*3.4/E,r.pitch=a(r.pitch+w*2/E,.2,1.34);else{let T=[...m].find(([U])=>U!==x.pointerId)?.[1];T&&c(Math.max(5,v.distanceTo(T))/Math.max(5,y.distanceTo(T)));let b=h/E/(T?2:1),S=Math.cos(o.yaw),A=Math.sin(o.yaw),L=w/Math.sin(o.pitch);r.x=a(r.x-b*(M*S+L*A),-10,10),r.z=a(r.z-b*(L*S-M*A),-7,7+t)}m.set(x.pointerId,v)},n.onpointerup=x=>{if(m.delete(x.pointerId),d){let y=_(x);e(new Be(2*y.x/n.clientWidth-1,1-2*y.y/n.clientHeight))}d=!1},n.onpointercancel=x=>{m.delete(x.pointerId),d=!1},n.onwheel=x=>{x.preventDefault(),c(Math.exp(-x.deltaY*.0014))},{view:o,goal:r,reset:l,zoom:c,update:u,camera:s,aimAt(x){f=x}}}var Zn=document.querySelector("main"),Fs=document.querySelector("canvas"),Bh=new URLSearchParams(location.search).has("capture");if(!Fs.getContext("webgl2",{alpha:!1,preserveDrawingBuffer:Bh}))throw Zn.textContent="\u89C2\u8D4F\u5927\u5385\u9700\u8981 WebGL 2\uFF0C\u8BF7\u5F00\u542F\u786C\u4EF6\u52A0\u901F",Error("WebGL2 unavailable");var Tr=new bc({canvas:Fs,preserveDrawingBuffer:Bh});Tr.info.autoReset=!1;var Xc=new io,wo=new Et,Rv=new un;Xc.add(wo);var Ai=new Pc,So=Ai.record,ot=new Cc(So.save,So.shift,So.sample),Rr=new Et;wo.add(Rr);var kh=new Et;Rr.add(kh);var Pv=jd(kh,ot),zh=ap(Xc,wo,Tr,ot.floor.extra,ot.save.rooms?.[ot.save.wing],ot.floor.tanks),lp=yd(Rr);lp(ot.floor.items);var Iv=Qd(Rr,Rv,ot.floor,ot.sample),Er=n=>document.getElementById(n),Ci=!1,ns=!1,Ar=So.shift.time,Gt=cp(Fs,n=>{if(Cr.active)return;if(Ln.open){Ln.close();return}let e=new _i;e.setFromCamera(n,Gt.camera);let t=e.intersectObjects(is.panes,!1)[0];if(!t){Zn.classList.toggle("hide");return}Ln.tank(t.object.userData.index)},ot.floor.extra),is=op(wo,Rr,Fs,ot,Gt,()=>zh.paint(ot.save.rooms?.[ot.save.wing],!1,ot.floor.tanks)),Ln=$d(Ai,ot,is,n=>Cr.open(n),n=>{if(!Ai.write())return;let e=[Ar,+Ci,+ns,...Object.values(is.overview),Ln.selected??-1].join(",");location.href="bay.html?focus="+n+"&night="+Number(Ci)+"#"+e}),Cr=_d(Ai,is,md(wo,Rr,Fs,ot,is,Gt,zh.paint,lp),Gt,Ln.close),ts=location.hash.slice(1).split(",").map(Number);if((ts.length===8||ts.length===9)&&ts.every(Number.isFinite)){let[n,e,t,i,s,r,o,a]=ts;Ar=n,Ci=!!e,ns=!!t,Object.assign(Gt.goal,{yaw:i,pitch:s,zoom:r,x:o,z:a}),Object.assign(Gt.view,Gt.goal),Gn.value=Ci?0:1,ts[8]>=0&&ot.sample&&ts[8]<2&&Number.isInteger(ts[8])&&Ln.tank(ts[8]),history.replaceState(null,"",location.pathname+location.search)}function Vh(){Zn.classList.toggle("night",Ci),Zn.classList.toggle("pause",ns)}Vh();Er("sun").onclick=()=>{Ci=!Ci,Vh()};Er("pause").onclick=()=>{ns=!ns,Vh()};Er("full").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled?Zn.requestFullscreen().catch(()=>Zn.classList.toggle("hide")):Zn.classList.toggle("hide")};var Lv={\u5168\u666F:()=>{Ln.close(),Gt.reset()},"\u21B6":()=>Gt.goal.yaw-=Math.PI/4,"\uFF0D":()=>Gt.zoom(.8),"\uFF0B":()=>Gt.zoom(1.25),"\u21B7":()=>Gt.goal.yaw+=Math.PI/4};for(let[n,e]of Object.entries(Lv)){let t=document.createElement("button");t.innerText=n;let i={"\u21B6":"M8 2v4h6v2h3v3h2v5h-3v-4h-2V9H8v4L1 7z","\uFF0D":"M3 9h14v3H3z","\uFF0B":"M3 9h6V3h3v6h6v3h-6v6H9v-6H3z","\u21B7":"M12 2v4H6v2H3v3H1v5h3v-4h2V9h6v4l7-6z"};i[n]&&(t.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" style="display:block"><path d="'+i[n]+'"/></svg>'),t.onclick=e,t.title={"\u21B6":"\u5411\u5DE6\u65CB\u8F6C","\u21B7":"\u5411\u53F3\u65CB\u8F6C","\uFF0D":"\u7F29\u5C0F","\uFF0B":"\u653E\u5927"}[n]||"\u6062\u590D\u5168\u666F",t.setAttribute("aria-label",t.title),document.querySelector("nav").append(t)}window.onkeydown=n=>{n.key===" "&&(n.preventDefault(),Er("pause").click()),n.key==="Escape"&&(Ln.close(),Gt.reset(),Zn.classList.remove("hide")),n.key==="n"&&Er("sun").click()};var hp=680;function Hh(){let n=Math.max(innerWidth,innerHeight),e=Math.min(innerWidth,innerHeight);Zn.style.width=n+"px",Zn.style.height=e+"px",Zn.style.transform="translate(-50%,-50%) rotate("+(innerWidth<innerHeight?90:0)+"deg)";let t=Math.min(hp,Math.round(e*devicePixelRatio*.93));Tr.setSize(Math.round(t*n/e),t,!1)}window.onresize=()=>{Hh(),is.resize(),Cr.resize()};Hh();var Dv=new Ye(266794),Uv=new Ye(1595e3);Xc.background=new Ye;var Uh=0;function up(){let n=new Date;return[n.getFullYear(),n.getMonth()+1,n.getDate()].join("-")}ot.advance(0,up());function Gh(){Ai.record===So&&!Ai.error&&Ai.write()}window.addEventListener("pagehide",Gh);window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});document.addEventListener("visibilitychange",()=>{Oh=performance.now(),document.hidden&&Gh()});var Nh=Ar;function Wh(n){if(ns||(Nh+=n),!ns&&!Cr.active&&!Ln.frozen&&!Ai.error){let e=ot.state.lastSale;ot.advance(n,up()),Ar=ot.state.time,Uh+=n,(Uh>6||e!==ot.state.lastSale)&&(Gh(),Uh=0)}Ln.update(),Vn.clock.value=Nh,Gn.value+=((Ci?0:1)-Gn.value)*(1-Math.exp(-n*1.7)),Xc.background.lerpColors(Dv,Uv,Gn.value),Gt.update(n),Iv.visible=Math.cos(Gt.view.yaw)>0,is.update(Nh,n),kh.visible=!Cr.active,Pv.update(Ar),Tr.info.reset(),zh(Gt.camera)}Object.assign(window,{advanceTime:n=>Wh(n/1e3),render_game_to_text:()=>JSON.stringify({scene:Er("name").textContent,time:Ar,night:Ci,paused:ns,day:Gn.value,visitors:ot.count,people:ot.state.people.map(n=>[n.id,n.phase,n.x,n.z]),selected:Ln.selected,fleet:ot.save.fleet,workshop:Ln.preview(),building:Cr.state(),room:ot.save.rooms?.[ot.save.wing],positions:ot.save.tanks,sample:ot.sample,coins:ot.save.coins,daily:ot.state.daily,storage:Ai.error,view:Gt.view,axes:"x right y up z toward entrance",calls:Tr.info.render.calls,triangles:Tr.info.render.triangles,tanks:is.panes.map(n=>n.getWorldPosition(new V).project(Gt.camera).toArray())})});var Oh=performance.now(),Fh=0,Wc=0;function fp(n){if(!document.hidden){let e=n-Oh;e>0&&e<750&&(Wc+=e,Fh++,Wc>=3e3&&(Fh*1e3/Wc<34&&Fs.height>400&&(hp=Math.max(400,Math.round(Fs.height*.8)),Hh()),Fh=0,Wc=0)),Wh(Math.max(0,Math.min(.1,e*.001)))}Oh=n,requestAnimationFrame(fp)}Wh(0);Bh||requestAnimationFrame(fp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
