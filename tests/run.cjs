const { buildSync } = require("esbuild");
const { execFileSync } = require("node:child_process");
for (const entry of [
  "visitorEconomy",
  "balance",
  "goals",
  "returns",
  "life",
  "prism",
  "hatchery",
]) {
  const result = buildSync({
    entryPoints: ["tests/" + entry + ".ts"],
    bundle: true,
    platform: "node",
    write: false,
  });
  execFileSync(process.execPath, ["-"], {
    input: result.outputFiles[0].contents,
    stdio: ["pipe", "inherit", "inherit"],
  });
}
