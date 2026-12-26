# Embed a gemstone

Serve the contents of `web/` over HTTP. The [embedding demo](../web/embed.html) includes the import map and several examples. A current browser with WebGL2 and JSON modules is required.

```html
<script type="importmap">
{"imports":{"three":"./vendor/three/three.module.js","three/addons/":"./vendor/three/addons/"}}
</script>
<script type="module" src="./gem-stone.js"></script>
<gem-stone id="gem" recipe="Ruby, Oval, 7 mm" style="width:320px;height:320px"></gem-stone>
<button id="save">Save PNG</button>
<script type="module">
  const gem = document.querySelector('#gem');
  const save = document.querySelector('#save');
  save.disabled = true;
  gem.addEventListener('load', () => { save.disabled = false; });
  save.onclick = async () => {
    const url = URL.createObjectURL(await gem.toBlob(1024));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ruby.png';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  };
</script>
```

| Attribute | Behavior |
| --- | --- |
| recipe | [One-line design](recipe.md). Defaults to a white diamond when omitted. |
| background | CSS color accepted by Three.js. The default is transparent. |
| spin | Rotate automatically unless reduced motion is requested. |
| still | Render a static thumbnail without dragging. |
| eager | Prepare a sized element before it scrolls into view. |
| tilt | Two angles in degrees, separated by a comma. |
| turn | Additional rotation in degrees. |

Drag to inspect the back. Release to keep the pose or double-click to reset. Change the recipe with `gem.setAttribute('recipe', 'Amethyst, Round')`.

After loading, read `gem.parsed` for the selected options, `gem.line` for the English recipe, `gem.gem` for material data and `gem.mesh` for the current mesh. Treat these as read-only. Await `gem.toGLB()` for a binary glTF export. Internal material metadata retains original field names and values.

Instances share a rendering context. Keep thumbnails static and use eager loading sparingly. Give the element an explicit size so its first frame can render.

[Detailed original notes in Chinese](https://github.com/Eridanus-Multiverse/Gemstone-Workshop/blob/98a68d61e759b1ff847ff0c8f266919c8b94d64c/docs/element.md)
