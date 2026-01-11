from PIL import Image
import numpy as np

try:
    img = Image.open('public/logo.png').convert('RGBA')
    data = np.array(img)
    
    # Unpack data
    r, g, b, a = data.T
    
    # Identify black pixels (allowing small variance for compression artifacts)
    # Threshold < 20 for very dark/black
    black_areas = (r < 25) & (g < 25) & (b < 25)
    
    # Set alpha to 0 for those pixels
    data[..., 3][black_areas.T] = 0
    
    im2 = Image.fromarray(data)
    im2.save('public/logo.png')
    print("Successfully removed background")
except Exception as e:
    print(f"Error: {e}")
