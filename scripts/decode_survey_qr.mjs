import fs from "node:fs";
import path from "node:path";
import jpeg from "jpeg-js";
import jsQR from "jsqr";

const qrPath = path.resolve("public/images/original/cien-survey-qr.jpg");
const rawBuffer = fs.readFileSync(qrPath);
const decodedJpeg = jpeg.decode(rawBuffer, { useTArray: true });

const code = jsQR(decodedJpeg.data, decodedJpeg.width, decodedJpeg.height);
if (code) {
  console.log("DECODED_SURVEY_QR_URL:", code.data);
} else {
  console.log("Could not decode directly at full frame; trying center crop...");
}
