import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects, stackOf } from '../data/site'

/*
  "How a thing gets built", in seven line-drawn chapters on the home page.
  Each section of the page has its own chapter: when you scroll into it,
  the old drawing is wiped and the new one is drawn line by line.

    01  the idea that keeps you up      (project stack)
    02  the napkin sketch               (hello)
    03  coffee and code                 (worked on)
    04  it breaks, it gets fixed        (worked at)
    05  git push                        (skills)
    06  real people use it              (kind words)
    07  your idea is next               (contact)
*/

// one hand-drawn stroke; `i` orders it within its chapter
const L = ({ d, i, thick }) => <path className={`ln ${thick ? 'thick' : ''}`} pathLength='1' vectorEffect='non-scaling-stroke' d={d} style={{ '--i': i }} />
const C = ({ cx, cy, r, i }) => <circle className='ln' pathLength='1' vectorEffect='non-scaling-stroke' cx={cx} cy={cy} r={r} style={{ '--i': i }} />
const T = ({ x, y, i, children, size }) => <text className='tx' x={x} y={y} style={{ '--i': i, fontSize: size }}>{children}</text>

const bubble = (x, y, w, h) =>
    `M${x + 10},${y} H${x + w - 10} Q${x + w},${y} ${x + w},${y + 10} V${y + h - 10} Q${x + w},${y + h} ${x + w - 10},${y + h} ` +
    `H${x + 26} L${x + 14},${y + h + 13} L${x + 16},${y + h} H${x + 10} Q${x},${y + h} ${x},${y + h - 10} V${y + 10} Q${x},${y} ${x + 10},${y} Z`

const chapters = [
    {
        caption: ['2:14 am.', 'An idea won’t let me sleep.'],
        art: (
            <>
                <L i={0} d='M262,262 C262,232 228,212 228,166 C228,124 262,92 300,92 C338,92 372,124 372,166 C372,212 338,232 338,262 Z' />
                <L i={1} d='M266,276 L334,276' />
                <L i={2} d='M270,290 L330,290' />
                <L i={3} d='M282,304 Q300,318 318,304' />
                <L i={4} d='M284,262 L291,196 Q296,182 300,196 Q304,182 309,196 L316,262' />
                <L i={5} d='M218,109 A100,100 0 0 0 218,223' />
                <L i={5} d='M382,109 A100,100 0 0 1 382,223' />
                <L i={6} d='M202,97 A120,120 0 0 0 202,235' />
                <L i={6} d='M398,97 A120,120 0 0 1 398,235' />
                <L i={7} d='M185,86 A140,140 0 0 0 185,246' />
                <L i={7} d='M415,86 A140,140 0 0 1 415,246' />
                <L i={8} d='M96,62 A40,40 0 1 0 136,128 A30,30 0 1 1 96,62 Z' />
                <L i={8} d='M168,52 L168,64 M162,58 L174,58' />
                <L i={8} d='M66,170 L66,180 M61,175 L71,175' />
                <L i={9} d='M520,214 L520,226 M514,220 L526,220' />
                <T i={9} x={430} y={70} size={22}>z z z</T>
                <L i={10} d='M424,62 L506,54' />
                <T i={11} x={420} y={250}>what if</T>
                <T i={11} x={420} y={270}>this actually</T>
                <T i={12} x={420} y={290}>existed?</T>
                <L i={12} d='M412,262 Q396,250 376,226' />
            </>
        ),
    },
    {
        caption: ['Sketch it.', 'On the back of whatever’s near.'],
        art: (
            <>
                <L i={0} d='M118,58 L444,70 L436,336 L108,324 Z' />
                <L i={1} d='M140,88 L414,96 L413,124 L139,116 Z' />
                <L i={2} d='M150,140 L292,144 L290,258 L148,254 Z' />
                <L i={3} d='M150,140 L290,258 M292,144 L148,254' />
                <L i={4} d='M312,150 L404,153' />
                <L i={4} d='M312,172 L392,174' />
                <L i={5} d='M312,194 L398,196' />
                <L i={6} d='M318,222 L392,224 Q402,224 402,234 L401,246 Q401,256 391,256 L318,254 Q308,254 308,244 L309,232 Q309,222 318,222 Z' />
                <L i={7} d='M150,282 L414,290' />
                <L i={7} d='M150,302 L360,308' />
                <T i={8} x={462} y={112}>big</T>
                <T i={8} x={462} y={132}>button!</T>
                <L i={9} d='M492,146 Q488,200 412,238' />
                <L i={10} d='M412,238 L428,240 M412,238 L420,224' />
                <L i={11} d='M392,392 L486,330 L500,344 L406,406 Z' />
                <L i={12} d='M392,392 L382,416 L406,406' />
            </>
        ),
    },
    {
        caption: ['Coffee #3.', 'Turning it into code.'],
        art: (
            <>
                <L i={0} d='M128,76 L462,76 L462,286 L128,286 Z' />
                <L i={1} d='M100,286 L490,286 L512,314 L78,314 Z' />
                <L i={1} d='M268,300 L322,300' />
                <T i={2} x={150} y={112}>{'const ship = async () => {'}</T>
                <T i={3} x={170} y={138}>{'const app = build(idea)'}</T>
                <T i={4} x={170} y={164}>{'await test(app)'}</T>
                <T i={5} x={170} y={190}>{'if (!works) return retry()'}</T>
                <T i={6} x={170} y={216}>{'deploy(app)'}</T>
                <T i={7} x={150} y={242}>{'}'}</T>
                <g className='blink'><L i={8} d='M166,232 L166,250' /></g>
                <L i={9} d='M518,228 L570,228 L564,300 L524,300 Z' />
                <L i={9} d='M570,242 Q596,250 568,282' />
                <g className='steam'><L i={10} d='M534,216 Q524,200 536,186 Q546,172 536,156' /></g>
                <g className='steam'><L i={10} d='M554,216 Q544,200 556,186 Q566,172 556,156' /></g>
            </>
        ),
    },
    {
        caption: ['It breaks.', 'It always breaks. Then it doesn’t.'],
        art: (
            <>
                <L i={0} d='M112,64 L488,64 L488,300 L112,300 Z' />
                <L i={1} d='M112,90 L488,90' />
                <C i={1} cx={128} cy={77} r={4} />
                <C i={1} cx={142} cy={77} r={4} />
                <C i={1} cx={156} cy={77} r={4} />
                <T i={2} x={132} y={124}>TypeError: undefined</T>
                <T i={3} x={132} y={146}>{'  at checkout (cart.js:42)'}</T>
                <L i={3} d='M132,132 q9,7 18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0 t18,0' />
                <L i={4} d='M300,196 C322,196 334,214 334,234 C334,254 320,268 300,268 C280,268 266,254 266,234 C266,214 278,196 300,196 Z' />
                <C i={5} cx={300} cy={184} r={13} />
                <L i={5} d='M300,200 L300,266' />
                <L i={6} d='M268,220 L244,208 M266,236 L240,236 M270,252 L248,266' />
                <L i={6} d='M332,220 L356,208 M334,236 L360,236 M330,252 L352,266' />
                <L i={7} d='M293,172 Q286,158 276,154 M307,172 Q314,158 324,154' />
                <L i={9} d='M236,162 L366,286' />
                <L i={10} d='M384,244 L404,266 L452,206' />
                <T i={11} x={386} y={292}>fixed.</T>
                <T i={12} x={132} y={352}>{'// console.log("why") x 14'}</T>
            </>
        ),
    },
    {
        caption: ['git push.', 'Fingers crossed. It’s live.'],
        art: (
            <>
                <L i={0} d='M56,232 L316,232 L316,382 L56,382 Z' />
                <L i={0} d='M56,254 L316,254' />
                <T i={1} x={72} y={284}>$ git push origin main</T>
                <L i={2} d='M72,312 L298,312 L298,334 L72,334 Z' />
                <L i={3} thick d='M77,323 L293,323' />
                <T i={5} x={72} y={364}>✓ deployed. it’s live.</T>
                <L i={4} d='M316,300 Q368,296 398,262' />
                <L i={5} d='M420,154 C442,176 448,218 442,258 L398,258 C392,218 398,176 420,154 Z' />
                <C i={6} cx={420} cy={202} r={11} />
                <L i={6} d='M398,236 L382,268 L399,260' />
                <L i={6} d='M442,236 L458,268 L441,260' />
                <g className='flicker'><L i={7} d='M406,262 Q420,304 434,262' /></g>
                <L i={8} d='M470,112 Q468,82 500,84 Q512,56 542,70 Q574,62 574,96 Q598,102 588,124 L476,124 Q456,122 470,112 Z' />
                <L i={9} d='M440,140 Q456,132 470,128' />
            </>
        ),
    },
    {
        caption: ['Real people.', 'Using it. That’s the whole point.'],
        art: (
            <>
                <rect className='ln' pathLength='1' vectorEffect='non-scaling-stroke' x='150' y='150' width='84' height='156' rx='14' style={{ '--i': 0 }} />
                <rect className='ln' pathLength='1' vectorEffect='non-scaling-stroke' x='258' y='122' width='84' height='166' rx='14' style={{ '--i': 1 }} />
                <rect className='ln' pathLength='1' vectorEffect='non-scaling-stroke' x='366' y='162' width='84' height='150' rx='14' style={{ '--i': 2 }} />
                <L i={3} d='M180,164 L204,164 M288,136 L312,136 M396,176 L420,176' />
                <L i={4} d='M164,190 L220,190 M164,206 L204,206 M272,166 L328,166 M272,182 L312,182 M380,202 L436,202 M380,218 L420,218' />
                <L i={5} d={bubble(140, 70, 98, 50)} />
                <L i={6} d='M189,104 C179,92 165,98 172,110 L189,120 L206,110 C213,98 199,92 189,104 Z' />
                <L i={7} d={bubble(250, 40, 108, 46)} />
                <T i={8} x={264} y={70} size={17}>★★★★★</T>
                <L i={9} d={bubble(372, 84, 92, 46)} />
                <T i={10} x={392} y={113} size={16}>+1 user</T>
                <T i={11} x={128} y={356}>“this saved my weekend.”</T>
            </>
        ),
    },
    {
        caption: ['Your idea.', 'Is next. Let’s build it.'],
        art: (
            <>
                <L i={0} d='M196,106 L404,106 L404,322 L196,322 Z' />
                <T i={1} x={212} y={134}>your-idea.md</T>
                <L i={1} d='M196,148 L404,148' />
                <T i={2} x={212} y={182}># what if…</T>
                <g className='blink'><L i={3} d='M214,200 L214,222' /></g>
                <L i={4} d='M212,250 L330,250 M212,270 L300,270 M212,290 L350,290' />
                <L i={5} d='M420,66 A232,176 0 1 1 262,42' />
                <L i={6} d='M262,42 L246,32 M262,42 L250,56' />
                <T i={7} x={438} y={60}>v1 → v2 → you</T>
            </>
        ),
    },
]

// Text that types itself in behind a short, faint trail of random glyphs.
// The rest of the line is laid out but invisible, so nothing reflows. It writes
// straight to the DOM (no re-renders) and is skipped for reduced-motion users.
const GLYPHS = '#%&*+=/<>?!ABCDEFGHJKLMNPQRSTUVWXYZ0123456789'
const LOWER = 'abcdefghjkmnpqrstuvwxyz#%&*+=/?'
const pick = set => set[Math.floor(Math.random() * set.length)]
const rnd = c => (c === ' ' ? ' ' : pick(c >= 'a' && c <= 'z' ? LOWER : GLYPHS))
const TRAIL = 3
const Scramble = ({ text, delay = 0 }) => {
    const ref = useRef(null)
    useLayoutEffect(() => {
        const el = ref.current
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = text; return }
        const chars = [...text]
        const done = document.createTextNode('')
        const trail = document.createElement('span')
        const rest = document.createElement('span')
        trail.className = 'scr-trail'
        rest.className = 'scr-rest'
        el.replaceChildren(done, trail, rest)
        const dur = Math.min(460, 190 + chars.length * 3.5)
        let raf, start
        const paint = n => {
            done.data = chars.slice(0, n).join('')
            trail.textContent = chars.slice(n, n + TRAIL).map(rnd).join('')
            rest.textContent = chars.slice(n + TRAIL).join('')
        }
        paint(0)
        const tick = now => {
            start ??= now
            const t = now - start - delay
            const n = t <= 0 ? 0 : Math.floor(chars.length * Math.min(1, t / dur))
            if (n >= chars.length) { el.textContent = text; return }
            paint(n)
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [text, delay])
    return <><span ref={ref} aria-hidden='true' /><span className='sr-only'>{text}</span></>
}

// Hovering a name on the stage swaps the drawing for a short synopsis,
// scratched in and decoded line by line
const Synopsis = ({ index }) => {
    const p = projects[index]
    const meta = `Project ${String(index + 1).padStart(2, '0')}/${String(projects.length).padStart(2, '0')}${p.year ? ` · ${p.year}` : ''}`
    return (
        <div className='synopsis'>
            <p className='syn-meta'><Scramble text={meta} /></p>
            <h3 className='druk'><Scramble text={p.name} delay={40} /></h3>
            <p className='syn-role'><Scramble text={p.client} delay={85} /></p>
            <p className='syn-lead'><Scramble text={p.lead[0]} delay={125} /></p>
            <ul className='syn-stack'>{stackOf(p).map((t, k) => <li key={t}><Scramble text={t} delay={190 + k * 30} /></li>)}</ul>
            <p className='syn-cta'><Scramble text='Click the name to open the project →' delay={250} /></p>
        </div>
    )
}

const Story = ({ chapter, project = -1 }) => {
    // first chapter waits for the stage to drop in
    const [ready, setReady] = useState(false)
    useEffect(() => {
        const id = setTimeout(() => setReady(true), document.body.classList.contains('intro') ? 2300 : 300)
        return () => clearTimeout(id)
    }, [])
    const active = ready ? chapter : -1
    const cap = chapters[chapter].caption

    return (
        <aside className={`story hud ${project !== -1 ? 'is-synopsis' : ''}`} aria-live='polite'>
            <svg viewBox='0 0 600 420' preserveAspectRatio='xMidYMid meet' aria-hidden='true'>
                {chapters.map((c, k) => (
                    <g key={c.caption[0]} className={k === active ? 'scene is-on' : 'scene'}>{c.art}</g>
                ))}
            </svg>
            <div className='story-foot' aria-hidden='true'>
                <p key={chapter} className={`story-cap ${ready ? 'is-on' : ''}`}>
                    <span>{String(chapter + 1).padStart(2, '0')}/{String(chapters.length).padStart(2, '0')}</span>
                    {cap[0]}<br />{cap[1]}
                </p>
                <div className='ticks'>
                    {chapters.map((c, k) => <i key={c.caption[0]} className={k === chapter ? 'on' : ''} />)}
                </div>
            </div>
            {project !== -1 && <Synopsis key={project} index={project} />}
        </aside>
    )
}

export default Story
