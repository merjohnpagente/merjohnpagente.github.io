export type ProjectBackend = {
    name: string
    description: string
    points: string[]
}

export type ProjectMeta = {
    label: string
    value: string
}

export type Project = {
    id: string
    title: string
    tag: string
    image: string
    summary: string
    fit?: 'contain' | 'cover'
    demoLabel?: string
    about: string
    stack?: string[]
    backend?: ProjectBackend
    meta: ProjectMeta[]
    features: string[]
    demo: string | null
    source: string | null
}

export const PROJECTS: Project[] = [
    {
        id: 'tiny-kingdom',
        title: 'Tiny Kingdom',
        tag: 'Mobile App',
        image: 'assets/tinykingdom.png',
        summary: 'A pixel-art Android game: hold the castle for as long as you can.',
        fit: 'contain',
        about: 'Tiny Kingdom is a pixel-art game for Android where the goal is to hold the castle for as long as you can. You tap the grass to move your warrior around the kingdom. It is free to download as an APK.',
        meta: [
            { label: 'Type', value: 'Mobile Game' },
            { label: 'Platform', value: 'Android' },
            { label: 'Download', value: 'Free APK, 46 MB' },
        ],
        features: [
            'Defend the castle for as long as you can',
            'Tap the grass to move the warrior',
            'Pixel-art kingdom',
        ],
        demo: 'https://merjohnpagente.github.io/tiny-kingdom-site/',
        demoLabel: 'Live Page',
        source: null,
    },
    {
        id: 'synctimer',
        title: 'SyncTimer',
        tag: 'Web App',
        image: 'assets/synctimer.png',
        summary: 'One shared countdown for every screen. A host runs the clock and everyone in the room sees the same time, synced live.',
        about: "SyncTimer keeps one countdown identical across phones, laptops and tablets. The host creates a room, sets the clock and shares a room code, an invite link or a QR code; viewers join read-only and see large, easy-to-read digits from across the room. Only the host can control the timer, and that is enforced by database security rules rather than just hidden buttons. The same codebase ships as a website and as an Android app, so it works for workouts, classes, meetings and workshops alike.",
        stack: ['React', 'Vite', 'Firebase Realtime Database', 'Capacitor', 'CSS'],
        backend: {
            name: 'Firebase Realtime Database + Anonymous Auth',
            description: 'The host writes a shared end timestamp and status once per action, and every client renders the remaining time from that live subscription. Anonymous sign-in keeps joining friction-free, while security rules make sure only the host can write to a room.',
            points: [
                'Host-only writes enforced by database security rules',
                'Live presence tracking of connected participants',
                'Reconnecting devices converge on the same time',
            ],
        },
        meta: [
            { label: 'Type', value: 'Web App' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Real-time synced countdown' },
            { label: 'Platform', value: 'Web and Android' },
        ],
        features: [
            'Host dashboard to start, pause, resume, reset and end a session',
            'Room code, copyable invite link and QR join',
            'Read-only viewer screen with fullscreen support',
            'Live connection status and participant count',
            'Finish alarm when the countdown ends',
            'Android app built from the same codebase',
        ],
        demo: 'https://johntimer.vercel.app/',
        source: null,
    },
    {
        id: 'fitcore',
        title: 'FitCore Gym Management',
        tag: 'Web App',
        image: 'assets/fitcore.png',
        summary: 'A full gym management system with membership tracking, billing, class scheduling and trainer management.',
        fit: 'contain',
        about: "A complete gym management system built to run the day-to-day operations of a fitness business in one place. Instead of juggling spreadsheets for members, classes and staff, everything lives inside a single dashboard, from the moment a new member signs up to the moment their plan needs renewing. Member profiles, membership plans, class schedules and trainer assignments stay connected, so front-desk staff can answer a question without opening five different tools. The interface was designed to be quick to scan, because gym staff usually work in a hurry between clients, and every extra click is a member waiting at the counter.",
        stack: ['HTML5', 'CSS3', 'JavaScript', 'Firebase Auth', 'Cloud Firestore'],
        backend: {
            name: 'Firebase (Auth + Cloud Firestore)',
            description: 'FitCore is fully Firebase-backed. Firebase Authentication handles sign-in and role-based access, while Cloud Firestore stores members, plans, classes and trainers, with real-time listeners keeping every open dashboard in sync.',
            points: [
                'Firebase Authentication for sign-in and role-based access',
                'Cloud Firestore collections for members, plans, classes and trainers',
                'Real-time listeners keep the dashboard in sync across devices',
            ],
        },
        meta: [
            { label: 'Type', value: 'Web App' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Operations dashboard' },
            { label: 'Backend', value: 'Firebase (Auth + Firestore)' },
        ],
        features: [
            'Member registration with complete profiles and contact details',
            'Membership plans, statuses and renewal tracking',
            'Billing, payments and walk-in records',
            'Class scheduling with time slots, capacity and assigned trainers',
            'Trainer management and session assignment',
            'Admin dashboard summarising members, classes and revenue',
            'Searchable tables so staff can find any record in seconds',
        ],
        demo: 'https://fitcoregyms.vercel.app',
        source: null,
    },
    {
        id: 'fitcore-app',
        title: 'FitCore GMS Mobile App',
        tag: 'Mobile App',
        image: 'assets/fitcore-app.png',
        summary: 'The Android app for the FitCore gym management system. Members show a daily-rotating check-in QR, renew by GCash and track workouts; staff scan the door and confirm payments.',
        fit: 'contain',
        about: "FitCore GMS Mobile is the Android companion to the FitCore gym management system, built with Flutter on the same Firebase data as the web app. A member opens it at the gym entrance to show a signed QR code that changes every day, checks when their plan expires, renews by GCash and logs workouts and body measurements. Front-desk staff use the same app to scan member QR codes, confirm payments and record walk-ins, while trainers handle session requests and the owner sees every branch. Each role gets its own set of tabs, and members stay in the branch they registered at. The look is dark and high-contrast with an electric lime accent, so the check-in code and membership status stay legible at arm's length.",
        stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Vercel Functions'],
        backend: {
            name: 'Firebase Auth + Cloud Firestore',
            description: 'The app shares its data with the FitCore web system through Firebase Authentication and Cloud Firestore, so a payment confirmed on the phone appears in web billing straight away. Small serverless functions on Vercel check member QR codes and handle GCash proof uploads, and the Firestore cache keeps screens usable on slow connections.',
            points: [
                'Firebase Authentication with email and Google sign-in',
                'Role-based access for admin, staff, trainer and member',
                'Daily-rotating signed QR so screenshots cannot be reused',
                'Branch-scoped staff and members across multiple gym branches',
                'GCash payment with reference number and receipt upload',
            ],
        },
        meta: [
            { label: 'Type', value: 'Mobile App' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Gym operations on Android' },
            { label: 'Platform', value: 'Android' },
        ],
        features: [
            'Five-step onboarding with branch selection and Google sign-in',
            'Daily-rotating check-in QR for members',
            'Camera QR scanning for staff, with the reason shown when entry is blocked',
            'Membership status: Active, Expiring Soon, Expired or pending payment',
            'Renewal by GCash with reference number and receipt screenshot',
            'Trainer session requests, accepted or declined by the trainer',
            'Workout, goal and body-measurement tracking',
            'Animated exercise library with looping demos',
            'Owner overview of revenue and branch performance',
            'Forgot-password flow with a 6-digit email code',
        ],
        demo: 'https://github.com/merjohnpagente/fitcore-android/releases/latest',
        demoLabel: 'Download APK',
        source: null,
    },
    {
        id: 'classcast',
        title: 'ClassCast',
        tag: 'Website',
        image: 'assets/classcast.png',
        summary: 'Offline classroom casting: turn a phone or laptop into a local server and keep every student on the same page, with no internet.',
        about: "ClassCast is an offline classroom casting platform. The teacher's phone or laptop becomes the classroom server: students join over the same Wi-Fi or hotspot and follow the presentation live. It opens real PDF, PowerPoint, Word, Excel, image and video files, and keeps every screen on the same page without an internet connection or an account. It solves a common classroom problem: with no projector, TV or Wi-Fi, students cannot see the slides or follow the discussion of the teacher or reporter. With ClassCast, each student follows along on their own device over a hotspot.",
        stack: ['Flutter', 'Dart', 'Shelf', 'WebSocket', 'HTML/CSS/JS'],
        backend: {
            name: 'Dart Shelf server + WebSocket',
            description: 'The host device runs a Dart Shelf HTTP server and pushes page changes to students over WebSocket. Everything stays on the local network, with no cloud database, no accounts and no internet required.',
            points: [
                'Laptop-hosted Shelf HTTP + WebSocket server',
                'REST endpoints for session state and shared documents',
                'Works over Wi-Fi or a phone hotspot',
            ],
        },
        meta: [
            { label: 'Type', value: 'Website' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Offline classroom casting' },
            { label: 'Platform', value: 'Flutter (web, Android, Windows, iOS)' },
        ],
        features: [
            'Live session broadcasting from the teacher device',
            'PDF, PowerPoint, Word, Excel, image and video support',
            'Real-time page sync for every student',
            'Join by QR code or local address',
            'No internet, accounts or cloud storage',
            'Runs on web, Android, Windows and iOS',
        ],
        demo: 'https://classcastmjdev.vercel.app',
        source: null,
    },
    {
        id: 'johnfood',
        title: 'Johnfood Delivery',
        tag: 'Website',
        image: 'assets/johnfood.png',
        summary: 'A food ordering and delivery website with menus, a live cart, checkout and order tracking.',
        about: "A food ordering and delivery website where customers browse restaurant menus, discover meals and place orders for delivery or pickup. The experience is built around the decisions people actually make when they are hungry: what looks good, how much it costs, and how long until it arrives. Menus are organised so dishes are easy to scan, the cart keeps totals visible while items are added, and the checkout flow stays short so nobody abandons an order halfway through. Order tracking closes the loop by showing exactly what stage the food is in, from confirmation to the moment it leaves the kitchen.",
        stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'HTML/CSS/JS'],
        backend: {
            name: 'Firebase (Spark plan)',
            description: 'Authentication and order data run on Firebase Auth and Cloud Firestore. The Spark plan keeps it zero-cost; prices are calculated on the client because Cloud Functions require a paid plan.',
            points: [
                'Email/password and Google sign-in',
                'Firestore for menu, cart and order data',
                'Client-side price calculation on the free plan',
            ],
        },
        meta: [
            { label: 'Type', value: 'Website' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Food ordering flow' },
            { label: 'Backend', value: 'Firebase' },
        ],
        features: [
            'Restaurant menus organised by category',
            'Dish cards with prices and short descriptions',
            'Shopping cart with quantity controls and running totals',
            'Delivery and pickup options at checkout',
            'Order tracking from confirmation to delivery',
            'Short, low-friction checkout flow',
        ],
        demo: 'https://johnfoodland.vercel.app',
        source: null,
    },
    {
        id: 'momentum',
        title: 'Momentum',
        tag: 'Web App',
        image: 'assets/momentum.png',
        summary: 'A single-file gym management system for members, memberships, payments and check-ins.',
        about: 'Momentum is a gym management system built as a single HTML file. It brings member records, membership plans, payments, check-ins and activity logs into one dashboard, so front-desk staff can handle daily operations without switching tools. The interface uses a dark, high-contrast layout with a lime accent, designed to stay readable during quick transactions.',
        stack: ['HTML5', 'CSS3', 'JavaScript'],
        backend: {
            name: 'Browser localStorage',
            description: 'All data is stored in the browser with localStorage. There is no server or database, which keeps the demo self-contained and easy to run anywhere.',
            points: [
                'Single-file HTML app with inline CSS and JavaScript',
                'Data persists locally between visits',
                'No server, account or database required',
            ],
        },
        meta: [
            { label: 'Type', value: 'Web App' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Gym operations' },
            { label: 'Storage', value: 'localStorage' },
        ],
        features: [
            'Member registration and profiles',
            'Membership plans and expiry tracking',
            'Payment records and receipts',
            'QR-based member check-in',
            'Activity log and daily overview',
            'Single-file app with localStorage',
        ],
        demo: 'https://merjohnpagente.github.io/MOMENTUM/',
        source: null,
    },
    {
        id: 'gorilla-gym',
        title: 'Gorilla Gym',
        tag: 'Web App',
        image: 'assets/gorillagym.png',
        summary: 'Flutter-based gym management. Strength · Focus · Discipline. Manages members, billing, trainers and check-ins.',
        about: 'A Flutter-based gym management app built around Strength · Focus · Discipline, covering the daily work of running a gym. Members, billing, trainers and check-ins all live in one place, so the front desk can handle a walk-in, a renewal and a trainer schedule without leaving the app. Built with Flutter, the same interface runs on web and mobile, which matters in a gym where staff move between a desk computer and a phone. The visual language is bold and high-contrast, matching the energy of the brand while keeping the data readable.',
        stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
        backend: {
            name: 'Firebase Auth + Cloud Firestore',
            description: 'The Flutter app uses Firebase Authentication for sign-in and Cloud Firestore for members, billing, trainers and check-ins. The same codebase targets web and mobile.',
            points: [
                'Firebase Authentication with role-based profiles',
                'Cloud Firestore for gym data',
                'Flutter web build hosted on GitHub Pages',
            ],
        },
        meta: [
            { label: 'Type', value: 'Web App' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Gym operations' },
            { label: 'Backend', value: 'Firebase' },
        ],
        features: [
            'Member management and profiles',
            'Billing and payment records',
            'Trainer management',
            'Member check-ins',
            'Built with Flutter for web and mobile',
            'Single interface for daily front-desk work',
        ],
        demo: 'https://merjohnpagente.github.io/gorillagymapp/',
        source: null,
    },
    {
        id: 'spotify',
        title: 'Spotify',
        tag: 'Web App',
        image: 'assets/spotify.png',
        summary: 'Spotify-inspired streaming UI: dark theme, browse, search and play ad-free audio from YouTube.',
        about: 'A Spotify-inspired streaming interface with a dark theme, built to browse, search and play music with ad-free audio. The design follows the familiar streaming layout: a persistent sidebar for playlists, a main area for albums and tracks, and a player bar that stays within reach, so anyone who has used a music app already knows where everything is. Playback pulls audio through YouTube, which keeps the library large while avoiding ads. The result is a fast, familiar listening experience that focuses on the music instead of the interface.',
        stack: ['Flutter', 'Dart', 'Node.js', 'Express', 'MongoDB', 'yt-dlp'],
        backend: {
            name: 'Node.js + Express + MongoDB',
            description: 'The Express backend searches YouTube with yt-dlp, extracts direct audio streams and serves them to the Flutter client. MongoDB stores accounts, likes, history and playlists.',
            points: [
                'Express REST API',
                'yt-dlp for ad-free YouTube audio',
                'MongoDB for users, likes, history and playlists',
                'Auth, rate limiting and upload middleware',
            ],
        },
        meta: [
            { label: 'Type', value: 'Web App' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Streaming UI' },
            { label: 'Backend', value: 'Node.js + Express + MongoDB' },
        ],
        features: [
            'Dark, Spotify-style interface',
            'Browse and search the music library',
            'Playback using YouTube audio, ad-free',
            'Persistent player bar with track controls',
            'Likes, history and playlists',
            'Responsive layout for phone and desktop',
        ],
        demo: 'https://merjohnpagente.github.io/spotify/',
        source: null,
    },
    {
        id: 'saristore',
        title: 'SariStore',
        tag: 'Web App',
        image: 'assets/saristore.png',
        summary: 'Inventory, selling and utang (credit) tracking for sari-sari stores, with a React dashboard on top of a Laravel and MySQL API.',
        about: 'SariStore is a full-stack inventory and selling system built for small neighborhood stores. The dashboard opens with a daily snapshot of sales, profit and the utang (credit) customers still owe, followed by catalog totals, low-stock and expiring-soon alerts, and a stock overview chart. From the sidebar the owner can record sales, manage products and categories, adjust stock, track cash, work with suppliers and read reports. The React frontend talks to a Laravel API backed by MySQL, with role-based access and a forced password change on first login, so the store data stays protected.',
        stack: ['React', 'Vite', 'Tailwind CSS', 'Laravel', 'PHP', 'MySQL'],
        backend: {
            name: 'Laravel API + MySQL',
            description: 'The Laravel backend exposes the REST API behind the dashboard and stores products, categories, stock, sales, utang records and suppliers in MySQL. Migrations and seeders create the schema and starter data, and setup scripts for Windows and Linux/macOS build the full Laravel app from the repository files.',
            points: [
                'REST API for products, sales, utang, stock and reports',
                'MySQL database with migrations and seed data',
                'Role-based access with a password change required on first login',
                'Production checklist and backup guidance',
            ],
        },
        meta: [
            { label: 'Type', value: 'Web App' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Store inventory, selling and utang' },
            { label: 'Backend', value: 'Laravel + MySQL' },
        ],
        features: [
            'Daily dashboard with sales, profit and utang owed',
            'Low-stock and expiring-soon alerts',
            'Stock overview chart by product',
            'Sell screen for recording sales',
            'Utang (credit) tracking per customer',
            'Products, categories, suppliers and stock management',
            'Cash and reports sections',
            'Role-based login with admin password set up through environment config',
            'One-command backend setup scripts for Windows and Linux/macOS',
        ],
        demo: 'https://saristoreinventory.gt.tc/',
        source: null,
    },
    {
        id: 'migcanaway',
        title: 'Barangay Migcanaway Resident Survey',
        tag: 'Web App',
        image: 'assets/migcanaway.png',
        summary: 'A resident survey and assistance tracking system for Barangay Migcanaway, Tangub City, with a public survey page and an admin dashboard.',
        fit: 'contain',
        about: 'Barangay Migcanaway Resident Survey is a web-based system that helps the barangay keep its resident records updated. Residents can take the survey online and check the status of their submission from the public home page, while barangay staff log in to an admin dashboard to review residents, record assistance given, read summary reports and export the data. The survey captures name, birthday, sex, civil status, work, purok, PWD status and the kind of help a household needs, so aid such as food packs, medical help, cash aid and livelihood support can be tracked fairly per purok. The React frontend talks to a Laravel API, and the barangay can back up and restore the database from inside the app.',
        stack: ['React', 'Vite', 'Tailwind CSS', 'Laravel', 'PHP', 'SQLite'],
        backend: {
            name: 'Laravel API + SQLite',
            description: 'The Laravel backend serves a REST API secured with Laravel Sanctum token authentication. Residents and their assistance records are stored in SQLite through migrations, with form requests validating every submission and resources shaping the JSON the React app reads.',
            points: [
                'Sanctum token login for barangay staff',
                'Residents and assistance records with validation and cascading deletes',
                'Dashboard and reports endpoints with per-purok summaries',
                'CSV export of residents',
                'In-app database backup, download and restore',
            ],
        },
        meta: [
            { label: 'Type', value: 'Web App' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Resident survey and aid tracking' },
            { label: 'Backend', value: 'Laravel + SQLite' },
        ],
        features: [
            'Public home page with Take the Survey and Check Status',
            'Resident survey form with automatic age from birthday',
            'Purok-based records across 5 puroks',
            'Admin dashboard, residents list and reports summary',
            'Assistance records per resident (program, item, amount, date)',
            'Needs tracking: Food Pack, Medical, Cash Aid, Livelihood',
            'CSV export of resident data',
            'Database backup and restore from the app',
            'Responsive layout for phone and desktop',
        ],
        demo: 'https://barangaymigcanaway.vercel.app/',
        source: null,
    },
    {
        id: 'trackmate',
        title: 'Trackmate',
        tag: 'Website',
        image: 'assets/trackmate.png',
        summary: 'Consent-based live location sharing for Android. See the people you approve on a map, with battery level, online status and a history trail.',
        fit: 'contain',
        about: 'Trackmate lets you share your live location with the people you approve and see theirs on a map, with battery level, online status and a history trail. Nothing is shared without consent: you invite someone by email, they accept or decline, and either side can stop sharing with one tap while an always-visible banner shows the current status. Beyond live sharing, the app records trails offline and syncs them later, finds nearby devices over Bluetooth Low Energy, and has a Lost Mode that sends a lost phone\'s position only to its owner. A landing page with a one-time GCash payment handles distribution of the Android APK.',
        stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firebase Realtime Database', 'SQLite', 'Vercel'],
        backend: {
            name: 'Firebase Auth + Realtime Database',
            description: 'Firebase Authentication handles sign-in, and Realtime Database security rules keep every record private to its owner. Invites, sharing sessions and live positions are stored per user, while serverless functions on Vercel create the GCash checkout, verify payment and release the APK download.',
            points: [
                'Email and password sign-in with owner-only data rules',
                'Invite, accept and stop flow for consent-based sharing',
                'Offline trail recording in SQLite with automatic sync',
                'Encrypted reports for Lost Mode and community finding',
                'Vercel functions for GCash checkout and payment verification',
            ],
        },
        meta: [
            { label: 'Type', value: 'Website' },
            { label: 'Role', value: 'Design & Development' },
            { label: 'Focus', value: 'Consent-based location sharing' },
            { label: 'Platform', value: 'Android' },
        ],
        features: [
            'Live location on a map with battery level and online status',
            'Invite by email with accept, decline and one-tap stop',
            'Always-visible banner showing the sharing status',
            'Offline trail recording with automatic sync and history',
            'Bluetooth Low Energy nearby finding',
            'Lost Mode with an optional message and contact for the finder',
            'Community reports from helpers, off by default',
            'In-app update banner for new versions',
            'Landing page with one-time GCash payment',
        ],
        demo: 'https://trackmatemjsdev.vercel.app/',
        source: null,
    },
]

export function getProject(id: string): Project | null {
    return PROJECTS.find((project) => project.id === id) || null
}
