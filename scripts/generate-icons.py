from pathlib import Path
import json
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
source = Image.open(ROOT / 'app/assets/clipmcp-icon.png').convert('RGBA')
# Make the play cutout legible at launcher sizes while keeping the generated artwork.
mask = Image.new('L', source.size, 0)
ImageDraw.Draw(mask).polygon([(452, 394), (626, 501), (452, 608)], fill=210)
mask = mask.filter(ImageFilter.GaussianBlur(3))
layer = Image.new('RGBA', source.size)
for y in range(375, 630):
    t = (y - 375) / 255
    color = (int(64 + 75*t), int(219 - 95*t), 255, 255)
    ImageDraw.Draw(layer).line((430, y, 650, y), fill=color)
layer.putalpha(mask)
source = Image.alpha_composite(source, layer)
source = source.crop((105, 105, 919, 919))
for density, size in {'mdpi':48,'hdpi':72,'xhdpi':96,'xxhdpi':144,'xxxhdpi':192}.items():
    directory = ROOT / f'app/android/app/src/main/res/mipmap-{density}'
    directory.mkdir(parents=True, exist_ok=True)
    icon = source.resize((size,size), Image.Resampling.LANCZOS)
    icon.save(directory/'ic_launcher.png', optimize=True)
    icon.save(directory/'ic_launcher_round.png', optimize=True)
# iOS asset catalog: iPhone and App Store artwork, all in RGB without transparency.
ios = ROOT / 'app/ios/ClipForge/Images.xcassets/AppIcon.appiconset'
ios.mkdir(parents=True, exist_ok=True)
images = []
for idiom, size, scale in [('iphone',20,2),('iphone',20,3),('iphone',29,2),('iphone',29,3),('iphone',40,2),('iphone',40,3),('iphone',60,2),('iphone',60,3),('ios-marketing',1024,1)]:
    filename = f'icon-{size}@{scale}x.png'
    source.resize((size*scale,size*scale), Image.Resampling.LANCZOS).convert('RGB').save(ios/filename, optimize=True)
    images.append({'filename':filename,'idiom':idiom,'scale':f'{scale}x','size':f'{size}x{size}'})
(ios/'Contents.json').write_text(json.dumps({'images':images,'info':{'author':'xcode','version':1}}, indent=2)+'\n')
print('ClipMcp Android and iOS launcher icons generated.')
