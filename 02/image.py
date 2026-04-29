from PIL import Image

# Шлях до твого зображення
img_path = "your_image.png"  # ← заміни на свою назву файлу
img = Image.open(img_path)

# Повернути на 90° за годинниковою стрілкою
img_rotated = img.rotate(-90, expand=True)

# Цільова роздільна здатність
target_width, target_height = 1920, 1080

# Масштабування з обрізанням по центру (cover)
img_ratio = img_rotated.width / img_rotated.height
target_ratio = target_width / target_height

if img_ratio > target_ratio:
    new_height = target_height
    new_width = int(new_height * img_ratio)
else:
    new_width = target_width
    new_height = int(new_width / img_ratio)

img_resized = img_rotated.resize((new_width, new_height), Image.LANCZOS)

# Центрування і обрізка
left = (new_width - target_width) // 2
top = (new_height - target_height) // 2
right = left + target_width
bottom = top + target_height

img_final = img_resized.crop((left, top, right, bottom))

# Збереження
img_final.save("wallpaper_1920x1080.png", quality=95)

print("Готово! Збережено як wallpaper_1920x1080.png")
