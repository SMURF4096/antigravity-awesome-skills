const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");

module.exports = function dashboard() {
  const read = (file) => fs.readFileSync(path.resolve(__dirname, file));
  const font = "../node_modules/@fontsource-variable/outfit/";
  const script = esbuild.buildSync({
    entryPoints: [path.join(__dirname, "app.js")],
    bundle: true,
    minify: true,
    write: false,
    platform: "browser",
    legalComments: "inline",
    pure: ["console.debug", "console.log"],
    target: "es2022",
  }).outputFiles[0].text;
  return read("index.html")
    .toString()
    .replace("ICON_DATA", read("icon.png").toString("base64"))
    .replace("MARK_DATA", read("../plugin/assets/aas-logo.png").toString("base64"))
    .replace("APP_STYLE", () => read("style.css").toString())
    .replace(
      "FONT_DATA",
      read(font + "files/outfit-latin-wght-normal.woff2").toString("base64"),
    )
    .replace("FONT_LICENSE", () =>
      [
        font + "LICENSE",
        "../node_modules/@modelcontextprotocol/ext-apps/LICENSE",
      ]
        .map((file) => read(file).toString())
        .join("\n"),
    )
    .replace("APP_SCRIPT", () => script);
};
