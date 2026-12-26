# Gemstone Workshop · English edition

Cut a gemstone, watch a flower open or make a two-sided keepsake card. This is an English adaptation of [Gemstone Workshop by Eridanus-Multiverse](https://github.com/Eridanus-Multiverse/Gemstone-Workshop). The original renderer uses Three.js and WebGL2.

[Original Chinese README](README.zh.md) · [Recipe guide for AI](web/llms.txt) · [Change history in Chinese](CHANGELOG.md)

## Run locally

```sh
git clone https://github.com/Senadheera123/Gemstone-Workshop-English.git
cd Gemstone-Workshop-English
python3 -m http.server 8000 --bind 127.0.0.1 --directory web
```

Open [the workshop](http://127.0.0.1:8000/) in a recent browser with WebGL2, import maps and JSON import attributes. The static site needs no build step. Serve the web directory over HTTP so modules can load.

| Page | What to try |
| --- | --- |
| [Gems](http://127.0.0.1:8000/book.html) | Search by name, choose a stone and adjust cut, treatment, color, size and inclusions. |
| [Loose stone](http://127.0.0.1:8000/stone.html?r=Tanzanite%2C%20Periwinkle%2C%206.26%20mm) | Drag to inspect the facets. Double-click to reset. Copy a recipe or export PNG and GLB. |
| [Flowers](http://127.0.0.1:8000/flowers.html) | Choose one of twelve designs across eleven flowers. Change the petals and tap to open or close the bloom. |
| [Tray](http://127.0.0.1:8000/tray.html) | Compare twenty stones in one studio. |
| [Cards](http://127.0.0.1:8000/card.html) | Pick a design, paper tone and scale. Sign the back, then save either side at 2160 × 2700 px or both in a ZIP. |
| [Embedding demo](http://127.0.0.1:8000/embed.html) | Compare draggable stones with static thumbnails. |

## Design a stone

The upstream collection lists 268 gem types, 736 colors and 61 cuts. Available cuts depend on the material. In Gems, use the arrows to compare colors. Select **New variation** on supported stones to change patterns or highlights. Use **View stone** and **Copy recipe** to keep a favorite, including its seed.

English input uses comma-separated fields in the `r` query parameter. For example, try these recipes.

```text
Tanzanite, Periwinkle, 6.26 mm, depth 0.45
Ruby, Oval, 7 mm, unheated
Emerald, Emerald cut, no oil
Star sapphire, Cabochon, 8 mm
```

Size is the longest dimension in millimeters. Color depth runs from 0 to 1. Estimated carats use volume in cubic centimeters times specific gravity divided by 0.2. Body, silk and fissures depend on material and treatment. Try long-wave (365 nm) and short-wave (254 nm) UV or change the light from candlelight to daylight where supported.

Use the same recipe, signature and message for a stone and its card. Links expose the signature and message to anyone who receives them. Older links without a seed can change appearance on first opening. The original recipe vocabulary distinguishes white opal from fire opal and flame spinel from red spinel.

## Embed a stone

Serve the contents of `web/` alongside your page and use the following markup.

```html
<script type="importmap">
{"imports":{"three":"./vendor/three/three.module.js","three/addons/":"./vendor/three/addons/"}}
</script>
<script type="module" src="./gem-stone.js"></script>
<gem-stone recipe="Tanzanite, Periwinkle" style="width:320px;height:320px"></gem-stone>
```

Elements share a WebGL context. Dragging rotates a stone, `spin` enables rotation and `still` renders one static frame. Use `toBlob(1024)` for a transparent PNG and `toGLB()` for a binary glTF model in meters.

## Rendering and limitations

The renderer traces refraction and internal reflections, models wavelength-dependent dispersion and uses optical absorption along each light path. Cabochons and pearls have specialized shaders. The preview is a simulation. Lighting differs between pages, grades depend on color depth, and crystal opal can be hard to see on black. Fine zoning adjustments are omitted from one-line recipes. The GLB stores many optical effects as metadata, so another viewer may show a different result.

The English edition adds interface labels, translated flower descriptions, card text, an AI guide and English input aliases. Copied recipes preserve the original Chinese syntax for compatibility. Some specialist terms and decorative lettering may remain in Chinese. The original engineering notes are available in Chinese for [recipes](docs/recipe.md), [data](docs/data.md), [embedding](docs/element.md), [studio lighting](docs/studio.md) and [sources](docs/sources.md).

## Attribution and licenses

Original work by Eridanus-Multiverse and contributors. This fork adapts the interface and documentation into English. Code and gemstone data are covered by the [MIT license](LICENSE). The designs and content listed in [LICENSE-CONTENT.md](LICENSE-CONTENT.md), including adaptations, are shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Give credit, keep these materials noncommercial and share adaptations under the same terms. Third-party libraries and fonts retain their own notices.
