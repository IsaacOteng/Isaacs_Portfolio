/*
  Three themes: light (lab white), dark (graphite) and aurora (a deep blue
  night lit by slow blue and white light, with smoky glass panels and
  its own fonts: Unbounded, Manrope and Space Grotesk). Each one is a body
  class that overrides the colour (and, for aurora, font) variables in
  index.css. Aurora is the default; all fonts come from one request in
  index.html, and browsers only fetch the files a theme uses.
*/
export const THEMES = [
    { id: 'light', meta: '#e9ebee' },
    { id: 'dark', meta: '#0f1012' },
    { id: 'aurora', meta: '#0b1b3f' },
]

export const currentTheme = () => THEMES.find(t => document.body.classList.contains(`theme-${t.id}`))?.id || 'light'

export const nextTheme = (id) => THEMES[(THEMES.findIndex(t => t.id === id) + 1) % THEMES.length].id

export const applyTheme = (id, save = true) => {
    const cl = document.body.classList
    THEMES.forEach(t => cl.remove(`theme-${t.id}`))
    if (id !== 'light') cl.add(`theme-${id}`)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEMES.find(t => t.id === id)?.meta || THEMES[0].meta)
    if (save) {
        try { localStorage.setItem('theme', id) } catch { /* private mode */ }
    }
}
