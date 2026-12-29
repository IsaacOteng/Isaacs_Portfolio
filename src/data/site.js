/*
  Everything the site renders lives here.

  Projects reuse the real entries from content.js and add what the
  case-study pages need. To add a project, add it to `projects` in content.js.
*/
import { projects as baseProjects, articles as baseArticles, contact as baseContact, socials as baseSocials, skills as baseSkills, levelLabel, stats as baseStats, testimonials as baseTestimonials } from './content'
import studio from '../assets/isaac-studio.webp'
import portrait from '../assets/isaac-portrait.webp'
import snapseekDashboard from '../assets/snapseekimage3.webp'
import suitPortrait from '../assets/isaac-suit.webp'
import bridgeLogo from '../assets/bridgeblueprint.webp'
import bridgeLogoDark from '../assets/bridgeblueprint-dark.webp'
import nerxLogo from '../assets/nerx.webp'
import fleetsendLogo from '../assets/fleetsend.svg'
import fleetsendLogoDark from '../assets/fleetsend-dark.svg'

export const site = {
    logo: ['Isaac', 'Oteng.'],
    who: ['Isaac Oteng', 'Software Engineer'],
    location: 'Accra Ghana',
    email: baseContact.email,
    year: new Date().getFullYear(),
    resume: baseContact.resume,
    resumeName: baseContact.resumeName,
}

const pick = (label) => baseSocials.find(s => s.label === label)?.url
export const socials = [
    { label: 'github', url: pick('GitHub') },
    { label: 'linkedin', url: pick('LinkedIn') },
    { label: 'x', url: pick('X') },
]

export const about = {
    heading: 'Specializing in practical, well-built software with a focus on secure, scalable, and realtime products.',
    paragraphs: [
        'Partnering with founders, teams and brands that value engineering and design integrity.',
        'Delivering complete products, from the database and background workers to the interface people actually touch.',
    ],
    availability: { title: 'Now —', body: 'Remotely, Accra' },
    services: {
        title: 'Development —',
        items: ['Full-stack Web Apps', 'Django & REST APIs', 'React Front-ends', 'Payments & Realtime'],
    },
    // Right column: on vanholtz.co this is "Awards". Same layout, filled with the stack.
    columnTwo: {
        heading: 'Stack',
        groups: [
            { title: 'Frontend —', lines: ['React, Next.js, JavaScript,', 'Tailwind, Framer Motion'] },
            { title: 'Backend —', lines: ['Python, Django, Django REST,', 'PostgreSQL, Redis, Celery'] },
            { title: 'Realtime —', lines: ['Django Channels, WebSockets'] },
            { title: 'Payments —', lines: ['Paystack'] },
            { title: 'Platforms —', lines: ['Firebase, Cloudflare R2,', 'Render, Vercel, Docker'] },
            { title: 'Monitoring —', lines: ['Sentry'] },
        ],
    },
}

// How each name breaks on the home stage (one array entry per line)
const display = {
    'Snapseek': ['Snapseek'],
    'Tertitask': ['Tertitask'],
    'Travel Together': ['Travel', 'Together'],
    'Fina Locs': ['Fina Locs'],
    'Susu': ['Susu'],
    'Efiewura': ['Efiewura'],
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '')
const yearOf = (meta) => (meta.match(/\d{4}/) || [''])[0]
const domainOf = (url) => {
    const bare = url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
    return bare.startsWith('github.com/') ? bare.split('/').slice(0, 2).join('/') : bare
}

// Split a description into its first sentence (the bold lead) and the rest
const splitLead = (text) => {
    const m = text.match(/^(.+?[.!?])\s+(.*)$/s)
    return m ? [m[1], m[2]] : [text, '']
}

const real = baseProjects.map(p => {
    const [lead, rest] = splitLead(p.description)
    return {
        slug: slugify(p.name),
        name: p.name,
        display: display[p.name] || [p.name],
        year: yearOf(p.meta),
        hero: p.images[0],
        // a small copy of the first screen for cards and thumbnails
        card: p.card || p.images[0],
        link: p.link,
        linkLabel: p.linkLabel || domainOf(p.link),
        client: p.role,
        credits: [
            { title: 'Role:', value: p.position || 'Full Stack Developer' },
            ...(p.at ? [{ title: 'At:', value: p.at }] : []),
            { title: 'Stack:', value: p.tags.join(', ') },
        ],
        lead: [lead],
        body: rest ? [rest] : [],
        // each slot gets its own screen: the hero takes the first, the image
        // under the intro the second, and the rest close the page (a gallery
        // when there are two or more left)
        modules: [
            ...(p.images[1] ? [{ type: 'image', src: p.images[1], alt: `${p.name} screen 2`, title: p.role, description: p.meta }] : []),
            {
                type: 'copy',
                col1: p.features.slice(0, Math.ceil(p.features.length / 2)),
                col2: p.features.slice(Math.ceil(p.features.length / 2)),
            },
            ...(p.images.length > 3
                ? [{
                    type: 'gallery',
                    images: p.images.slice(2).map((src, i) => ({ src, alt: `${p.name} screen ${i + 3}` })),
                    title: 'A closer look at the build.',
                    description: p.images.slice(2).map((_, i) => `Screen ${String(i + 1).padStart(2, '0')}`),
                }]
                : p.images.slice(2).map((src, i) => ({ type: 'image', src, alt: `${p.name} screen ${i + 3}` }))),
        ],
    }
})

// the tech tags shown in a project's synopsis
export const stackOf = (p) => (p.credits.find(c => c.title === 'Stack:')?.value || '').split(',').map(x => x.trim()).filter(Boolean)

export const projects = real

// Journal listing. Articles have no artwork yet, so these images are stand-ins.
const journalImages = [studio, portrait, snapseekDashboard]
const titleLines = {
    'Perfectionism vs Consistency': ['Perfectionism', 'vs Consistency'],
    'React Performance Optimization': ['React', 'Performance'],
    'Full-Stack Development Best Practices': ['Full-Stack', 'Best Practices'],
}
export const posts = baseArticles.map((a, i) => ({
    id: a.id,
    date: a.date,
    title: titleLines[a.title] || [a.title],
    fullTitle: a.title,
    link: a.link,
    image: journalImages[i % journalImages.length],
    // horizontal parallax ranges, same pattern as the reference listing
    from: ['-100%', '25%', '-25%'][i % 3],
    to: ['25%', '-25%', '0%'][i % 3],
}))

/* ---------- homepage, below the project stack ---------- */

export const intro = {
    photo: suitPortrait,
    photoCredit: '',
    statement: 'I build practical, well-built software, from the database and background workers to the interface people actually touch.',
    body: [
        "I'm a fullstack software engineer in Accra, Ghana. I work mostly in Django and React, with realtime features, payments and background jobs where a product needs them.",
        'I care that what I ship goes beyond simply working: it should feel quick, read clearly and hold up when real people use it.',
    ],
    stats: baseStats,
    resume: baseContact.resume,
    resumeName: baseContact.resumeName,
}

/* Worked on: every real project as a screenshot card. Worked at: logos. */
export const workedOn = projects.map(p => ({
    name: p.name,
    image: p.card,
    note: p.client,
    year: p.year,
    // shown in the card's top strip like an address bar: the company, or the project's address
    where: p.credits.find(c => c.title === 'At:')?.value ? `at ${p.credits.find(c => c.title === 'At:').value}` : p.linkLabel,
    stack: stackOf(p).slice(0, 3),
    to: `/work/${p.slug}`,
}))

/*
  Experience, newest first. `logos` take an optional `dark` version for the
  dark themes; `work` links to case studies where there is one.
*/
export const experience = [
    {
        company: 'Bridge Blueprint Solutions',
        role: 'Full Stack Developer',
        from: 'Oct 2026',
        to: 'Present',
        logos: [{ src: bridgeLogo, dark: bridgeLogoDark, alt: 'Bridge Blueprint Solutions' }],
        text: 'Building Susu, a manager for rotating savings groups, and Efiewura, the company password manager that encrypts every vault in the browser.',
        work: [{ name: 'Susu', to: '/work/susu' }, { name: 'Efiewura', to: '/work/efiewura' }],
    },
    {
        company: 'Rerd Systems',
        role: 'Frontend Developer',
        from: 'Oct 2025',
        to: 'Feb 2026',
        logos: [{ src: nerxLogo, alt: 'nerx' }, { src: fleetsendLogo, dark: fleetsendLogoDark, alt: 'Fleetsend' }],
        text: 'Built the Fleetsend fintech dashboard: token-based sign-in, protected routes, API integration and transaction views, ready for the backend workflows.',
        work: [{ name: 'Fleetsend' }],
    },
    {
        company: 'Freelance',
        role: 'Full-stack Developer',
        from: 'Aug 2023',
        to: 'Present',
        logos: [],
        text: 'Responsive web apps for 14 clients, from booking sites to dashboards, with long-running client relationships.',
        work: [{ name: 'Fina Locs', to: '/work/finalocs' }],
    },
]

export const education = [
    { what: 'BSc Computer Science', where: 'Ghana Communication Technology University', when: '2026' },
    { what: 'Software Engineering, Backend', where: 'ALX', when: '2025' },
]

export const skillGroups = baseSkills
export const skillLevels = levelLabel
export const testimonials = baseTestimonials

export const contactBlock = {
    email: baseContact.email,
    phone: baseContact.phone,
    phoneHref: baseContact.phoneHref,
    whatsapp: baseContact.whatsapp,
}
