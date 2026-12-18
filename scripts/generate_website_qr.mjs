import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import QRCode from "qrcode";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
  "https://gia-an-cien.vercel.app";

const OUT_DIR = path.resolve("public/qr");
const OG_PATH = path.resolve("public/og-gia-an-zalo-share.jpg");
const HERO_IMG_PATH = path.resolve(
  "public/images/editorial/hero-vietnamese-home-safety.webp"
);

async function generateWebsiteQrAssets() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const qrOptions = {
    errorCorrectionLevel: "H",
    margin: 3,
    color: {
      dark: "#1E2421",
      light: "#FFFFFF",
    },
  };

  const svgPath = path.join(OUT_DIR, "gia-an-website-qr.svg");
  const pngPath = path.join(OUT_DIR, "gia-an-website-qr-2048.png");
  const cardPath = path.join(OUT_DIR, "gia-an-website-qr-card.png");

  // 1. Vector SVG
  const svgString = await QRCode.toString(SITE_URL, {
    ...qrOptions,
    type: "svg",
  });
  await fs.writeFile(svgPath, svgString, "utf8");

  // 2. High-res 2048x2048 PNG
  await QRCode.toFile(pngPath, SITE_URL, {
    ...qrOptions,
    width: 2048,
  });

  // 3. Branded 1200x1500 QR Print Card & 1200x630 Zalo OpenGraph Image in Warm Editorial Palette
  const displayHost = SITE_URL.replace(/^https?:\/\//, "");
  const pyScript = `
import os
import re
import urllib.request
from PIL import Image, ImageDraw, ImageFont

# Fetch genuine Lora & Be Vietnam Pro TTF files via Google Fonts CSS2 endpoint
font_dir = os.path.abspath(os.path.join(".next", "cache", "qr-fonts"))
os.makedirs(font_dir, exist_ok=True)

GF_SPECS = {
    "Lora-Regular.ttf": "https://fonts.googleapis.com/css2?family=Lora:wght@400&subset=vietnamese",
    "Lora-Italic.ttf": "https://fonts.googleapis.com/css2?family=Lora:ital,wght@1,400&subset=vietnamese",
    "BeVietnamPro-Regular.ttf": "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400&subset=vietnamese",
    "BeVietnamPro-Medium.ttf": "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500&subset=vietnamese",
    "BeVietnamPro-SemiBold.ttf": "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@600&subset=vietnamese",
}

def get_font(filename, size, fallback="C:/Windows/Fonts/times.ttf"):
    fpath = os.path.join(font_dir, filename)
    if not os.path.exists(fpath):
        try:
            req = urllib.request.Request(
                GF_SPECS[filename],
                headers={"User-Agent": "Mozilla/5.0 (Windows NT 6.1; Trident/7.0; rv:11.0) like Gecko"}
            )
            css = urllib.request.urlopen(req, timeout=10).read().decode("utf-8")
            m = re.search(r"url\((https://[^)]+\.ttf)\)", css)
            if m:
                urllib.request.urlretrieve(m.group(1), fpath)
        except Exception:
            pass
    if os.path.exists(fpath):
        return ImageFont.truetype(fpath, size)
    if os.path.exists(fallback):
        return ImageFont.truetype(fallback, size)
    return ImageFont.load_default()

lora_title = get_font("Lora-Regular.ttf", 74, "C:/Windows/Fonts/times.ttf")
lora_og_brand = get_font("Lora-Regular.ttf", 62, "C:/Windows/Fonts/times.ttf")
lora_italic = get_font("Lora-Italic.ttf", 29, "C:/Windows/Fonts/timesi.ttf")
sans_label = get_font("BeVietnamPro-Medium.ttf", 21, "C:/Windows/Fonts/segoeui.ttf")
sans_sub = get_font("BeVietnamPro-Regular.ttf", 28, "C:/Windows/Fonts/segoeui.ttf")
sans_cta = get_font("BeVietnamPro-SemiBold.ttf", 30, "C:/Windows/Fonts/segoeuib.ttf")
sans_url = get_font("BeVietnamPro-Medium.ttf", 31, "C:/Windows/Fonts/segoeuib.ttf")

# --- A. 1200x1500 Branded QR Poster Card (#FAF8F5 + #243B32 + #C86D4B) ---
card = Image.new("RGB", (1200, 1500), (250, 248, 245))
draw = ImageDraw.Draw(card)

# Outer warm hairline frame
draw.rounded_rectangle([44, 44, 1156, 1456], radius=28, outline=(212, 204, 192), width=2, fill=(253, 251, 247))
# Deep moss green header block (#243B32)
draw.rounded_rectangle([44, 44, 1156, 332], radius=28, fill=(36, 59, 50))
draw.rectangle([44, 290, 1156, 332], fill=(36, 59, 50))
# Terracotta thin accent rule (#C86D4B)
draw.rectangle([44, 330, 1156, 336], fill=(200, 109, 75))

def center_text(d, width, y, text, font, fill):
    bbox = d.textbbox((0, 0), text, font=font)
    w = bbox[2] - bbox[0]
    d.text(((width - w) / 2, y), text, font=font, fill=fill)

center_text(draw, 1200, 82, "NHÓM CIEN  •  KHOA ĐIỀU DƯỠNG ĐH VĂN LANG", sans_label, (218, 212, 202))
center_text(draw, 1200, 128, "GIA AN", lora_title, (250, 248, 245))
center_text(draw, 1200, 232, "Mái ấm bình yên — Giữ trọn sự tự chủ của cha mẹ tại nhà", lora_italic, (234, 227, 215))

# Crisp QR Code (keep pure white quiet zone inside thin hairline border for 100% scanner accuracy)
qr_img = Image.open(r"${pngPath.replace(/\\/g, "\\\\")}").convert("RGB").resize((740, 740), Image.Resampling.NEAREST)
draw.rounded_rectangle([206, 392, 994, 1180], radius=20, outline=(212, 204, 192), width=2, fill=(255, 255, 255))
card.paste(qr_img, (230, 416))

# Minimal center GIA AN wordmark badge (well under Level H 30% tolerance)
draw.rounded_rectangle([512, 744, 688, 826], radius=14, fill=(250, 248, 245), outline=(44, 85, 69), width=3)
center_text(draw, 1200, 766, "GIA AN", sans_cta, (36, 59, 50))

center_text(draw, 1200, 1222, "Quét mã để đăng ký 15 hộ thí điểm miễn phí tại TP.HCM", sans_cta, (30, 36, 33))
center_text(draw, 1200, 1272, "Nhận Bản đồ an toàn theo phòng P1–P2–P3 chuẩn Điều dưỡng", sans_sub, (74, 85, 80))

draw.rounded_rectangle([220, 1340, 980, 1410], radius=16, fill=(242, 237, 228))
center_text(draw, 1200, 1356, "${displayHost}", sans_url, (44, 85, 69))

card.save(r"${cardPath.replace(/\\/g, "\\\\")}", "PNG", optimize=True)

# --- B. 1200x630 Zalo & Social OpenGraph Share Image ---
og = Image.new("RGB", (1200, 630), (36, 59, 50))
if os.path.exists(r"${HERO_IMG_PATH.replace(/\\/g, "\\\\")}"):
    hero = Image.open(r"${HERO_IMG_PATH.replace(/\\/g, "\\\\")}").convert("RGB")
    # Fit right side (660x630)
    hw, hh = hero.size
    scale = max(680 / hw, 630 / hh)
    hero_resized = hero.resize((int(hw * scale), int(hh * scale)), Image.Resampling.LANCZOS)
    cx = (hero_resized.width - 680) // 2
    cy = (hero_resized.height - 630) // 2
    hero_crop = hero_resized.crop((cx, cy, cx + 680, cy + 630))
    og.paste(hero_crop, (520, 0))

    # Smooth editorial gradient blend from #243B32 (x=480) to transparent (x=720)
    overlay = Image.new("RGBA", (1200, 630), (0, 0, 0, 0))
    ov_px = overlay.load()
    for x in range(1200):
        if x <= 510:
            alpha = 255
        elif x <= 740:
            t = (x - 510) / 230.0
            alpha = int(255 * (1.0 - t * t))
        else:
            alpha = 0
        if alpha > 0:
            for y in range(630):
                ov_px[x, y] = (36, 59, 50, alpha)
    og = Image.alpha_composite(og.convert("RGBA"), overlay).convert("RGB")

og_draw = ImageDraw.Draw(og)
# Left terracotta editorial accent line
og_draw.rectangle([52, 68, 57, 562], fill=(200, 109, 75))

og_f_eyebrow = get_font("BeVietnamPro-Medium.ttf", 19, "C:/Windows/Fonts/segoeui.ttf")
og_f_sub = get_font("Lora-Regular.ttf", 33)
og_f_body = get_font("BeVietnamPro-Regular.ttf", 22, "C:/Windows/Fonts/segoeui.ttf")
og_f_cta = get_font("BeVietnamPro-SemiBold.ttf", 22, "C:/Windows/Fonts/segoeuib.ttf")

og_draw.text((84, 74), "NHÓM CIEN • KHOA ĐIỀU DƯỠNG ĐH VĂN LANG", font=og_f_eyebrow, fill=(218, 212, 202))
og_draw.text((84, 118), "GIA AN", font=lora_og_brand, fill=(250, 248, 245))
og_draw.text((84, 212), "Giữ trọn sự tự chủ của cha mẹ", font=og_f_sub, fill=(250, 248, 245))
og_draw.text((84, 256), "ngay trong mái nhà quen thuộc.", font=og_f_sub, fill=(234, 227, 215))

og_draw.text((84, 336), "69,6% ca té ngã tuổi già xảy ra ngay tại nhà.", font=og_f_body, fill=(218, 212, 202))
og_draw.text((84, 370), "Bản đồ an toàn P1–P2–P3 hài hòa thẩm mỹ nhà phố.", font=og_f_body, fill=(218, 212, 202))

# Warm terracotta CTA badge with dynamic centered text width
cta_text = "Đăng ký thí điểm miễn phí 15 hộ TP.HCM"
cta_bbox = og_draw.textbbox((0, 0), cta_text, font=og_f_cta)
cta_w = cta_bbox[2] - cta_bbox[0]
og_draw.rounded_rectangle([84, 444, 84 + cta_w + 64, 512], radius=34, fill=(181, 88, 56))
og_draw.text((116, 464), cta_text, font=og_f_cta, fill=(250, 248, 245))

og_draw.text((84, 538), "Nhà an toàn – Gia đình an tâm", font=lora_italic, fill=(218, 212, 202))

og.save(r"${OG_PATH.replace(/\\/g, "\\\\")}", "JPEG", quality=92, optimize=True)
`;

  execFileSync("python", ["-c", pyScript], { stdio: "inherit" });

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

  console.log(`✅ Generated Editorial Website QR pack & OG Image for: ${SITE_URL}`);
}

generateWebsiteQrAssets();
