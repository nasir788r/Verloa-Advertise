const fs = require("fs");
const path = require("path");

const distDir = path.join(__dirname, "dist");
const assetsDir = path.join(distDir, "assets");

const mimeFor = (file) => {
  const ext = path.extname(file).toLowerCase();
  const map = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".mp4": "video/mp4",
    ".gif": "image/gif",
    ".webp": "image/webp",
  };
  return map[ext] || "application/octet-stream";
};

let indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

// Find the built JS + CSS filenames referenced in index.html
const jsMatch = indexHtml.match(/src="\/assets\/(index-[^"]+\.js)"/);
const cssMatch = indexHtml.match(/href="\/assets\/(index-[^"]+\.css)"/);

let jsContent = fs.readFileSync(path.join(assetsDir, jsMatch[1]), "utf-8");
let cssContent = fs.readFileSync(path.join(assetsDir, cssMatch[1]), "utf-8");

// Inline every other asset (images, video, favicon) referenced inside the JS bundle
// as base64 data URIs, replacing the "/assets/xxx" string references.
const allAssetFiles = fs
  .readdirSync(assetsDir)
  .filter((f) => f !== jsMatch[1] && f !== cssMatch[1]);

for (const file of allAssetFiles) {
  const filePath = path.join(assetsDir, file);
  const buf = fs.readFileSync(filePath);
  const dataUri = `data:${mimeFor(file)};base64,${buf.toString("base64")}`;
  const refPath = `/assets/${file}`;
  jsContent = jsContent.split(refPath).join(dataUri);
  cssContent = cssContent.split(refPath).join(dataUri);
}

// Also inline the favicon referenced directly in index.html (vite.svg, if any)
indexHtml = indexHtml.replace(
  /<link rel="icon"[^>]*>/,
  '<link rel="icon" href="data:,">'
);

// Build final single-file HTML
const finalHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>Verlora | Digital Marketing Agency</title>
    <style>${cssContent}</style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module">${jsContent}</script>
  </body>
</html>`;

const outPath = path.join(__dirname, "preview.html");
fs.writeFileSync(outPath, finalHtml, "utf-8");
console.log("Wrote", outPath, (finalHtml.length / 1024 / 1024).toFixed(2), "MB");
