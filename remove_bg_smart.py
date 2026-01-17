from PIL import Image
import sys
import os

def remove_background(input_path, output_path, tolerance=30):
    try:
        print(f"Processing {input_path}...")
        img = Image.open(input_path).convert("RGBA")
        datas = img.getdata()
        
        # Sample background color from top-left corner
        bg_color = datas[0]
        bg_r, bg_g, bg_b, _ = bg_color
        print(f"Detected background color: RGB({bg_r}, {bg_g}, {bg_b})")

        new_data = []
        for item in datas:
            # Check Euclidean distance or simple absolute difference
            r, g, b, a = item
            if (abs(r - bg_r) < tolerance and 
                abs(g - bg_g) < tolerance and 
                abs(b - bg_b) < tolerance):
                new_data.append((255, 255, 255, 0)) # Transparent
            else:
                new_data.append(item)

        img.putdata(new_data)
        img.save(output_path, "PNG")
        print(f"Successfully saved to {output_path}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    if len(sys.argv) > 2:
        input_file = sys.argv[1]
        output_file = sys.argv[2]
        remove_background(input_file, output_file, tolerance=40)
    else:
        # Default fallback
        remove_background('public/header-logo-v2.png', 'public/header-logo-v2.png', tolerance=40)
