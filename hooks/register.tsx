import type { Register, ThemeColors, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

// Dusty lavender by day, muted plum-gray by night: the panels stay softly
// purple (about 15-25% saturation); the bright purple and pink stay in the accents.
const { theme, problems } = makeColors({
  label: 'Pixel Candy',
  roles: { accent: '#9b5de5', danger: '#e0345a', success: '#2fa37a', warning: '#d9891c', pro: '#e0529c' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#efeaf1',
        'surface-1': '#f5f1f6',
        'surface-2': '#fbf9fb',
        'surface-3': '#fbf9fb',
        'text-primary': '#2a1f2e',
        'text-secondary': '#544559',
        'text-muted': '#685a6c',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1e1821',
        'surface-1': '#251e29',
        'surface-2': '#2d2531',
        'surface-3': '#312936',
        'text-primary': '#f1ecf3',
        'text-secondary': '#d0c5d3',
        'text-muted': '#ada0b1',
      },
    },
  },
})

// Your own messages sit in a strawberry-milk bubble.
const COLORS: ThemeColors = {
  ...theme,
  inputs: {
    light: { ...theme.inputs.light, 'bg-user-message': '#ffd9ee', 'text-user-message': '#3a1533' },
    dark: { ...theme.inputs.dark, 'bg-user-message': '#4a2148', 'text-user-message': '#ffeaf6' },
  },
}

const SCENE_NAME = 'pixel-candy-falling'

const LOOK: ThemeSetArgs = {
  colors: COLORS,
  backdrop: { scene: SCENE_NAME, glass: { blur: 6, opacity: 0.6 } },
}

// A chunky pixel drop shadow on your bubble, in soft violet.
const STYLE: ThemeStyle = {
  UserMessage: {
    backgroundColor: 'bg-user-message',
    color: 'text-user-message',
    radius: 14,
    shadow: { x: 3, y: 3, blur: 0, color: '#a66cff66' },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set

    try {
      set = await $.theme.set({ ...LOOK, style: STYLE })
    } catch (error) {
      // An older build that doesn't take `style` still gets the colors and sweets.
      $.ui.log(String(error))
      set = await $.theme.set(LOOK)
    }

    // A plain terminal never draws a look; say why only where one was expected.
    if (!set.isDrawn && e.surface !== 'terminal') {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    if (e.props.scene !== SCENE_NAME) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return (
      <Svg
        source={SCENE}
        alt="Pixel candies, cupcakes, donuts and cake slices drifting down both sides of the window"
        isInteractive
      />
    )
  })
}
