from PIL import Image
from collections import deque

src = r"assets/img/source/palemra-original.png"
dst = r"assets/img/palmera-recortada.png"
W = 620

img = Image.open(src).convert("RGB")
H = round(img.height * W / img.width)
img = img.resize((W, H), Image.LANCZOS)
px = img.load()

bg = [[False] * W for _ in range(H)]
q = deque()


def is_bg(x, y):
    r, g, b = px[x, y]
    return min(r, g, b) >= 245 and (max(r, g, b) - min(r, g, b)) <= 12


def seed(x, y):
    if not bg[y][x] and is_bg(x, y):
        bg[y][x] = True
        q.append((x, y))


for x in range(W):
    seed(x, 0)
    seed(x, H - 1)
for y in range(H):
    seed(0, y)
    seed(W - 1, y)

while q:
    x, y = q.popleft()
    for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
        if 0 <= nx < W and 0 <= ny < H:
            seed(nx, ny)


def near_bg(x, y):
    for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
        if 0 <= nx < W and 0 <= ny < H and bg[ny][nx]:
            return True
    return False


out = Image.new("RGBA", (W, H), (0, 0, 0, 0))
op = out.load()
for y in range(H):
    for x in range(W):
        if bg[y][x]:
            continue
        r, g, b = px[x, y]
        mn, mx = min(r, g, b), max(r, g, b)
        a = 255
        if mn >= 235 and (mx - mn) <= 20 and near_bg(x, y):
            a = max(0, min(255, (250 - mn) * 17))
        op[x, y] = (r, g, b, a)

out.save(dst)
print(f"size={W}x{H} bytes={__import__('os').path.getsize(dst)}")
