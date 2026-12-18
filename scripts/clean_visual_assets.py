import os
from PIL import Image, ImageFilter

ORIG_DIR = os.path.join("public", "images", "original")
LOGO_PATH = os.path.join(ORIG_DIR, "vlu-nursing-logo.png")
LOGO_LIGHT_PATH = os.path.join(ORIG_DIR, "vlu-nursing-logo-light.png")
SURVEY_QR_PATH = os.path.join(ORIG_DIR, "cien-survey-qr.jpg")


def clean_vlu_logo():
    if not os.path.exists(LOGO_PATH):
        print(f"Logo not found: {LOGO_PATH}")
        return

    img = Image.open(LOGO_PATH).convert("RGBA")
    w, h = img.size
    pixels = img.load()

    clean_dark_bg = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    clean_light_bg = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    p_light = clean_light_bg.load()
    p_dark = clean_dark_bg.load()

    # Shield emblem occupies roughly x in [18..112], y in [18..132]
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if a < 18:
                continue

            redness = r - max(g, b)
            in_shield = 16 <= x <= 114 and 18 <= y <= 132

            if in_shield:
                # Inside crest: keep red shield pixels and crisp inner white 'V'
                is_inner_white = (a > 190 and r > 215 and g > 215 and b > 215 and 24 <= x <= 104 and 32 <= y <= 122)
                if redness > 20:
                    # Smooth alpha based on redness & original alpha
                    alpha = min(255, int(min(a, max(0, (redness - 12) * 3.2))))
                    if alpha > 20:
                        p_light[x, y] = (196, 26, 42, alpha)
                        p_dark[x, y] = (250, 248, 245, alpha)
                elif is_inner_white:
                    p_light[x, y] = (255, 255, 255, 255)
                    # On dark footer background, let inner 'V' cut out cleanly to show dark moss green
                    p_dark[x, y] = (0, 0, 0, 0)
            else:
                # Text & vertical bar region: eliminate 100% neutral gray JPEG mosquito noise
                if redness > 22:
                    alpha = min(255, int(min(a, (redness - 18) * 3.1)))
                    if alpha > 24:
                        p_light[x, y] = (196, 26, 42, alpha)
                        p_dark[x, y] = (250, 248, 245, alpha)

    clean_light_bg.save(LOGO_PATH, "PNG", optimize=True)
    clean_dark_bg.save(LOGO_LIGHT_PATH, "PNG", optimize=True)
    print(f"Cleaned VLU logo saved: {LOGO_PATH} & {LOGO_LIGHT_PATH} ({w}x{h})")


def clean_survey_qr_corners():
    if not os.path.exists(SURVEY_QR_PATH):
        print(f"Survey QR not found: {SURVEY_QR_PATH}")
        return

    img = Image.open(SURVEY_QR_PATH).convert("RGB")
    w, h = img.size
    pixels = img.load()

    # Clean black rounded-mask artifacts along the 4 outer corners/edges (within 24px of edges)
    margin = 24
    for y in range(h):
        for x in range(w):
            near_edge = (x < 6 or x >= w - 6 or y < 6 or y >= h - 6)
            near_corner = (
                (x < margin and y < margin)
                or (x >= w - margin and y < margin)
                or (x < margin and y >= h - margin)
                or (x >= w - margin and y >= h - margin)
            )
            if near_edge or near_corner:
                r, g, b = pixels[x, y]
                if r < 180 and g < 180 and b < 180:
                    pixels[x, y] = (255, 255, 255)

    img.save(SURVEY_QR_PATH, "JPEG", quality=95, optimize=True)
    print(f"Cleaned survey QR corners: {SURVEY_QR_PATH} ({w}x{h})")


if __name__ == "__main__":
    clean_vlu_logo()
    clean_survey_qr_corners()
