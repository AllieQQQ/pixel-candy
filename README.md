# Pixel Candy

A theme for the Claude Code desktop app. Light mode is strawberry-milk pink; dark mode is a soft, muted plum. Your own messages sit in a candy-pink bubble.

Fifty-two hand-made pixel sweets drift slowly down both sides of the window: cake slices, swiss rolls, striped and confetti candies, swirl lollipops, popsicles, strawberry milk, strawberries, ice cream cones, cupcakes, donuts, macarons, biscuits, truffles, ribbons, a cocoa mug and little hearts in five colors. Ten fall on each side at an even, unhurried beat, and each one changes to another sweet while it is out of sight above the window, so they all take turns.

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
- Sweets: `scripts/sprites.mjs` holds the pixel drawings and their flavors; `scripts/build-scene.mjs` sets how many fall, their speed and the backdrop gradient. Rebuild with `node scripts/build-scene.mjs hooks`.
- Preview image: `node scripts/build-preview.mjs out.html`, then screenshot it at 1600x900.
- Check it: `claude plugin validate .` and `claude plugin test .` from the plugin folder.

## Turn it off

```bash
claude plugin disable pixel-candy
```

## License

MIT
