"""Generate PWA icons as simple gradient circle PNGs without external dependencies."""
import struct, zlib, os

def create_png(width, height, output_path):
    """Create a PNG with a purple-teal gradient circle on dark background."""
    # Build pixel data (RGBA rows, each row prefixed with filter byte 0)
    raw = b''
    cx, cy, r = width // 2, height // 2, min(width, height) // 2 - 4

    for y in range(height):
        raw += b'\x00'  # filter: none
        for x in range(width):
            dx, dy = x - cx, y - cy
            dist = (dx*dx + dy*dy) ** 0.5

            if dist <= r:
                # Gradient from purple (top-left) to teal (bottom-right)
                t = (x / width + y / height) / 2  # 0..1
                red = int(108 + t * (0 - 108))      # 108 -> 0
                green = int(92 + t * (206 - 92))     # 92 -> 206
                blue = int(231 + t * (201 - 231))    # 231 -> 201
                alpha = 255
            elif dist <= r + 2:
                # Anti-alias edge
                fade = r + 2 - dist
                t = (x / width + y / height) / 2
                red = int(108 + t * (0 - 108))
                green = int(92 + t * (206 - 92))
                blue = int(231 + t * (201 - 231))
                alpha = int(255 * max(0, fade / 2))
            else:
                red, green, blue = 15, 15, 35  # background
                alpha = 255

            raw += struct.pack('BBBB', red, green, blue, alpha)

    # Compress with zlib
    def chunk(chunk_type, data):
        c = chunk_type + data
        return struct.pack('>I', len(data)) + c + struct.pack('>I', zlib.crc32(c) & 0xFFFFFFFF)

    ihdr = struct.pack('>IIBBBBB', width, height, 8, 6, 0, 0, 0)  # 8-bit RGBA
    compressed = zlib.compress(raw)

    with open(output_path, 'wb') as f:
        f.write(b'\x89PNG\r\n\x1a\n')
        f.write(chunk(b'IHDR', ihdr))
        f.write(chunk(b'IDAT', compressed))
        f.write(chunk(b'IEND', b''))

    print(f'  Created {output_path} ({width}x{height})')

# Generate all required sizes
sizes = [72, 96, 128, 144, 152, 192, 384, 512]
icons_dir = os.path.join(os.path.dirname(__file__), 'icons')
os.makedirs(icons_dir, exist_ok=True)

for size in sizes:
    path = os.path.join(icons_dir, f'icon-{size}.png')
    create_png(size, size, path)

print(f'\nDone! Generated {len(sizes)} PNG icons in {icons_dir}')
