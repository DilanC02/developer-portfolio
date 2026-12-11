from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT_DIR = Path(__file__).resolve().parent.parent

OUTPUT_PATH = (
    ROOT_DIR / "public" / "images" / "social-preview.png"
)

WIDTH = 1200
HEIGHT = 630

BACKGROUND = "#080d17"
SURFACE = "#111b2d"
SURFACE_HOVER = "#19263b"
PRIMARY = "#60a5fa"
TEXT = "#f8fafc"
MUTED = "#94a3b8"
BORDER = "#263449"


def load_font(size: int, bold: bool = False):
    candidates = (
        [
            "C:/Windows/Fonts/segoeuib.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        ]
        if bold
        else [
            "C:/Windows/Fonts/segoeui.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        ]
    )

    for candidate in candidates:
        if Path(candidate).exists():
            return ImageFont.truetype(candidate, size)

    return ImageFont.load_default(size=size)


def generate_preview():
    image = Image.new(
        "RGB",
        (WIDTH, HEIGHT),
        BACKGROUND,
    )

    draw = ImageDraw.Draw(image)

    # Decorative grid
    for x in range(0, WIDTH, 80):
        draw.line(
            (x, 0, x, HEIGHT),
            fill="#152033",
            width=1,
        )

    for y in range(0, HEIGHT, 80):
        draw.line(
            (0, y, WIDTH, y),
            fill="#152033",
            width=1,
        )

    # Decorative circles
    for radius in (120, 160, 200):
        center_x = 1070
        center_y = 120

        draw.ellipse(
            (
                center_x - radius,
                center_y - radius,
                center_x + radius,
                center_y + radius,
            ),
            outline="#192f50",
            width=2,
        )

    # Brand
    draw.rounded_rectangle(
        (60, 60, 156, 156),
        radius=20,
        fill=SURFACE,
        outline=PRIMARY,
        width=2,
    )

    draw.text(
        (108, 108),
        "DC",
        font=load_font(40, bold=True),
        fill=PRIMARY,
        anchor="mm",
    )

    # Main content
    draw.text(
        (60, 185),
        "DEVELOPER PORTFOLIO",
        font=load_font(26, bold=True),
        fill=PRIMARY,
    )

    draw.text(
        (55, 235),
        "Dilan Calderón",
        font=load_font(88, bold=True),
        fill=TEXT,
    )

    draw.text(
        (60, 355),
        "Aspiring Software Developer",
        font=load_font(42),
        fill=MUTED,
    )

    # Technology tags
    technologies = [
        "Angular",
        "TypeScript",
        "Python",
        "GitHub",
    ]

    x = 60

    for technology in technologies:
        font = load_font(25, bold=True)

        text_width = draw.textlength(
            technology,
            font=font,
        )

        tag_width = int(text_width) + 50

        draw.rounded_rectangle(
            (x, 435, x + tag_width, 495),
            radius=12,
            fill=SURFACE_HOVER,
            outline=BORDER,
            width=2,
        )

        draw.text(
            (x + tag_width / 2, 465),
            technology,
            font=font,
            fill="#93c5fd",
            anchor="mm",
        )

        x += tag_width + 16

    # Footer
    draw.text(
        (60, 555),
        "Computer Science · ESPAM MFL · Ecuador",
        font=load_font(25),
        fill=MUTED,
    )

    draw.text(
        (1120, 560),
        "</>",
        font=load_font(60, bold=True),
        fill=PRIMARY,
        anchor="rm",
    )

    OUTPUT_PATH.parent.mkdir(
        parents=True,
        exist_ok=True,
    )

    image.save(
        OUTPUT_PATH,
        format="PNG",
        optimize=True,
    )

    print("=" * 55)
    print("SOCIAL PREVIEW GENERATOR")
    print("=" * 55)
    print(f"Output: {OUTPUT_PATH}")
    print(f"Dimensions: {WIDTH} x {HEIGHT}")
    print(f"Size: {OUTPUT_PATH.stat().st_size:,} bytes")
    print("Social preview generated successfully.")


if __name__ == "__main__":
    generate_preview()
