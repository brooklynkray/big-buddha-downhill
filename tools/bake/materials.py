"""Packs the scanned CC0 materials for the game: ground layers stacked into tall sheets, the rest as single tiles."""
import cv2, numpy as np, sys
src, out = sys.argv[1:3]
def rd(t, k): return cv2.imread(f'{src}/tex/{t}/{k}.jpg').astype(np.float32)
def level(im, target, sat=1.0):
    """Even out big light/dark blotches (they give away the tiling) and set the average colour (sRGB, r g b)."""
    h = im.shape[0]; w = cv2.copyMakeBorder(im, h//2, h//2, h//2, h//2, cv2.BORDER_WRAP); lo = cv2.GaussianBlur(w, (0, 0), h / 9)[h//2:h//2+h, h//2:h//2+h]
    im = im * (.35 + .65 * im.mean((0, 1)) / np.maximum(lo, 1))
    g = im.mean(2, keepdims=True); im = g + (im - g) * sat
    return np.clip(im * (np.array(target[::-1], np.float32) / np.maximum(im.mean((0, 1)), 1)), 0, 255)
def nr(t, S):
    """normal x,y in r,g and roughness in b"""
    n = cv2.resize(rd(t, 'nor_gl'), (S, S), interpolation=cv2.INTER_AREA); ro = cv2.resize(rd(t, 'Rough'), (S, S), interpolation=cv2.INTER_AREA)
    return np.dstack([ro[..., 0], n[..., 1], n[..., 2]])
def w(name, im, q=84): cv2.imwrite(f'{out}/{name}.webp', np.clip(im, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q])
S = 512
ground = [('forest_leaves_03', (78, 70, 48), 1.1), ('leafy_grass', (98, 116, 52), 1.15), ('red_dirt_mud_01', (160, 98, 62), .95), ('concrete_floor_worn_001', (164, 158, 148), 1.), ('brown_mud_leaves_01', (104, 92, 58), 1.1)]
w('ground', np.vstack([level(cv2.resize(rd(t, 'Diffuse'), (S, S), interpolation=cv2.INTER_AREA), c, s) for t, c, s in ground]))
w('ground-n', np.vstack([nr(t, S) for t, _, _ in ground]), 88)
for name, t, c, s, sz in [('asphalt', 'asphalt_02', (104, 102, 99), .7, 1024), ('plaster', 'white_plaster_02', (222, 219, 212), .6, 512), ('tiles', 'clay_roof_tiles_02', (176, 88, 52), .95, 512), ('metal', 'worn_corrugated_iron', (200, 200, 200), .5, 512),
                          ('thatch', 'reed_roof_03', (140, 116, 78), .9, 512), ('palmbark', 'palm_tree_bark', (134, 122, 106), .7, 256), ('bark', 'bark_brown_02', (112, 98, 80), .8, 512), ('wood', 'weathered_brown_planks', (136, 104, 76), .95, 512),
                          ('rock', 'rock_wall_09', (118, 106, 92), .8, 512), ('concrete', 'concrete_floor_worn_001', (176, 172, 164), .8, 512)]:
    w(name, level(cv2.resize(rd(t, 'Diffuse'), (sz, sz), interpolation=cv2.INTER_AREA), c, s)); w(name + '-n', nr(t, sz), 88)
