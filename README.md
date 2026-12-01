# Pixel Candy

A theme for the Claude Code desktop app. The panels are a soft, low-saturation lavender in light mode and a muted plum-gray in dark mode, with brighter purple and pink accents. Your own messages sit in a strawberry-milk bubble. Pixel-art sweets drift slowly down both sides of the window: wrapped candies, lollipops, cake slices, cupcakes, donuts, heart candies and macarons.

![Pixel Candy in light and dark mode](docs/preview.png)

## Install

At the prompt of a terminal session:

```
/plugin install pixel-candy --marketplace AllieQQQ/pixel-candy
```

From a shell:

```bash
claude plugin install pixel-candy --marketplace AllieQQQ/pixel-candy
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `AllieQQQ/pixel-candy`, then Add plugin.

New sessions pick up the theme. It needs a desktop app version that draws a plugin's backdrop; a plain terminal ignores it.

## Motion

The sweets fall slowly and sway a little. If your system asks for reduced motion, they rest in place.

## Change it

- Colors: `hooks/register.tsx`, the `makeColors` call (panel surfaces and text) and `COLORS` (message bubble).
- Sweets: `scripts/build-scene.mjs` holds the pixel sprites, sizes, speeds and the backdrop gradient. Rebuild with `node scripts/build-scene.mjs hooks`.
- Check it: `claude plugin validate .` and `claude plugin test .` from the plugin folder.

## Turn it off

```bash
claude plugin disable pixel-candy
```

## License

MIT
