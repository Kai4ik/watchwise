# Creating Extension Icons

The extension requires PNG icons at the following sizes:
- 16x16 pixels
- 32x32 pixels
- 48x48 pixels
- 128x128 pixels

## Option 1: Use an Online Tool
1. Create or find an icon image
2. Use an online tool like https://www.favicon-generator.org/ or https://www.icoconverter.com/
3. Generate PNG files at the required sizes
4. Save them as:
   - `icon-16.png`
   - `icon-32.png`
   - `icon-48.png`
   - `icon-128.png`
5. Place them in this `src/assets/` directory

## Option 2: Use ImageMagick
If you have ImageMagick installed, you can convert a single icon:
```bash
convert your-icon.png -resize 16x16 icon-16.png
convert your-icon.png -resize 32x32 icon-32.png
convert your-icon.png -resize 48x48 icon-48.png
convert your-icon.png -resize 128x128 icon-128.png
```

## Temporary Solution
For development, you can comment out the icon paths in `manifest.json` temporarily.

