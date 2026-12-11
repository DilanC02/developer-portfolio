from pathlib import Path
from PIL import Image, ImageOps


ROOT_DIR = Path(__file__).resolve().parent.parent

SOURCE_DIR = ROOT_DIR / "assets-source" / "images"

OUTPUT_DIR = ROOT_DIR / "public" / "images"


IMAGE_CONFIGS = [
    {
        "name": "Avatar profesional",
        "source": SOURCE_DIR / "avatar.png",
        "destination": OUTPUT_DIR / "avatar.webp",
        "max_size": (720, 720),
        "quality": 85,
    },
    {
        "name": "Developer Portfolio",
        "source": (
            SOURCE_DIR
            / "projects"
            / "developer-portfolio.png"
        ),
        "destination": (
            OUTPUT_DIR
            / "projects"
            / "developer-portfolio.webp"
        ),
        "max_size": (1600, 1200),
        "quality": 88,
    },
]


def format_size(size):
    if size >= 1_000_000:
        return f"{size / 1_000_000:.2f} MB"

    return f"{size / 1000:.2f} kB"


def optimize_image(config):
    source = config["source"]
    destination = config["destination"]

    if not source.is_file():
        raise FileNotFoundError(
            f"Imagen no encontrada: {source}"
        )

    destination.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    original_size = source.stat().st_size

    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original)

        original_dimensions = image.size

        has_transparency = (
            "A" in image.getbands()
            or "transparency" in image.info
        )

        image = image.convert(
            "RGBA" if has_transparency else "RGB"
        )

        image.thumbnail(
            config["max_size"],
            Image.Resampling.LANCZOS
        )

        optimized_dimensions = image.size

        image.save(
            destination,
            format="WEBP",
            quality=config["quality"],
            method=6,
            lossless=False
        )

    optimized_size = destination.stat().st_size

    reduction = (
        (original_size - optimized_size)
        / original_size
    ) * 100

    print()
    print("-" * 60)
    print(config["name"])
    print("-" * 60)

    print(f"Origen: {source.relative_to(ROOT_DIR)}")

    print(
        f"Destino: "
        f"{destination.relative_to(ROOT_DIR)}"
    )

    print(
        "Resolucion original: "
        f"{original_dimensions[0]} x "
        f"{original_dimensions[1]}"
    )

    print(
        "Resolucion optimizada: "
        f"{optimized_dimensions[0]} x "
        f"{optimized_dimensions[1]}"
    )

    print(
        f"Peso original: "
        f"{format_size(original_size)}"
    )

    print(
        f"Peso optimizado: "
        f"{format_size(optimized_size)}"
    )

    print(f"Calidad WebP: {config['quality']}")

    print(f"Reduccion: {reduction:.2f}%")

    return original_size, optimized_size


def main():
    print("=" * 60)
    print("DEVELOPER PORTFOLIO - IMAGE OPTIMIZER")
    print("=" * 60)

    total_original = 0
    total_optimized = 0

    successful = 0
    failed = 0

    for config in IMAGE_CONFIGS:
        try:
            original, optimized = optimize_image(
                config
            )

            total_original += original
            total_optimized += optimized

            successful += 1

        except Exception as error:
            failed += 1

            print()
            print(
                f"Error en {config['name']}: "
                f"{error}"
            )

    print()
    print("=" * 60)
    print("RESUMEN DE OPTIMIZACION")
    print("=" * 60)

    print(f"Imagenes optimizadas: {successful}")
    print(f"Errores: {failed}")

    print(
        f"Peso original total: "
        f"{format_size(total_original)}"
    )

    print(
        f"Peso optimizado total: "
        f"{format_size(total_optimized)}"
    )

    if total_original > 0:
        saved = total_original - total_optimized

        reduction = (
            saved / total_original
        ) * 100

        print(
            f"Espacio ahorrado: "
            f"{format_size(saved)}"
        )

        print(
            f"Reduccion total: "
            f"{reduction:.2f}%"
        )

    print()
    print("Originales: assets-source/images")
    print("Optimizadas: public/images")
    print("=" * 60)

    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
