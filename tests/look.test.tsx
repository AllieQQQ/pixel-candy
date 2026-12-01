import type { ThemeSetArgs } from 'claude-code'
import { expect, test } from 'claude-code/testing'

test('session start sets the purple and pink look with the falling sweets', async ($, on) => {
  const looks: ThemeSetArgs[] = []
  on('theme.set', (_, e) => {
    looks.push(e)

    return { value: { isDrawn: true, requestId: 'backdrop-1' } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/tmp', surface: 'desktop', isInteractive: true })

  expect(looks.length).toBe(1)
  const look = looks[0]!
  expect(look.backdrop).toEqual({ scene: 'pixel-candy-falling', glass: { blur: 6, opacity: 0.6 } })
  expect(look.colors?.label).toBe('Pixel Candy')
  expect(look.colors?.inputs.light?.['bg-user-message']).toBe('#f9c3d5')
  expect(look.colors?.inputs.dark?.['bg-user-message']).toBe('#4a2148')
  expect(look.style?.UserMessage).toBeDefined()
})

test('the backdrop draws the sweets scene on desktop', async $ => {
  const ui = await $.ui.mount({
    plugin: 'pixel-candy',
    surface: 'desktop',
    component: 'Backdrop',
    props: { scene: 'pixel-candy-falling', plugin: 'pixel-candy', glass: { blur: 6, opacity: 0.6 } },
  })

  const svg = await ui.find({ type: 'Svg' })
  expect(svg).toBeDefined()
  await ui.unmount()
})

test("another mod's scene is left alone", async $ => {
  const ui = await $.ui.mount({
    plugin: 'pixel-candy',
    surface: 'desktop',
    component: 'Backdrop',
    props: { scene: 'someone-else', plugin: 'other', glass: false },
  })

  expect(await ui.find({ type: 'Svg' })).toBeUndefined()
  await ui.unmount()
})
