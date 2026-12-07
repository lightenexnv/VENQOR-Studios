import os
import struct
from PIL import Image, ImageDraw

def create_icons():
    # 1. Exact logo points from public/assets/brand/logo-m.svg
    pts = [
        (0.0, 0.0),
        (6.2, 0.0),
        (14.654, 38.891),
        (15.346, 38.891),
        (23.8, 0.0),
        (30.0, 0.0),
        (19.385, 41.0),
        (10.615, 41.0),
    ]

    # Calculate 64x64 SVG path coordinates (target height = 44px, centered)
    s = 44.0 / 41.0
    ox = (64.0 - 30.0 * s) / 2.0
    oy = 10.0
    d_parts = []
    for i, (x, y) in enumerate(pts):
        cmd = 'M' if i == 0 else 'L'
        px = round(ox + x * s, 3)
        py = round(oy + y * s, 3)
        d_parts.append(f"{cmd} {px} {py}")
    svg_path_64 = " ".join(d_parts) + " Z"

    svg_content = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="14" fill="#09090B"/>
  <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.25" stroke="#27272A" stroke-width="1.5"/>
  <path d="{svg_path_64}" fill="#FFFFFF"/>
</svg>
"""

    with open("public/favicon.svg", "w", encoding="utf-8") as f:
        f.write(svg_content)
    with open("app/icon.svg", "w", encoding="utf-8") as f:
        f.write(svg_content)
    print("Created public/favicon.svg and app/icon.svg")

    # 2. Render High-Resolution Raster Base for Favicons
    def render_raster_badge(size, v_height_ratio=44/64, radius_ratio=14/64, border=True, solid_bg=False):
        c_size = 1024
        img = Image.new("RGBA", (c_size, c_size), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)

        if solid_bg:
            # Apple touch icon: full solid square
            draw.rectangle([0, 0, c_size, c_size], fill=(9, 9, 11, 255))
        else:
            # Squircle badge
            r = int(c_size * radius_ratio)
            draw.rounded_rectangle([0, 0, c_size - 1, c_size - 1], radius=r, fill=(9, 9, 11, 255))
            if border:
                border_w = max(1, int(c_size * (1.5 / 64)))
                draw.rounded_rectangle(
                    [0, 0, c_size - 1, c_size - 1],
                    radius=r,
                    outline=(39, 39, 42, 255),
                    width=border_w,
                )

        target_h = c_size * v_height_ratio
        scale = target_h / 41.0
        scaled_w = 30.0 * scale
        scaled_h = 41.0 * scale
        offset_x = (c_size - scaled_w) / 2.0
        offset_y = (c_size - scaled_h) / 2.0
        transformed_pts = [(offset_x + x * scale, offset_y + y * scale) for x, y in pts]
        draw.polygon(transformed_pts, fill=(255, 255, 255, 255))

        return img.resize((size, size), Image.Resampling.LANCZOS)

    # 3. Create favicon-16x16.png, favicon-32x32.png, favicon.png (64x64) and apple-touch-icon.png (180x180)
    im16 = render_raster_badge(16)
    im32 = render_raster_badge(32)
    im48 = render_raster_badge(48)
    fav_png = render_raster_badge(64)

    im16.save("public/assets/brand/favicon-16x16.png", format="PNG")
    im32.save("public/assets/brand/favicon-32x32.png", format="PNG")
    fav_png.save("public/assets/brand/favicon.png", format="PNG")
    print("Created public/assets/brand/favicon-16x16.png, favicon-32x32.png, favicon.png")

    apple_icon = render_raster_badge(180, v_height_ratio=110/180, solid_bg=True)
    apple_icon.save("public/assets/brand/apple-touch-icon.png", format="PNG")
    print("Created public/assets/brand/apple-touch-icon.png (180x180)")

    # 4. Multi-resolution classic BMP/DIB ICO (16x16, 32x32, 48x48) for universal Bing + browser compatibility
    im48.save(
        "public/favicon.ico",
        format="ICO",
        bitmap_format="bmp",
        append_images=[im16, im32],
        sizes=[(16, 16), (32, 32), (48, 48)],
    )
    im48.save(
        "app/favicon.ico",
        format="ICO",
        bitmap_format="bmp",
        append_images=[im16, im32],
        sizes=[(16, 16), (32, 32), (48, 48)],
    )
    print("Created BMP-encoded public/favicon.ico and app/favicon.ico")

    # Validate generated ICO header
    with open("public/favicon.ico", "rb") as f:
        data = f.read()
        reserved, ico_type, count = struct.unpack("<HHH", data[:6])
        print(f"Validated public/favicon.ico: {count} frames")
        for i in range(count):
            w, h, c, r, p, b, sz, off = struct.unpack("<BBBBHHII", data[6+i*16:6+(i+1)*16])
            print(f"  Frame {i}: {w}x{h}, {sz} bytes")

if __name__ == "__main__":
    create_icons()
