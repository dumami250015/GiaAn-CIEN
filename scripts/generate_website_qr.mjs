import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import QRCode from "qrcode";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
  "https://gia-an-cien.vercel.app";

const OUT_DIR = path.resolve("public/qr");

async function generateWebsiteQrAssets() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const qrOptions = {
    errorCorrectionLevel: "H",
    margin: 4,
    color: {
      dark: "#0B3B36",
      light: "#FFFFFF",
    },
  };

  const svgPath = path.join(OUT_DIR, "gia-an-website-qr.svg");
  const pngPath = path.join(OUT_DIR, "gia-an-website-qr-2048.png");
  const cardPath = path.join(OUT_DIR, "gia-an-website-qr-card.png");

  // 1. Vector SVG (infinite resolution for Standee / LED screen)
  const svgString = await QRCode.toString(SITE_URL, {
    ...qrOptions,
    type: "svg",
  });
  await fs.writeFile(svgPath, svgString, "utf8");

  // 2. High-res 2048x2048 PNG (300 DPI for PowerPoint / Word / Zalo)
  await QRCode.toFile(pngPath, SITE_URL, {
    ...qrOptions,
    width: 2048,
  });

  // 3. Branded 1200x1500 QR Poster Card with Vietnamese Typography via Python PIL
  const displayHost = SITE_URL.replace(/^https?:\/\//, "");
  const pyCardScript = `
from PIL import Image, ImageDraw, ImageFont

card = Image.new("RGB", (1200, 1500), (250, 248, 245))
draw = ImageDraw.Draw(card)

# Top brand header
draw.rounded_rectangle([48, 48, 1152, 1452], radius=44, outline=(230, 223, 213), width=4, fill=(255, 255, 255))
draw.rounded_rectangle([48, 48, 1152, 310], radius=44, fill=(15, 110, 102))
draw.rectangle([48, 240, 1152, 310], fill=(15, 110, 102))

try:
    f_badge = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 24)
    f_title = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 64)
    f_sub = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 30)
    f_cta = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 32)
    f_url = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 34)
except Exception:
    f_badge = f_title = f_sub = f_cta = f_url = ImageFont.load_default()

def center_text(y, text, font, fill):
    bbox = draw.textbbox((0, 0), text, font=font)
    w = bbox[2] - bbox[0]
    draw.text(((1200 - w) / 2, y), text, font=font, fill=fill)

center_text(86, "NHÓM CIEN • KHOA ĐIỀU DƯỠNG ĐH VĂN LANG", f_badge, (186, 236, 224))
center_text(132, "DỰ ÁN GIA AN", f_title, (255, 255, 255))
center_text(222, "Nhà an toàn – Gia đình an tâm", f_sub, (250, 248, 245))

# Paste crisp QR code
qr_img = Image.open(r"${pngPath.replace(/\\/g, "\\\\")}").convert("RGB").resize((760, 760), Image.Resampling.NEAREST)
draw.rounded_rectangle([196, 366, 1004, 1174], radius=32, outline=(15, 110, 102), width=4, fill=(255, 255, 255))
card.paste(qr_img, (220, 390))

# Center GIA AN pill badge (<= 16% area, well within Level H 30% tolerance)
draw.rounded_rectangle([512, 728, 688, 812], radius=20, fill=(255, 255, 255), outline=(15, 110, 102), width=4)
center_text(752, "GIA AN", f_cta, (15, 110, 102))

center_text(1220, "Quét mã bằng Zalo hoặc Camera điện thoại", f_cta, (24, 34, 47))
center_text(1268, "để truy cập trực tiếp Trang Web Dự Án", f_sub, (67, 80, 96))

draw.rounded_rectangle([180, 1334, 1020, 1408], radius=22, fill=(230, 244, 242))
center_text(1352, "${displayHost}", f_url, (15, 110, 102))

card.save(r"${cardPath.replace(/\\/g, "\\\\")}", "PNG", optimize=True)
`;

  execFileSync("python", ["-c", pyCardScript], { stdio: "inherit" });

  // 4. Write metadata manifest
  await fs.writeFile(
    path.join(OUT_DIR, "qr-meta.json"),
    JSON.stringify(
      {
        targetUrl: SITE_URL,
        generatedAt: new Date().toISOString(),
        files: {
          svg: "/qr/gia-an-website-qr.svg",
          pngHighRes: "/qr/gia-an-website-qr-2048.png",
          brandedCard: "/qr/gia-an-website-qr-card.png",
        },
      },
      null,
      2
    ),
    "utf8"
  );

  console.log(`✅ Generated full Website QR pack for: ${SITE_URL}`);
}

generateWebsiteQrAssets();
