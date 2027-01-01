"""
Monta la letra de los símbolos del grimorio, «ElNotas Simbolos», a partir de los
dibujos de glifos.py: cada trazo, de un grosor (o del fino) con las puntas rectas y las
esquinas en ángulo (el estilo «Anguloso» de la maqueta); los rellenos y los huecos,
unidos y restados en su orden hasta dejar una sola silueta por símbolo. Escribe assets/letras/ElNotasSimbolos.woff2 y, al lado de este
programa, codigos.json con los códigos que llevan las dos letras.

Monta también assets/letras/ElNotasImagenes.woff2: las imágenes de imagenes/, en color, como los
emojis (una tabla sbix), cada una en su código de la zona de uso privado.

Se lanza desde la raíz del repo: python3 tools/letra-simbolos/montar.py
Necesita fonttools, brotli, skia-pathops y Pillow; la app no.
"""

import io
import os
import sys
import xml.etree.ElementTree as ET

import pathops
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.misc.timeTools import timestampFromString
from fontTools.svgLib.path import parse_path
from fontTools.ttLib.tables._s_b_i_x import table__s_b_i_x
from fontTools.ttLib.tables.sbixGlyph import Glyph as GlifoSbix
from fontTools.ttLib.tables.sbixStrike import Strike
from PIL import Image

# Sin dejar __pycache__ junto a los dibujos.
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glifos import GLIFOS  # noqa: E402

AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA = "assets/letras/ElNotasSimbolos.woff2"
CODIGOS = os.path.join(AQUI, "codigos.json")
SALIDA_IMAGENES = "assets/letras/ElNotasImagenes.woff2"
IMAGENES = os.path.join(AQUI, "imagenes")

FAMILIA = "ElNotas Simbolos"
FECHA = timestampFromString("Wed Dec  2 00:00:00 2026")
SELECTOR_DE_TEXTO = 0xFE0E

# Los grosores de la maqueta: el de los trazos y de «r», y el fino de «f», «m», «h» y «k».
BORDE_GRUESO = 1.9
BORDE_FINO = 0.7

# Las imágenes, en el orden de su código, desde U+E001: el uroboros, de la otra letra, va en U+E000.
CLAVES_IMAGENES = ["calavera", "granada", "florRosa", "florNaranja", "fresas", "pez", "angel", "seta", "nabo", "mandragora"]
PRIMERA_IMAGEN = 0xE001
# Cada imagen, de 2,5 eme de alto, con aire a los lados y bajada 0,925 eme: centrada con la letra.
ESTAMPA = 64
ALTO_IMAGEN = 160
AIRE_IMAGEN = 5
BAJADA_IMAGEN = 0.925

# La caja de 24 ocupa un eme, y cae 0,14 eme bajo la línea base, como `svg.s` en la maqueta.
EME = 1000
CAJA = 24
BAJO_LA_BASE = 0.14
# Las medidas de línea, las de IM Fell (1854 y -744 sobre 2048): la línea no crece.
ASCENSO = round(1854 / 2048 * EME)
DESCENSO = round(-744 / 2048 * EME)


def camino(elemento):
    """El elemento SVG como camino de pathops, en las coordenadas de la caja."""
    p = pathops.Path()
    etiqueta = elemento.tag
    if etiqueta == "path":
        parse_path(elemento.get("d"), p.getPen())
        return p
    cx = float(elemento.get("cx"))
    cy = float(elemento.get("cy"))
    if etiqueta == "circle":
        rx = ry = float(elemento.get("r"))
    elif etiqueta == "ellipse":
        rx = float(elemento.get("rx"))
        ry = float(elemento.get("ry"))
    else:
        raise ValueError(f"Elemento SVG que no se sabe montar: <{etiqueta}>")
    d = f"M{cx - rx} {cy}A{rx} {ry} 0 1 0 {cx + rx} {cy}A{rx} {ry} 0 1 0 {cx - rx} {cy}Z"
    parse_path(d, p.getPen())
    return p


def trazado(p, ancho):
    """El contorno de un trazo de ese ancho, con las puntas rectas y las esquinas en inglete, como la maqueta."""
    t = pathops.Path()
    p.draw(t.getPen())
    t.stroke(ancho, pathops.LineCap.BUTT_CAP, pathops.LineJoin.MITER_JOIN, 6)
    return t


def unir(a, b):
    return pathops.op(a, b, pathops.PathOp.UNION)


def restar(a, b):
    return pathops.op(a, b, pathops.PathOp.DIFFERENCE)


def relleno(p):
    """El interior del camino, con la regla de relleno de SVG (no cero)."""
    r = pathops.Path()
    p.draw(r.getPen())
    r.fillType = pathops.FillType.WINDING
    return pathops.simplify(r)


def silueta(svg):
    """La silueta de un símbolo: cada elemento, sumado o restado en el orden en que lo pinta la maqueta."""
    forma = pathops.Path()
    for e in ET.fromstring(f"<g>{svg}</g>"):
        clase = e.get("class")
        p = camino(e)
        if clase is None:
            forma = unir(forma, trazado(p, BORDE_GRUESO))
        elif clase == "f":
            forma = unir(forma, trazado(p, BORDE_FINO))
        elif clase == "r":
            forma = unir(forma, unir(relleno(p), trazado(p, BORDE_GRUESO)))
        elif clase == "m":
            forma = unir(forma, unir(relleno(p), trazado(p, BORDE_FINO)))
        elif clase == "h":
            forma = unir(restar(forma, relleno(p)), trazado(p, BORDE_FINO))
        elif clase == "o":
            forma = restar(forma, relleno(p))
        elif clase == "k":
            borde = trazado(p, BORDE_FINO)
            forma = unir(restar(forma, unir(relleno(p), borde)), restar(relleno(p), borde))
        else:
            raise ValueError(f"Clase que no se sabe montar: «{clase}»")
    return forma


def glifo(forma):
    """La silueta, pasada a la letra: escalada, con la y hacia arriba y en curvas cuadráticas."""
    escala = EME / CAJA
    base = BAJO_LA_BASE * EME
    girada = pathops.Path()
    forma.draw(TransformPen(girada.getPen(), (escala, 0, 0, -escala, 0, EME - base)))
    limpia = pathops.Path()
    pathops.union([girada], limpia.getPen(), clockwise=True)
    grabado = RecordingPen()
    limpia.draw(grabado)
    tt = TTGlyphPen(None)
    destino = Cu2QuPen(tt, max_err=1, reverse_direction=False)
    for orden, puntos in grabado.value:
        # Un contorno sólo de curvas cuadráticas, sin punto de partida: se le pone el que
        # queda implícito, a medio camino entre el último punto de control y el primero.
        if orden == "qCurveTo" and puntos[-1] is None:
            fuera = puntos[:-1]
            inicio = ((fuera[-1][0] + fuera[0][0]) / 2, (fuera[-1][1] + fuera[0][1]) / 2)
            destino.moveTo(inicio)
            destino.qCurveTo(*fuera, inicio)
        else:
            getattr(destino, orden)(*puntos)
    return tt.glyph()


def guardar(fb, salida):
    """La letra, en woff2 y con fechas fijas: montar dos veces sin tocar nada da el mismo fichero."""
    fb.font["head"].created = FECHA
    fb.font["head"].modified = FECHA
    fb.font.recalcTimestamp = False
    fb.font.flavor = "woff2"
    fb.save(salida)


def nombrar(fb, nombre_completo, ps, licencia):
    """Los nombres de la letra: las dos, de la misma familia; cada una, con su nombre completo."""
    fb.setupNameTable(
        {
            "familyName": FAMILIA,
            "styleName": "Regular",
            "uniqueFontIdentifier": nombre_completo,
            "fullName": nombre_completo,
            "psName": ps,
            "version": "Version 1.000",
            **licencia,
        }
    )


def medir(fb):
    """Las medidas de línea, las de IM Fell: la línea no crece."""
    fb.setupHorizontalHeader(ascent=ASCENSO, descent=DESCENSO)
    fb.setupOS2(
        sTypoAscender=ASCENSO,
        sTypoDescender=DESCENSO,
        sTypoLineGap=0,
        usWinAscent=ASCENSO,
        usWinDescent=-DESCENSO,
        fsType=0,
        fsSelection=0x40,
    )


def imagen(clave):
    """La imagen como PNG de ALTO_IMAGEN de alto, centrada con aire a los lados, y su ancho en la letra."""
    im = Image.open(os.path.join(IMAGENES, f"{clave}.png")).convert("RGBA")
    im = im.crop(im.getbbox())
    alto = ALTO_IMAGEN - 4
    im = im.resize((max(1, round(im.width * alto / im.height)), alto), Image.LANCZOS)
    lienzo = Image.new("RGBA", (im.width + 2 * AIRE_IMAGEN, ALTO_IMAGEN), (0, 0, 0, 0))
    lienzo.paste(im, (AIRE_IMAGEN, (ALTO_IMAGEN - im.height) // 2))
    datos = io.BytesIO()
    lienzo.save(datos, "PNG", optimize=True)
    return datos.getvalue(), round(lienzo.width * EME / ESTAMPA)


def montar_imagenes():
    """La letra de las imágenes: glifos vacíos con el ancho de cada una y su PNG en la tabla sbix."""
    nombres = [".notdef"] + CLAVES_IMAGENES
    # El navegador rechaza una letra sin ningún contorno: el de .notdef, una caja.
    pluma = TTGlyphPen(None)
    pluma.moveTo((50, 0))
    pluma.lineTo((50, 700))
    pluma.lineTo((450, 700))
    pluma.lineTo((450, 0))
    pluma.closePath()
    glifos = {".notdef": pluma.glyph()}
    anchos = {".notdef": (EME // 2, 50)}
    pngs = {}
    for clave in CLAVES_IMAGENES:
        pngs[clave], ancho = imagen(clave)
        glifos[clave] = TTGlyphPen(None).glyph()
        anchos[clave] = (ancho, 0)

    fb = FontBuilder(EME, isTTF=True)
    fb.setupGlyphOrder(nombres)
    fb.setupCharacterMap({PRIMERA_IMAGEN + i: clave for i, clave in enumerate(CLAVES_IMAGENES)})
    fb.setupGlyf(glifos)
    fb.setupHorizontalMetrics(anchos)
    # Sin licencia escrita: la de las imágenes, sin decidir.
    nombrar(fb, f"{FAMILIA} Imagenes", "ElNotasSimbolos-Imagenes", {})
    medir(fb)
    fb.setupPost()
    estampa = Strike(ppem=ESTAMPA, resolution=72)
    estampa.glyphs = {
        clave: GlifoSbix(
            glyphName=clave,
            graphicType="png ",
            imageData=pngs[clave],
            originOffsetX=0,
            originOffsetY=-round(BAJADA_IMAGEN * ESTAMPA),
        )
        for clave in CLAVES_IMAGENES
    }
    sbix = table__s_b_i_x()
    sbix.strikes = {ESTAMPA: estampa}
    fb.font["sbix"] = sbix
    guardar(fb, SALIDA_IMAGENES)
    return [PRIMERA_IMAGEN + i for i in range(len(CLAVES_IMAGENES))]


def main():
    nombres = [".notdef", "uniFE0E"]
    glifos = {".notdef": TTGlyphPen(None).glyph(), "uniFE0E": TTGlyphPen(None).glyph()}
    anchos = {".notdef": (EME // 2, 0), "uniFE0E": (0, 0)}
    cmap = {SELECTOR_DE_TEXTO: "uniFE0E"}
    for codigo, svg in GLIFOS:
        nombre = f"u{codigo:04X}" if codigo > 0xFFFF else f"uni{codigo:04X}"
        g = glifo(silueta(svg))
        nombres.append(nombre)
        glifos[nombre] = g
        g.recalcBounds(None)
        anchos[nombre] = (EME, getattr(g, "xMin", 0))
        cmap[codigo] = nombre

    fb = FontBuilder(EME, isTTF=True)
    fb.setupGlyphOrder(nombres)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glifos)
    fb.setupHorizontalMetrics(anchos)
    nombrar(
        fb,
        f"{FAMILIA} Regular",
        "ElNotasSimbolos-Regular",
        {
            "licenseDescription": "This Font Software is licensed under the SIL Open Font License, Version 1.1.",
            "licenseInfoURL": "https://openfontlicense.org",
        },
    )
    medir(fb)
    fb.setupPost()
    guardar(fb, SALIDA)

    with open(CODIGOS, "w", encoding="utf-8") as f:
        f.write(json_como_prettier(sorted([*cmap, *montar_imagenes()])))


def json_como_prettier(numeros, ancho=120):
    """La lista, escrita como la deja Prettier (a 120): números seguidos, partidos por líneas."""
    lineas = []
    actual = ""
    for i, n in enumerate(numeros):
        trozo = f"{n}," if i < len(numeros) - 1 else f"{n}"
        propuesta = trozo if actual == "" else f"{actual} {trozo}"
        if actual != "" and len("  " + propuesta) > ancho:
            lineas.append(actual)
            actual = trozo
        else:
            actual = propuesta
    lineas.append(actual)
    return "[\n" + "".join(f"  {l}\n" for l in lineas) + "]\n"


if __name__ == "__main__":
    main()
