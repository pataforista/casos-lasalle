#!/usr/bin/env python3
"""
make_patient_variants.py — deriva pacientes nuevos de los que ya existen.

Con tres hojas (joven, anciana, hombre adulto) una mujer de 34 años salía como
anciana o como hombre. Aquí se generan, con las mismas 10 poses:

    pac4_out.png  mujer adulta    pac1 con melena y paleta verde
    pac5_out.png  hombre mayor    pac3 con canas y paleta malva

Después hay que normalizarlas:
    python3 tools/make_patient_variants.py && python3 tools/normalize_sprites.py

REQUISITOS: pip install pillow numpy
"""

import os

import numpy as np
from PIL import Image

DIR = "assets/sprites"
BLOCK = 8                 # lado de un píxel lógico en las hojas *_out.png
COLS, ROWS = 5, 2


def gradient(stops):
    """Paleta luminancia -> color, interpolada entre paradas (lum, rgb)."""
    xs = [s[0] for s in stops]
    return lambda lum: np.stack(
        [np.interp(lum, xs, [s[1][k] for s in stops]) for k in range(3)], axis=-1)


SKIN = gradient([(0, (14, 10, 20)), (70, (92, 48, 52)), (130, (184, 110, 92)),
                 (190, (236, 172, 140)), (255, (255, 226, 200))])
GREEN = gradient([(0, (6, 14, 16)), (90, (16, 84, 80)), (150, (40, 160, 132)),
                  (200, (110, 214, 170)), (255, (220, 255, 236))])
BROWN = gradient([(0, (14, 8, 14)), (90, (74, 36, 44)), (150, (128, 66, 60)),
                  (255, (190, 120, 96))])
MAUVE = gradient([(0, (14, 10, 22)), (90, (74, 62, 110)), (150, (126, 112, 168)),
                  (200, (168, 156, 204)), (255, (226, 218, 244))])
GREY = gradient([(0, (30, 28, 40)), (80, (150, 150, 166)), (150, (214, 214, 226)),
                 (255, (250, 250, 255))])


def cells(sheet):
    a = np.array(Image.open(os.path.join(DIR, sheet)).convert("RGBA"))
    ch, cw = a.shape[0] // ROWS, a.shape[1] / COLS
    for i in range(COLS * ROWS):
        r, c = divmod(i, COLS)
        x = int(c * cw)
        cell = a[r * ch:(r + 1) * ch, x:x + int(cw)]
        logical = cell[BLOCK // 2::BLOCK, 3::BLOCK].copy()
        logical[..., 3] = np.where(logical[..., 3] < 128, 0, 255)
        logical[0], logical[-1] = 0, logical[-2]       # línea de marco
        logical[:, 0], logical[:, -1] = 0, 0
        yield i, logical


def head(cell):
    """(fila de la coronilla, x izquierda, x derecha) del cráneo."""
    mask = cell[..., 3] > 0
    cols = np.arange(mask.shape[1])
    runs = {}
    for y in range(mask.shape[0]):
        best = (0, 0)
        start = None
        for x in list(cols) + [None]:
            on = x is not None and mask[y, x]
            if on and start is None:
                start = x
            elif not on and start is not None:
                end = x if x is not None else mask.shape[1]
                if end - start > best[1] - best[0]:
                    best = (start, end)
                start = None
        runs[y] = best
    top = next(y for y in runs if runs[y][1] - runs[y][0] >= 6)
    band = [runs[y] for y in range(top + 3, top + 8)]
    return top, int(np.median([b[0] for b in band])), int(np.median([b[1] for b in band])) - 1


def lum(px):
    return px[..., :3].astype(float).max(axis=-1) * 0.5 + px[..., :3].astype(float).mean(axis=-1) * 0.5


def write(name, frames):
    h, w = 656, 1632
    out = np.zeros((h, w, 4), np.uint8)
    for i, cell in frames:
        r, c = divmod(i, COLS)
        big = cell.repeat(BLOCK, 0).repeat(BLOCK, 1)
        x = int(c * w / COLS)
        cw = min(big.shape[1], w - x, int(w / COLS))
        out[r * 328:(r + 1) * 328, x:x + cw] = big[:328, :cw]
    Image.fromarray(out).save(os.path.join(DIR, name), optimize=True)
    print(name)


def woman(cell):
    top, xl, xr = head(cell)
    yy, xx = np.mgrid[0:cell.shape[0], 0:cell.shape[1]]
    L = lum(cell)
    pink = cell[..., 0].astype(int) - cell[..., 1]           # saturación
    solid = cell[..., 3] > 0
    is_skin = solid & (pink < 78) & (L > 170)
    is_hair = solid & ~is_skin & (yy < top + 9) & (xx >= xl - 1) & (xx <= xr + 1)
    # El flequillo de pac1 baja por la sien izquierda.
    is_hair |= solid & ~is_skin & (yy < top + 14) & (xx >= xl - 1) & (xx <= xl + 3)
    in_face = solid & (yy >= top + 6) & (yy < top + 21) & (xx > xl) & (xx < xr)
    out = cell.copy()
    out[..., :3] = GREEN(L)
    out[is_skin | in_face, :3] = SKIN(L)[is_skin | in_face]
    out[is_hair, :3] = BROWN(L)[is_hair]
    # Melena: cae por detrás, así que sólo pinta donde no había personaje.
    for y in range(top + 5, top + 25):
        t = y - top
        flare = 1 if t < 9 else 2
        for x in (*range(xl - flare, xl + 5), *range(xr - 4, xr + flare + 1)):
            if solid[y, x] and L[y, x] > 60:
                continue
            edge = x in (xl - flare, xr + flare) or t == 24
            out[y, x] = (*((24, 12, 20) if edge else (104, 52, 54) if (x + t // 3) % 3 else (132, 70, 62)), 255)
    return out


def old_man(cell):
    top, xl, xr = head(cell)
    yy, xx = np.mgrid[0:cell.shape[0], 0:cell.shape[1]]
    L = lum(cell)
    solid = cell[..., 3] > 0
    c = cell.astype(int)
    is_hair = solid & (c[..., 2] - c[..., 0] > 55) & (L > 30) & (L < 150) & (yy < top + 11) \
        & ((xx <= xl + 3) | (yy < top + 5)) & (xx >= xl - 1) & (xx <= xr + 1)
    in_face = solid & (yy >= top + 3) & (yy < top + 21) & (xx >= xl) & (xx <= xr)
    # Brazos y manos: más claros que la playera en la hoja original.
    is_skin = solid & (c[..., 2] > 222) & (yy >= top + 21)
    out = cell.copy()
    out[..., :3] = MAUVE(L)
    out[in_face, :3] = SKIN(L)[in_face]
    out[is_skin, :3] = SKIN(L)[is_skin]
    out[is_hair, :3] = GREY(L)[is_hair]
    return out


if __name__ == "__main__":
    write("pac4_out.png", [(i, woman(c)) for i, c in cells("pac1_out.png")])
    write("pac5_out.png", [(i, old_man(c)) for i, c in cells("pac3_out.png")])
