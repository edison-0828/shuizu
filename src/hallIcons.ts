// Tiny enamel illustrations on the fascia and control panels.
const palette: Record<string, string> = {
  o: "#0a1e43",
  b: "#2a69b8",
  a: "#30cbe1",
  w: "#fff8d9",
  y: "#ffda59",
  g: "#bf6b28",
  r: "#f75c47",
  t: "#128c92",
  p: "#fc98ac",
};
const glyphs = {
  whale: [
    "    a  a     ",
    "     aa      ",
    "  oooooo  o o",
    " obaaaabo oba",
    "oaaawaaaboab ",
    "oaaaaaaoaaab ",
    "oaaaaaooaabb ",
    "obwaaaaabbbo ",
    " owwbbbbwwo  ",
    "  owwwwwoo   ",
    "   ooooo     ",
  ],
  ticket: [
    "          oo ",
    "        ooyo ",
    "      ooywryo",
    "    ooyywyryo",
    "  ooyrywyyyyo",
    " oyyryywyyo  ",
    "oyyyyryyo    ",
    "oywyyroo     ",
    " oyyoo       ",
    "  oo         ",
  ],
  coin: [
    "   ooooo   ",
    "  oyywyyo  ",
    " oywwwgyyo ",
    "oyygggggyyo",
    "oygyywygygo",
    "owgywwygygo",
    "oygyyyyyygo",
    "oyygggggygo",
    " ogyyyyygo ",
    "  ogggggo  ",
    "   ooooo   ",
  ],
  build: [
    " ooooooooooo ",
    "oyyyyyyyyyyyo",
    " ooooooooooo ",
    " oawaaaaabbo ",
    " oawaaabbabo ",
    " oaaaabbbabo ",
    " oaaatabbabo ",
    " oatataatabo ",
    " otatytytato ",
    " ogyyyyyyygo ",
    "ooooooooooooo",
    "obbbbbbbbbbbo",
    " ooooooooooo ",
  ],
  net: [
    "    oooo     ",
    "  ooaaaaoo   ",
    " oawawawabo  ",
    "oawawawawabo ",
    "oaawawawabbo ",
    "oawawawawabo ",
    " oawawawabo  ",
    "  oobbbboo   ",
    "    ooooogo  ",
    "         oyo ",
    "          oyo",
    "           oo",
  ],
  boat: [
    "      oo     ",
    "     oro     ",
    "     owyo    ",
    "    owworo   ",
    "   owwwowro  ",
    "  owwwwowwro ",
    " owwwwwooooo ",
    "oooooooyooooo",
    " orrrrrrrrro ",
    "  ogyyyyygo  ",
    "   ooooooo   ",
    " aaabaaabaaa ",
    "   aaaaaaa   ",
  ],
  egg: [
    "     ooo     ",
    "    owwwo    ",
    "   owwwwwo   ",
    "  owwwppwwo  ",
    "  owwprrpwo  ",
    " owwwppppwwo ",
    " owppwwwwwwo ",
    " oprrpwwppwo ",
    " owppwwprrpo ",
    "  owwwpppwo  ",
    "   oogggoo   ",
    "     ooo     ",
  ],
  book: [
    " ooooo ooooo ",
    "orrrrroaaaaao",
    "orwwwwoawwwao",
    "orwwwwowwwwao",
    "orwrrwowbbwao",
    "orwwwwowwwwao",
    "orwrrwowbbwao",
    "orwwwwowwwwao",
    "orrrrroaaaaao",
    " ooooooooooo ",
    "      o      ",
  ],
};
export type Glyph = keyof typeof glyphs;
export function glyph(
  c: CanvasRenderingContext2D,
  key: Glyph,
  x: number,
  y: number,
  u: number,
) {
  const a = glyphs[key];
  c.save();
  c.translate(x - (a[0].length * u) / 2, y - (a.length * u) / 2);
  for (let j = 0; j < a.length; j++)
    for (let i = 0; i < a[j].length; i++) {
      const col = palette[a[j][i]];
      if (col) {
        c.fillStyle = col;
        c.fillRect(i * u, j * u, u + 0.08, u + 0.08);
      }
    }
  c.restore();
}
