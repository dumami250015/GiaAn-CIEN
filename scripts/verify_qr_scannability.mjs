import { execFileSync } from "node:child_process";
import jsQR from "jsqr";

function decodePngViaPythonRgba(pngPath) {
  const py = `
import sys, json
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGBA")
if im.width > 900:
    im = im.resize((900, int(im.height * 900 / im.width)), Image.Resampling.NEAREST)
sys.stdout.buffer.write(json.dumps({"w": im.width, "h": im.height}).encode() + b"\\n" + im.tobytes())
`;
  const buf = execFileSync("python", ["-c", py, pngPath], {
    maxBuffer: 25 * 1024 * 1024,
  });
  const nl = buf.indexOf(10);
  const meta = JSON.parse(buf.subarray(0, nl).toString("utf8"));
  const rgba = new Uint8ClampedArray(buf.subarray(nl + 1));
  return jsQR(rgba, meta.w, meta.h);
}

for (const file of [
  "public/qr/gia-an-website-qr-2048.png",
  "public/qr/gia-an-website-qr-card.png",
]) {
  const res = decodePngViaPythonRgba(file);
  if (!res) {
    console.error("FAILED TO SCAN:", file);
    process.exit(1);
  }
  console.log(`SCANNED OK [${file}] -> ${res.data}`);
}
