export const skin = `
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
`;
const palette = [
  "#51bc8d",
  "#fc9ec4",
  "#7ecc58",
  "#efaa61",
  "#55ddec",
  "#fae6b3",
  "#ffca59",
  "#e5aaff",
  "#78f4ff",
];
export function icon(n: number) {
  const c = palette[n] ?? "#76e9c8";
  let body = "";
  const box = (x: number, y: number, w: number, h: number, f: string) =>
    (body +=
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      h +
      '" fill="' +
      f +
      '"/>');
  const light = "#fff2be",
    ink = "#0c2f4a",
    metal = "#ffb958";
  if (n >= 20) {
    const f = [
      "#89bcca",
      "#d99559",
      "#fff5dc",
      "#51c6a8",
      "#eabe79",
      "#597cdc",
    ][n - 20];
    box(2, 2, 20, 16, f);
    box(2, 18, 20, 2, ink);
    for (let i = 0; i < 4; i++) {
      box(2, 2 + i * 4, 20, 1, "#ffffff5a");
      box(5 + (i % 2) * 9, 3 + i * 4, 1, 3, "#10365971");
    }
  } else if (n >= 10) {
    const f = [
      "#ff7179",
      "#52eb94",
      "#708ba8",
      "#c58aff",
      "#45eee0",
      "#ebba8d",
    ][n - 10];
    box(3, 17, 18, 3, ink);
    if (n === 12 || n === 15) {
      box(4, 11, 16, 6, f);
      box(8, 7, 9, 4, f);
      box(8, 7, 8, 2, light);
      box(15, 13, 7, 5, "#b6d5dc");
    } else
      for (let i = 0; i < 5; i++) {
        const j = i * 4 + 3,
          h = 6 + Math.abs(i - 2) * 2;
        box(j, h, 3, 18 - h, f);
        box(j, h, 3, 2, light);
        box(j - 2, h + 4, 2, 2, f);
      }
  } else if (n < 3) {
    box(6, 13, 12, 7, light);
    box(4, 12, 16, 3, metal);
    for (let i = 0; i < 5; i++) {
      let h = 2 + Math.abs(i - 2) * (n === 2 ? 3 : 2);
      box(3 + i * 4, h, 3, 12 - h, "#259a78");
      box(1 + i * 4, h, 6, 4, c);
      box(2 + i * 4, h, 3, 1, light);
    }
  } else if (n < 6) {
    for (const i of [4, 9, 14]) box(2, i, 20, 4, c);
    for (const i of [4, 18]) {
      box(i, 3, 2, 18, metal);
      box(i - 2, 12, 6, 2, light);
    }
  } else {
    box(11, 9, 3, 10, metal);
    box(7, 18, 11, 2, light);
    box(6, 4, 13, 8, c);
    box(8, 2, 9, 12, c);
    box(9, 5, 4, 5, light);
    if (n === 7) for (const i of [6, 10, 16]) box(i, 11, 2, 5, c);
  }
  return (
    '<svg viewBox="0 0 24 22" shape-rendering="crispEdges">' + body + "</svg>"
  );
}
