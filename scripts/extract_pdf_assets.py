import os
import io
import fitz  # PyMuPDF
from PIL import Image

PDF_PATH = "Nhom CIEN du an  final.pdf"
OUT_DIR = os.path.join("public", "images", "original")
os.makedirs(OUT_DIR, exist_ok=True)

ASSETS = [
    (7, "vlu-nursing-logo.png", "PNG", {}),
    (5, "vlu-nursing-campus.jpg", "JPEG", {"quality": 92}),
    (265, "cien-survey-qr.jpg", "JPEG", {"quality": 95}),
]

def extract_with_alpha(doc, xref):
    img_dict = doc.extract_image(xref)
    smask = img_dict.get("smask", 0)
    if smask and smask > 0:
        pix0 = fitz.Pixmap(img_dict["image"])
        mask = fitz.Pixmap(doc.extract_image(smask)["image"])
        pix = fitz.Pixmap(pix0, mask)
        return Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGBA")
    return Image.open(io.BytesIO(img_dict["image"]))

def main():
    doc = fitz.open(PDF_PATH)
    for xref, filename, fmt, save_kwargs in ASSETS:
        pil_img = extract_with_alpha(doc, xref)
        if fmt == "JPEG":
            pil_img = pil_img.convert("RGB")
        out_path = os.path.join(OUT_DIR, filename)
        pil_img.save(out_path, format=fmt, **save_kwargs)
        print(f"Extracted & saved: {out_path} ({pil_img.width}x{pil_img.height}, mode={pil_img.mode})")

if __name__ == "__main__":
    main()
