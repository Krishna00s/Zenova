from PIL import Image, ImageFilter
import math
import os

SRC = r"C:\Users\ASUS\.gemini\antigravity\brain\c4bfefc3-a437-406d-8a11-7496371e5767\.user_uploaded\media_1798353458476_ea5d0f4f.png"
OUT_DIR = r"C:\Projects\Zenova-main\public\media"
os.makedirs(OUT_DIR, exist_ok=True)

TARGET_W, TARGET_H = 860, 992

img = Image.open(SRC).convert("RGBA")
if img.size != (TARGET_W, TARGET_H):
    img = img.resize((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)

w, h = img.size
img.save(os.path.join(OUT_DIR, "hero-mannequin-color.webp"), "WEBP", quality=93, method=6)
print("Saved hero-mannequin-color.webp", img.size)

alpha = img.split()[3]
sapx = alpha.load()

# Distance-based 3D anatomical depth map (bottom torso kept volumetric where silhouette hits bottom edge)
INF = 1e9
dist = [0.0 if (sapx[x, y] < 128 and y < h - 2) else INF for y in range(h) for x in range(w)]
for x in range(w):
    if sapx[x, h - 1] < 128:
        dist[(h - 1) * w + x] = 0.0

for y in range(h):
    for x in range(w):
        idx = y * w + x
        if dist[idx] == 0.0:
            continue
        best = dist[idx]
        if x > 0:
            best = min(best, dist[idx - 1] + 1.0)
        if y > 0:
            best = min(best, dist[(y - 1) * w + x] + 1.0)
            if x > 0:
                best = min(best, dist[(y - 1) * w + x - 1] + 1.414)
            if x + 1 < w:
                best = min(best, dist[(y - 1) * w + x + 1] + 1.414)
        dist[idx] = best

for y in range(h - 1, -1, -1):
    for x in range(w - 1, -1, -1):
        idx = y * w + x
        if dist[idx] == 0.0:
            continue
        best = dist[idx]
        if x + 1 < w:
            best = min(best, dist[idx + 1] + 1.0)
        if y + 1 < h:
            best = min(best, dist[(y + 1) * w + x] + 1.0)
            if x > 0:
                best = min(best, dist[(y + 1) * w + x - 1] + 1.414)
            if x + 1 < w:
                best = min(best, dist[(y + 1) * w + x + 1] + 1.414)
        dist[idx] = best

max_d = max(dist) or 1.0
gray = img.convert("L")
gray_blur = gray.filter(ImageFilter.GaussianBlur(8))
gpx = gray.load()
gbpx = gray_blur.load()

depth_img = Image.new("L", (w, h), 0)
dpx = depth_img.load()

for y in range(h):
    ny = y / float(h)
    for x in range(w):
        nx = x / float(w)
        idx = y * w + x
        a = sapx[x, y] / 255.0
        if a <= 0.04:
            continue
        d_norm = min(1.0, dist[idx] / (max_d * 0.56))
        dome = math.sqrt(max(0.0, 1.0 - (1.0 - d_norm) ** 2))

        fx = (nx - 0.44) / 0.15
        fy = (ny - 0.34) / 0.14
        face_protrude = math.exp(-(fx * fx + fy * fy)) * 0.22

        nrx = (nx - 0.37) / 0.045
        nry = (ny - 0.355) / 0.055
        nose_ridge = math.exp(-(nrx * nrx + nry * nry)) * 0.14

        detail = max(-0.04, min(0.08, ((gpx[x, y] - gbpx[x, y]) / 255.0) * 0.14))
        val = (dome * 0.72 + face_protrude + nose_ridge + detail) * a
        dpx[x, y] = int(max(0, min(255, val * 255.0)))

depth_smooth = depth_img.filter(ImageFilter.GaussianBlur(2.2))
depth_smooth.save(os.path.join(OUT_DIR, "hero-mannequin-depth.webp"), "WEBP", quality=90, method=6)
print("Saved hero-mannequin-depth.webp")

spx = depth_smooth.load()
norm_img = Image.new("RGB", (w, h), (128, 128, 255))
npx = norm_img.load()
strength = 2.6
for y in range(1, h - 1):
    for x in range(1, w - 1):
        if sapx[x, y] < 10:
            continue
        dx = (spx[x + 1, y] - spx[x - 1, y]) / 255.0 * strength
        dy = (spx[x, y + 1] - spx[x, y - 1]) / 255.0 * strength
        nx_v, ny_v, nz_v = -dx, dy, 1.0
        length = math.sqrt(nx_v * nx_v + ny_v * ny_v + nz_v * nz_v) or 1.0
        npx[x, y] = (
            int((nx_v / length * 0.5 + 0.5) * 255),
            int((ny_v / length * 0.5 + 0.5) * 255),
            int((nz_v / length * 0.5 + 0.5) * 255),
        )

norm_img.save(os.path.join(OUT_DIR, "hero-mannequin-normal.webp"), "WEBP", quality=90, method=6)
print("Saved hero-mannequin-normal.webp")
