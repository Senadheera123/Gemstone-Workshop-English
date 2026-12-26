# Lighting and rendering

The workshop uses studio environments selected by material, cut and page. The same recipe can look different on a pale card and in the dark catalog. Camera pose, surrounding light and reflected panels affect the image.

## Exposure

The renderer uses Khronos PBR Neutral tone mapping. The following gains are relative to the standard studio.

| Studio | Gain | Use |
| --- | ---: | --- |
| SOFT, BOX, BOOK | 1.00 | General lighting |
| STEPT | 1.40 | Step cuts in the catalog |
| STEP | 1.12 | Step cuts in the viewer |
| ring, fill | 1.50 | Cabochons |
| SIDE | 1.60 | Labradorite and spectrolite |
| DIM | 2.00 | Dark studio for colored periwinkle cuts |

## Optical effects

Faceted stones trace refraction, internal reflection and Fresnel reflection. Absorption accumulates along the path through the material. Dispersion separates wavelengths. Strong birefringence uses two rays with a uniaxial approximation. The simulation omits polarization coupling.

Cabochons use curved surfaces, internal scattering and reflections from the base. A polished white backing can make clear quartz look white. Pearls use a separate nacre model.

## Quality and performance

The studio separates surface highlights from light transmitted through a stone. Bloom is driven by the brightest color channel. Regular views use a restrained lens-scatter effect. UV mode uses a stronger glare response.

Dragging temporarily reduces resolution. A stationary loose stone accumulates eight frames. The catalog uses sixteen on desktop and eight for touch interaction. Once accumulation finishes, the renderer can stop until the view changes.

See [studio.js](../web/studio.js), [cabochon.js](../web/cabochon.js) and [the component guide](element.md).

[Detailed original notes in Chinese](https://github.com/Eridanus-Multiverse/Gemstone-Workshop/blob/98a68d61e759b1ff847ff0c8f266919c8b94d64c/docs/studio.md)
