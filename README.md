# Pixel Candy

A theme for the Claude Code desktop app. Light mode is strawberry-milk pink; dark mode is a soft, muted plum. Your own messages sit in a candy-pink bubble.

Fifty-two hand-made pixel sweets drift slowly down both sides of the window: cake slices, swiss rolls, striped and confetti candies, swirl lollipops, popsicles, strawberry milk, strawberries, ice cream cones, cupcakes, donuts, macarons, biscuits, truffles, ribbons, a cocoa mug and little hearts in five colors. Ten fall on each side at an even, unhurried beat, and each one changes to another sweet while it is out of sight above the window, so they all take turns.

![Pixel Candy in light and dark mode](docs/preview.png)

## Ask Claude to install it

Send this page's link to Claude Code and ask it to install the theme. Claude installs an editable copy, so later you can ask it to change colors or sweets.

### For Claude: install steps

Install it as a folder in the user's skills directory, not from the marketplace. That copy loads in every new session, and the user can later ask you to edit it.

1. Check that `~/.claude/skills/pixel-candy` does not exist yet. If it does, ask the user before replacing it.
2. Clone the repository there:

   ```bash
   git clone https://github.com/AllieQQQ/pixel-candy.git ~/.claude/skills/pixel-candy
   ```

   Without git, download `https://github.com/AllieQQQ/pixel-candy/archive/refs/heads/main.zip` and unzip its contents into that folder.
3. Check it: `claude plugin validate ~/.claude/skills/pixel-candy`. Warnings about a missing icon or marketplace description are expected and harmless.
4. If `claude plugin list` shows `pixel-candy@pixel-candy` from an earlier marketplace install, run `claude plugin disable pixel-candy@pixel-candy` so only one copy runs.
5. Tell the user to open a new session to see the theme. It shows only in the desktop app; the terminal ignores it.

### For Claude: when the user asks for changes

Edit the files in `~/.claude/skills/pixel-candy`. The file map is under [Change it](#change-it).

- After changing `scripts/sprites.mjs` or `scripts/build-scene.mjs`, rebuild with `node scripts/build-scene.mjs hooks` from that folder. It writes `hooks/scene.js`; never edit that file by hand. The scene must stay under 131072 characters, and the build stops if it doesn't.
- Run `claude plugin validate .` and `claude plugin test .` from the folder. Update `tests/look.test.tsx` if you change a color it checks.
- Tell the user to open a new session to see the change.
- The copy belongs to the user. Don't push it to `AllieQQQ/pixel-candy`. `git pull` gets updates, but it may conflict with local edits, so ask the user before pulling.

## Install from the marketplace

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
