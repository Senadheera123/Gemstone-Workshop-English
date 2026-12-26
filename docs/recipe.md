# English gemstone recipes

A recipe is a comma-separated list of settings. Enter a stone first, then choose a compatible cut and optional adjustments. Copy recipe in the viewer returns an English line. Earlier Chinese links and recipes remain readable.

```text
Tanzanite, periwinkle, 6.26 mm, depth 0.45
Ruby, oval, 7 mm, unheated
Emerald, emerald cut, no oil
Star Sapphire, cabochon, 8 mm
Black Opal, cabochon, seed 42, tone 2, brightness 4, spectrum 0.5, patch 0.7
```

Use the stone names in the [catalog](data.md). The names in a copied recipe identify stable color entries. A display name can change with depth. For example, the ruby entry can display as pink sapphire at a low concentration. Preserve the numeric depth to reproduce that color.

| Field | Meaning |
| --- | --- |
| 7 mm | Longest dimension in millimeters |
| depth 0.45 | Color concentration from 0 to 1 |
| body 0.4 | Scattering from clear to milky |
| silk 0.6 | Needle or inclusion density where supported |
| fissures 0.3 | Fracture amount where supported |
| sheen 1.5 | Strength of an optical effect from 0 to 3 |
| seed 42 | Stable variation for supported materials |
| pavilion star | Star pattern for the plum blossom cut |
| shape baroque, style keshi | Pearl form and surface style |

Black opal supports tone 1–4, brightness 1–5, spectrum 0–1 and patch 0–1. Treatments depend on material. Available words include heated, unheated, lead glass filled, flame fusion, oiled, no oil, untreated and fracture filled.

## Cut vocabulary

`round`, `oval`, `cushion`, `pear`, `marquise`, `trillion`, `princess`, `emerald cut`, `asscher`, `baguette`, `rose`, `sakura`, `sakura shape`, `plum blossom`, `periwinkle`, `clover`, `star`, `heart`, `heart step`, `old mine`, `cabochon`, `round cabochon`, `botryoidal cabochon`, `sugarloaf`, `snowflake`, `frosted cherry`, `checkerboard`, `opposed bars`, `highpoint`, `briolette`, `double rose`, `crescent`, `radiant`, `mazarin`, `peruzzi`, `old european`, `hex blossom`, `point rays`, `fan`, `shield`, `kite`, `hexagon`, `octagon`, `lozenge`, `trapezoid`, `bullet`, `table cut`, `french`, `single`, `swiss`, `zircon cut`, `ceylon`, `barion`, `scissors`, `faceted bead`, `rondelle`, `pear cabochon`, `marquise cabochon`, `cushion cabochon`, `double cabochon`, `buff cabochon`.

A pearl keeps its natural form. A star or cat’s-eye effect requires a dome. Check the viewer for unused cuts and unrecognized words. An unidentified stone can fall back to the first available catalog entry.

## Share a design

```js
const recipe = 'Tanzanite, periwinkle, 6.26 mm, depth 0.45';
const params = new URLSearchParams({ r: recipe, by: 'Alex', msg: 'For you' });
const stone = 'stone.html?' + params;
params.set('design', 'F');
params.set('tone', 'light');
const card = 'card.html?' + params;
```

Encode values once. Keep the same signature and message on both links. Anyone with a link can read these fields. Pose, lamp and UV settings travel separately. Fine zoning settings are not serialized. Keep an explicit seed when changing other settings on a favorite variation.

[Original technical record in Chinese](https://github.com/Eridanus-Multiverse/Gemstone-Workshop/blob/98a68d61e759b1ff847ff0c8f266919c8b94d64c/docs/recipe.md)
