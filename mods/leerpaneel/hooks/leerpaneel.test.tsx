import { expect, test } from 'claude-code/testing'

const PANE = {
  plugin: 'leerpaneel', component: 'Pane', requestId: 'leerpaneel',
  props: { title: 'Les van de dag', isFocused: false, bodyColumns: 40, placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 }, view: {} },
} as const

test('het paneel toont de eerste les en Volgende gaat door', async ($, on) => {
  for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    expect((await ui.find({ type: 'Text', text: /Socrates/ }))?.text).toBe('Socrates: weten dat je niet weet')
    await ui.unmount()
  }
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  await ui.press({ key: 'volgende' })
  expect((await ui.find({ type: 'Text', text: /Clusters/ }))?.text).toBe('Clusters, geen losse signalen')
  await ui.unmount()
})
