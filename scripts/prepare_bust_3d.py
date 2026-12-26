from PIL import Image, ImageFilter, ImageOps
from collections import deque
import math
import os

SRC = r"C:\Users\ASUS\.gemini\antigravity\brain\c4bfefc3-a437-406d-8a11-7496371e5767\wrapped_bust_stand_apart_v3_1798301983900.jpg"
OUT_DIR = r"C:\Projects\Zenova-main\public\media"
os.makedirs(OUT_DIR, exist_ok=True)

TARGET_W, TARGET_H = 840, 1120

img = Image.open(SRC).convert("RGB")
if img.size != (TARGET_W, TARGET_H):
    img = img.resize((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)

w, h = img.size
px = img.load()

# Sample border background color (median of corner patches)
corners = []
for cx, cy in [(4, 4), (w - 5, 4), (4, h - 5), (w - 5, h - 5), (w // 2, 4)]:
    corners.append(px[cx, cy])
bg_r = sorted(c[0] for c in corners)[2]
bg_g = sorted(c[1] for c in corners)[2]
bg_b = sorted(c[2] for c in corners)[2]
print(f"Detected studio bg RGB: ({bg_r}, {bg_g}, {bg_b})")

# Connected floodfill from image borders to mark true exterior background (never punches holes inside sculpture!)
bg_mask = bytearray(w * h)
visited = bytearray(w * h)
q = deque()

def is_bg_pixel(r, g, b):
    maxc = max(r, g, b)
    minc = min(r, g, b)
    chroma = maxc - minc
    dist = abs(r - bg_r) + abs(g - bg_g) + abs(b - bg_b)
    # Neutral light studio grey (low chroma, close to backdrop)
    return dist < 52 and chroma < 24 and maxc > 205

for x in range(w):
    for y in (0, h - 1):
        idx = y * w + x
        r, g, b = px[x, y]
        if is_bg_pixel(r, g, b):
            visited[idx] = 1
            bg_mask[idx] = 1
            q.append((x, y))

for y in range(h):
    for x in (0, w - 1):
        idx = y * w + x
        if not visited[idx]:
            r, g, b = px[x, y]
            if is_bg_pixel(r, g, b):
                visited[idx] = 1
                bg_mask[idx] = 1
                q.append((x, y))

while q:
    cx, cy = q.popleft()
    for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
        if 0 <= nx < w and 0 <= ny < h:
            nidx = ny * w + nx
            if not visited[nidx]:
                visited[nidx] = 1
                r, g, b = px[nx, ny]
                if is_bg_pixel(r, g, b):
                    bg_mask[nidx] = 1
                    q.append((nx, ny))

# Build initial hard alpha matte & erode 1px softly + blur slightly for smooth edge feathering
alpha_img = Image.new("L", (w, h), 255)
apx = alpha_img.load()
for y in range(h):
    for x in range(w):
        if bg_mask[y * w + x]:
            apx[x, y] = 0

# Trim 1px edge halo and soften edge cleanly
alpha_eroded = alpha_img.filter(ImageFilter.MinFilter(3))
alpha_soft = alpha_eroded.filter(ImageFilter.GaussianBlur(1.2))

# Color-decontaminate semi-transparent rim pixels so grey halo disappears
rgba = img.convert("RGBA")
rpx = rgba.load()
sapx = alpha_soft.load()
for y in range(h):
    for x in range(w):
        a = sapx[x, y]
        r, g, b, _ = rpx[x, y]
        if a < 10:
            rpx[x, y] = (0, 0, 0, 0)
        elif a < 245:
            # Blend rim pixel tint slightly warmer toward golden sculpture interior to prevent pale fringe
            af = max(a / 255.0, 0.25)
            nr = int(max(0, min(255, (r - (1.0 - af) * bg_r) / af)))
            ng = int(max(0, min(255, (g - (1.0 - af) * bg_g) / af)))
            nb = int(max(0, min(255, (b - (1.0 - af) * bg_b) / af)))
            rpx[x, y] = (nr, ng, nb, a)
        else:
            rpx[x, y] = (r, g, b, 255)

rgba.save(os.path.join(OUT_DIR, "hero-bust-color.webp"), "WEBP", quality=92, method=6)
print("Saved hero-bust-color.webp")

# Compute 2-pass Chamfer Euclidean Distance Transform on interior silhouette for smooth 3D volume
INF = 1e9
dist = [0.0 if sapx[x, y] < 128 else INF for y in range(h) for x in range(w)]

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

# Sculpted high-pass tape crease luminance detail
gray = img.convert("L")
gray_blur = gray.filter(ImageFilter.GaussianBlur(8))
gpx = gray.load()
gbpx = gray_blur.load()

depth_img = Image.new("L", (w, h), 0)
dpx = depth_img.load()

# Combine rounded silhouette dome + nose/face front bias + tape fold relief
for y in range(h):
    ny = y / float(h)
    for x in range(w):
        nx = x / float(w)
        idx = y * w + x
        d_norm = min(1.0, dist[idx] / (max_d * 0.62))
        if d_norm <= 0.0:
            dpx[x, y] = 0
            continue
        # Ellipsoidal spherical inflation: sqrt(1 - (1 - d)^2)
        dome = math.sqrt(max(0.0, 1.0 - (1.0 - d_norm) ** 2))

        # Anatomical face protrusion around nose/brow/lips/chin centered near (0.43, 0.36)
        fx = (nx - 0.43) / 0.16
        fy = (ny - 0.37) / 0.15
        face_protrude = math.exp(-(fx * fx + fy * fy)) * 0.24

        # Nose tip ridge boost near (0.37, 0.37)
        nrx = (nx - 0.365) / 0.045
        nry = (ny - 0.38) / 0.055
        nose_ridge = math.exp(-(nrx * nrx + nry * nry)) * 0.14

        # Tape fold relief from local luminance (masked only on yellow ribbons, ignore pure black text)
        detail = ((gpx[x, y] - gbpx[x, y]) / 255.0) * 0.16
        val = (dome * 0.72 + face_protrude + nose_ridge + detail) * (sapx[x, y] / 255.0)
        dpx[x, y] = int(max(0, min(255, val * 255.0)))

# Smooth depth to remove stepping
depth_smooth = depth_img.filter(ImageFilter.GaussianBlur(2.2))
depth_smooth.save(os.path.join(OUT_DIR, "hero-bust-depth.webp"), "WEBP", quality=90, method=6)
print("Saved hero-bust-depth.webp")

# Compute tangent-space normal map from smoothed depth map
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

norm_img.save(os.path.join(OUT_DIR, "hero-bust-normal.webp"), "WEBP", quality=90, method=6)
print("Saved hero-bust-normal.webp")
