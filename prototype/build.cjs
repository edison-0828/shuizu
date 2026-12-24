const { buildSync, build } = require("esbuild");
const path = require("node:path"),
  fs = require("node:fs");
const common = { bundle: true, minify: true, logLevel: "info" };
buildSync({ ...common, entryPoints: ["src/main.ts"], outfile: "aquarium.js" });
// Reuse the original art without eagerly downloading the collection scenes in the lobby.
const art = {
  name: "aquarium-art",
  setup(b) {
    b.onLoad({ filter: /\.ts$/ }, ({ path: file }) => {
      if (!file.startsWith(path.resolve("../src") + path.sep)) return;
      const source = fs.readFileSync(file, "utf8");
      const code = source.replace(
        /(\w+)\.src = "assets\/(\w+\.png)";/g,
        'queueAquariumArt($1,"$2");',
      );
      if (code !== source)
        return {
          loader: "ts",
          contents:
            "import {queueAquariumArt} from " +
            JSON.stringify(
              path.resolve("src/life/assets.ts").replaceAll("\\", "/"),
            ) +
            ";\n" +
            code,
        };
    });
  },
};
build({
  ...common,
  entryPoints: ["src/hall/main.ts"],
  outfile: "hall.js",
  plugins: [art],
  metafile: true,
})
  .then(({ metafile }) => {
    const modules = Object.keys(metafile.outputs["hall.js"].inputs);
    if (
      modules.some((m) => /\.\.\/src\/(main|game|fishing\/sound)\.ts$/.test(m))
    )
      throw Error("Legacy runtime must stay isolated");
  })
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });
