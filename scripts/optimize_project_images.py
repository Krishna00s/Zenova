import os
from PIL import Image

projects_dir = os.path.abspath("public/projects")

for entry in os.listdir(projects_dir):
    dir_path = os.path.join(projects_dir, entry)
    if not os.path.isdir(dir_path):
        continue

    desktop_src = None
    for name in ["desktop-hero.png", "desktop.png"]:
        candidate = os.path.join(dir_path, name)
        if os.path.exists(candidate):
            desktop_src = candidate
            break

    mobile_src = None
    for name in ["mobile-hero.png", "mobile.png"]:
        candidate = os.path.join(dir_path, name)
        if os.path.exists(candidate):
            mobile_src = candidate
            break

    if desktop_src:
        with Image.open(desktop_src) as img:
            img = img.convert("RGB")
            # 1280px desktop.webp
            w, h = img.size
            if w > 1280:
                img_lg = img.resize((1280, int(h * 1280 / w)), Image.Resampling.LANCZOS)
            else:
                img_lg = img
            img_lg.save(os.path.join(dir_path, "desktop.webp"), "WEBP", quality=82, method=6)

            # 768px desktop-md.webp
            if w > 768:
                img_md = img.resize((768, int(h * 768 / w)), Image.Resampling.LANCZOS)
            else:
                img_md = img
            img_md.save(os.path.join(dir_path, "desktop-md.webp"), "WEBP", quality=80, method=6)
        print(f"OK {entry}: desktop.webp + desktop-md.webp")

    if mobile_src:
        with Image.open(mobile_src) as img:
            img = img.convert("RGB")
            w, h = img.size
            if w > 390:
                img_sm = img.resize((390, int(h * 390 / w)), Image.Resampling.LANCZOS)
            else:
                img_sm = img
            img_sm.save(os.path.join(dir_path, "mobile.webp"), "WEBP", quality=82, method=6)
        print(f"OK {entry}: mobile.webp")
