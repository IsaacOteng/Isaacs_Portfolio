import finalocs from '../assets/finalocs1.webp'
import finalocs2 from '../assets/finalocs2.webp'
import finalocs3 from '../assets/finalocs3.webp'
import tertitask from '../assets/tertitask.webp'
import ttDiscover from '../assets/tt-discover.webp'
import ttTrips from '../assets/tt-trips.webp'
import ttCreate from '../assets/tt-create.webp'
import ttChat from '../assets/tt-chat.webp'
import ttAdminUsers from '../assets/tt-admin-users.webp'
import ttAdminSafety from '../assets/tt-admin-safety.webp'
import snapseekmatched from '../assets/snapseekimage12.webp'
import snapseekdashboard from '../assets/snapseekimage3.webp'
import snapseekupload from '../assets/snapseekimage11.webp'
import susuGroups from '../assets/susu-groups.webp'
import susuGroup from '../assets/susu-group.webp'
import susuStatement from '../assets/susu-statement.webp'
import efiewuraVault from '../assets/efiewura-vault.webp'
import efiewuraItem from '../assets/efiewura-item.webp'
import efiewuraAccount from '../assets/efiewura-account.webp'
import snapseekmatchedCard from '../assets/snapseekimage12-card.webp'
import susuGroupsCard from '../assets/susu-groups-card.webp'
import efiewuraVaultCard from '../assets/efiewura-vault-card.webp'
import ttDiscoverCard from '../assets/tt-discover-card.webp'
import tertitaskCard from '../assets/tertitask-card.webp'
import finalocsCard from '../assets/finalocs1-card.webp'

export const contact = {
    email: 'izaacoteng@gmail.com',
    phone: '+233 545573689',
    phoneHref: 'tel:+233545573689',
    whatsapp: 'https://wa.me/233545573689',
    location: 'Accra, Ghana',
    resume: '/isaac-oteng-resume.pdf',
    resumeName: 'Isaac Oteng Resume.pdf',
}

export const socials = [
    { label: 'GitHub',   short: 'GH', url: 'https://github.com/IsaacOteng' },
    { label: 'LinkedIn', short: 'IN', url: 'https://www.linkedin.com/in/isaac-oteng-1b046b287' },
    { label: 'X',        short: 'X',  url: 'https://x.com/izaacjnr' },
    { label: 'Substack', short: 'SS', url: 'https://substack.com/@izaacjnr' },
]

export const stats = [
    { value: '3+',   label: 'Years of experience' },
    { value: '17+',  label: 'Projects shipped' },
    { value: '100%', label: 'Client satisfaction' },
]

export const skills = [
    {
        group: 'Frontend',
        note: 'Interfaces that feel quick and read clearly.',
        items: [
            ['React', 3], ['Next.js', 3], ['JavaScript', 3], ['Tailwind', 3], ['Framer Motion', 3],
            ['HTML', 3], ['CSS', 3], ['Vite', 3], ['React Router', 3], ['Bootstrap', 3], ['TanStack Query', 2],
        ],
    },
    {
        group: 'Backend',
        note: 'APIs, background jobs and realtime channels.',
        items: [
            ['Python', 3], ['Django', 3], ['Django REST', 3], ['PostgreSQL', 3], ['Redis', 3],
            ['MySQL', 3], ['SQLite', 3], ['Django Channels', 2], ['Node.js', 2],
        ],
    },
    {
        group: 'Tools & Platforms',
        note: 'Shipping, payments, storage and monitoring.',
        items: [
            ['Git', 3], ['VS Code', 3], ['Firebase Auth', 3], ['Paystack', 3], ['Cloudflare R2', 3],
            ['Render', 3], ['Vercel', 3], ['Docker', 2], ['Sentry', 2], ['Figma', 1],
        ],
    },
]

export const levelLabel = { 3: 'Experienced', 2: 'Intermediate', 1: 'Novice' }

export const projects = [
    {
        name: 'Snapseek',
        card: snapseekmatchedCard,
        images: [snapseekmatched, snapseekdashboard, snapseekupload],
        meta: 'Accra | 2026',
        role: 'Personal project | Event photography',
        description: "A smart photo retrieval platform for event photography. Guests find and download their own photos from large event galleries using face recognition, while every photo stays in the photographer's own cloud storage (Google Drive, Dropbox, …).",
        link: 'https://github.com/IsaacOteng/Snapseek_public',
        features: [
            'Face recognition photo matching with InsightFace (SCRFD detection)',
            "Reads straight from the photographer's cloud storage photos are never stored",
            'Photographer dashboard and guest self-service download flow',
            'Background face-indexing pipeline on Celery and Redis',
        ],
        tags: ['Django', 'React', 'Celery', 'InsightFace', 'Cloud Storage'],
    },
    {
        name: 'Susu',
        card: susuGroupsCard,
        images: [susuGroups, susuGroup, susuStatement],
        meta: 'Bridge Blueprint Solutions | 2026',
        role: 'Bridge | savings groups',
        at: 'Bridge Blueprint Solutions',
        position: 'Full Stack Developer',
        linkLabel: 'Private product | Bridge Blueprint Solutions',
        description: 'A web app for susu, the rotating savings groups Ghanaians already run by hand. Members see what they owe and when, who has paid this cycle and when their payout comes, while admins set up groups and track every contribution.',
        link: '',
        features: [
            'Groups at a glance: what you owe next, active groups and your next payout',
            'Each cycle shows who has paid, with confirmed, processing and failed states',
            'Payout order, schedule and a ledger for every group',
            'One statement of every payment and payout across all groups',
            'Admin setup for inviting members and starting a group',
        ],
        tags: ['React', 'TypeScript', 'TanStack Query', 'Tailwind', 'Zod'],
    },
    {
        name: 'Efiewura',
        card: efiewuraVaultCard,
        images: [efiewuraVault, efiewuraItem, efiewuraAccount],
        meta: 'Bridge Blueprint Solutions | 2026',
        role: 'Bridge | password manager',
        at: 'Bridge Blueprint Solutions',
        position: 'Full Stack Developer',
        linkLabel: 'Internal tool | Bridge Blueprint Solutions',
        description: "A password manager for the company's staff. Each vault is encrypted in the browser before it is saved, so the server only ever holds ciphertext and cannot read anyone's passwords.",
        link: '',
        features: [
            'Vault encrypted on the device with AES-GCM before anything is saved',
            'Password health that flags weak and reused passwords, plus a generator',
            'Two-step sign-in with emailed codes, auto-lock when idle and sign out everywhere',
            'Trash that keeps deleted items for 30 days',
            'Admin screens for staff access, account recoveries and the audit log',
        ],
        tags: ['React', 'TypeScript', 'Tailwind', 'Web Crypto', 'NestJS API'],
    },
    {
        name: 'Travel Together',
        card: ttDiscoverCard,
        images: [ttDiscover, ttTrips, ttChat, ttCreate, ttAdminUsers, ttAdminSafety],
        meta: 'Web | 2025',
        role: 'Travel platform',
        description: 'A platform for solo travellers to find group trips and go together. Organisers publish trips with an itinerary and an entry price, members join and talk in each trip\'s chat, and an admin dashboard keeps an eye on users, payments and safety.',
        link: 'https://github.com/IsaacOteng/Travel_Together',
        features: [
            'Discover trips by category, with saved trips and a "leaving next" highlight',
            'Four-step trip builder with an itinerary and a live preview before publishing',
            'Group chat for every trip, in real time over WebSockets',
            'Entry fees held in escrow and paid out to the organiser after the trip',
            'SOS alerts and incident reports for travellers on the road',
            'Admin dashboard for users, trips, payments, safety and a karma leaderboard',
        ],
        tags: ['Django', 'React', 'Firebase', 'Brevo', 'Celery', 'WebSockets'],
    },
    {
        name: 'Tertitask',
        card: tertitaskCard,
        images: [tertitask],
        meta: 'Accra | 2026',
        role: 'Freelance marketplace',
        description: 'A full-stack freelance marketplace that brings task management, payments and conversations into one clean workspace. Find work, hire talent, get paid no spreadsheets, no back-and-forth.',
        linkLabel: 'Personal project | Accra',
        link: '',
        features: [
            'Integrated task management and live job listings',
            'Real-time conversations between clients and freelancers',
            'Paystack payments for secure transactions',
            'Firebase-backed authentication and live updates',
        ],
        tags: ['Django', 'React', 'Paystack', 'Firebase', 'WebSockets'],
    },
    {
        name: 'Fina Locs',
        card: finalocsCard,
        images: [finalocs, finalocs2, finalocs3],
        meta: 'Accra | 2025',
        role: 'Client | booking site',
        description: 'The official booking website for Fina Locs a brand-focused storefront where clients browse services and book appointments through a streamlined checkout.',
        link: 'https://finalocs.com/',
        features: [
            'Booking flow built around the Fina Locs service menu',
            'Streamlined e-commerce checkout',
            'Responsive, brand-focused interface',
        ],
        tags: ['React', 'E-commerce', 'Bookings'],
    },
]

export const articles = [
    {
        id: 2,
        title: 'Perfectionism vs Consistency',
        excerpt: 'Exploring the balance between striving for perfection and maintaining consistent delivery in software development.',
        date: 'Jan 20, 2026',
        category: 'Productivity',
        readTime: '3 min',
        link: 'https://substack.com/@izaacjnr/p-185241198',
    },
    {
        id: 1,
        title: 'React Performance Optimization',
        excerpt: 'Advanced techniques to make React applications render less, load faster and feel instant.',
        date: 'Dec 10, 2025',
        category: 'React',
        readTime: '6 min',
        link: '',
    },
    {
        id: 3,
        title: 'Full-Stack Development Best Practices',
        excerpt: 'A practical guide to building scalable full-stack applications with modern tooling.',
        date: 'Nov 5, 2025',
        category: 'Development',
        readTime: '5 min',
        link: '',
    },
]

export const testimonials = [
    {
        name: 'Asamoah Daniel',
        role: 'Project Manager',
        company: 'Tech Innovations Inc.',
        content: 'Isaac delivered an exceptional web application that exceeded all our expectations. His attention to detail and problem-solving skills are outstanding.',
    },
    {
        name: 'Alexis Darko',
        role: 'CEO',
        company: 'StartUp',
        content: 'Working with Isaac was a game-changer for our business. His front-end expertise and ability to translate requirements into scalable solutions is remarkable.',
    },
    {
        name: 'David Tetteh',
        role: 'Project Lead',
        company: 'Creative Studios',
        content: "Isaac doesn't just code, he collaborates. His understanding of both technical and design aspects made our project incredibly successful.",
    },
    {
        name: 'Prosper Kudjo',
        role: 'CTO',
        company: 'Digital Enterprises',
        content: 'Your expertise in frontend development and building scalable, user-friendly interfaces made a significant impact on our project. Highly recommend.',
    },
]
