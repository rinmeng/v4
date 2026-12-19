import { StaticImageData } from 'next/image'

// Import all logos
import ViteLogo from '@/assets/logos/vite-svgrepo-com.svg'
import ReactLogo from '@/assets/logos/react-svgrepo-com.svg'
import TailwindCSSLogo from '@/assets/logos/tailwindcss-icon-svgrepo-com.svg'
import ExpressLogo from '@/assets/logos/express-svgrepo-com.svg'
import ShadCNUILogo from '@/assets/logos/shadcnui-white.svg'
import DockerLogo from '@/assets/logos/docker-svgrepo-com.svg'
import NodeJSLogo from '@/assets/logos/node-js-svgrepo-com.svg'
import HTML5Logo from '@/assets/logos/html-5-svgrepo-com.svg'
import CSS3Logo from '@/assets/logos/css-svgrepo-com.svg'
import GitLogo from '@/assets/logos/git-svgrepo-com.svg'
import PostgreSQLLogo from '@/assets/logos/postgresql-svgrepo-com.svg'
import JavaScriptLogo from '@/assets/logos/javascript-svgrepo-com.svg'
import TypeScriptLogo from '@/assets/logos/typescript-svgrepo-com.svg'
import VercelLogo from '@/assets/logos/vercel-fill-white.svg'
import SupabaseLogo from '@/assets/logos/supabase-seeklogo.svg'
import JavaLogo from '@/assets/logos/java-svgrepo-com.svg'
import AndroidStudioLogo from '@/assets/logos/androidstudio-svgrepo-com.svg'
import FirebaseLogo from '@/assets/logos/firebase-svgrepo-com.svg'
// import PythonLogo from "@/assets/logos/python-svgrepo-com.svg";
import GitHubLogo from '@/assets/logos/github-white.svg'
import MySQLLogo from '@/assets/logos/mysql-svgrepo-com.svg'
import CSharpLogo from '@/assets/logos/csharp-svgrepo-com.svg'
import UnityLogo from '@/assets/logos/unity-svgrepo-com.svg'
import NextJSLogo from '@/assets/logos/next-js-svgrepo-com.svg'

// import images
import KDT from '@/assets/projects/KDT.png'
import tsengphoto from '@/assets/projects/tsengphoto.png'
import tsengphoto_2 from '@/assets/projects/tsengphoto-2.png'
import tsengphoto_3 from '@/assets/projects/tsengphoto-3.png'
import tsengphoto_4 from '@/assets/projects/tsengphoto-4.png'
import RM from '@/assets/projects/RM.png'
import PC8TH from '@/assets/projects/PC8TH.png'
import CTMS from '@/assets/projects/CTMS.png'
import HIKELOWNA from '@/assets/projects/HIKELOWNA.png'
import PHIL331 from '@/assets/projects/PHIL331.png'
import COSC416 from '@/assets/projects/COSC416.png'
import SEAC from '@/assets/projects/SEAC.png'
import NSSS from '@/assets/projects/NSSS.png'

export interface Stack {
  name: string
  logo: StaticImageData
  mono?: boolean // white logo, inverted in light mode
}

const Vite: Stack = { name: 'Vite', logo: ViteLogo }
const React: Stack = { name: 'React', logo: ReactLogo }
const TailwindCSS: Stack = { name: 'Tailwind CSS', logo: TailwindCSSLogo }
const Express: Stack = { name: 'Express', logo: ExpressLogo, mono: true }
const ShadCNUI: Stack = { name: 'shadcn/ui', logo: ShadCNUILogo, mono: true }
const Docker: Stack = { name: 'Docker', logo: DockerLogo }
const NodeJS: Stack = { name: 'Node.js', logo: NodeJSLogo }
const HTML5: Stack = { name: 'HTML5', logo: HTML5Logo }
const CSS3: Stack = { name: 'CSS3', logo: CSS3Logo }
const Git: Stack = { name: 'Git', logo: GitLogo }
const PostgreSQL: Stack = { name: 'PostgreSQL', logo: PostgreSQLLogo }
const JavaScript: Stack = { name: 'JavaScript', logo: JavaScriptLogo }
const TypeScript: Stack = { name: 'TypeScript', logo: TypeScriptLogo }
const Vercel: Stack = { name: 'Vercel', logo: VercelLogo, mono: true }
const Supabase: Stack = { name: 'Supabase', logo: SupabaseLogo }
const Java: Stack = { name: 'Java', logo: JavaLogo }
const AndroidStudio: Stack = {
  name: 'Android Studio',
  logo: AndroidStudioLogo,
  mono: true,
}
const Firebase: Stack = { name: 'Firebase', logo: FirebaseLogo }
const GitHub: Stack = { name: 'GitHub', logo: GitHubLogo, mono: true }
const MySQL: Stack = { name: 'MySQL', logo: MySQLLogo, mono: true }
const CSharp: Stack = { name: 'C#', logo: CSharpLogo }
const Unity: Stack = { name: 'Unity', logo: UnityLogo, mono: true }
const NextJS: Stack = { name: 'Next.js', logo: NextJSLogo, mono: true }

export interface ProjectFragmentProps {
  title: string
  stacks?: Stack[]
  images: StaticImageData[]
  summary: string
  description: string
  link?: string
  github_link?: string
}

export const projects: ProjectFragmentProps[] = [
  {
    title: 'Tseng Photo',
    images: [tsengphoto, tsengphoto_2, tsengphoto_3, tsengphoto_4],
    summary:
      'Portfolio and booking site for a photographer. Moving it off Squarespace cut the yearly cost from $280 to $35.',
    description: `A photography portfolio and booking site for a real client. It used to run on Squarespace for $280 a year. Now it costs $35, and that's only the domain.

I picked every part of the stack for its free tier: Vercel for hosting, Supabase for the database, UploadThing for files, and a Google Drive image proxy I wrote so we never pay for storage. Photos come from two sources and are sorted into groups, then collections, then images, and every upload gets compressed to WebP.

Vercel caps image transformations, so I built an image component that checks for a 402 first and falls back to a plain <img> tag. The photos load even when the quota runs out.

The client and I went through several rounds of design and requirements together.`,
    link: 'https://tsengphoto.ca',
    github_link: 'https://github.com/rinmeng/tsengphoto',
    stacks: [
      NextJS,
      Supabase,
      Vercel,
      ShadCNUI,
      TailwindCSS,
      TypeScript,
      PostgreSQL,
    ],
  },
  {
    title: "KPop Dance Team's Website",

    images: [KDT],
    summary:
      'Public site for KDT @ SUO, now on its fourth major version. The execs update it themselves through a CMS I built.',
    description: `The public site for KDT @ SUO, now on its fourth major version. I was the club's Digital Producer and lead developer.

I built a custom CMS so the execs can update sponsorships, positions and site content without knowing how to code. They need a developer far less for everyday changes now.`,
    link: 'https://kdtsuo.vercel.app',
    github_link: 'https://github.com/kdtsuo/v4',
    stacks: [
      NextJS,
      Supabase,
      Vercel,
      ShadCNUI,
      TailwindCSS,
      TypeScript,
      PostgreSQL,
    ],
  },
  {
    title: 'next-shadcn-supabase-starter',
    images: [NSSS],
    summary:
      'Open-source Next.js and Supabase starter with login, email verification and protected routes already set up.',
    description: `An open-source starter for full-stack web projects, made so I can skip the setup I kept repeating. Supabase Auth, email verification, protected routes and the middleware proxy work out of the box.

It's built on the Next.js 15 App Router, with a versioned API and a modular structure. I used it for Tseng Photo's site.`,
    link: 'https://template.rinm.dev',
    github_link: 'https://github.com/rinmeng/next-shadcn-supabase-starter',
    stacks: [
      NextJS,
      Supabase,
      Vercel,
      ShadCNUI,
      TailwindCSS,
      TypeScript,
      PostgreSQL,
    ],
  },
  {
    title: 'Personal Website',
    images: [RM],
    stacks: [
      NextJS,
      Supabase,
      Vercel,
      ShadCNUI,
      TailwindCSS,
      TypeScript,
      PostgreSQL,
    ],
    summary:
      'This site. Five versions so far, each built from scratch, starting with plain HTML and CSS.',
    description: `This site has had five versions, each built from scratch. The first was plain HTML and CSS; this one is Next.js, TypeScript and shadcn/ui. Each version used whatever I was learning at the time, so you can see how I've changed as a developer.`,
    link: 'https://rinmeng.vercel.app',
    github_link: 'https://github.com/rinmeng/v4-rinmeng',
  },
  {
    title: 'CTMS',
    images: [CTMS],
    stacks: [
      HTML5,
      CSS3,
      Vite,
      React,
      JavaScript,
      NodeJS,
      Express,
      PostgreSQL,
      Git,
      GitHub,
      Docker,
    ],
    summary:
      'Task management system with user roles, built for a course. I was Scrum Master and the only full-stack developer.',
    description: `A task management system with role-based access, built with a team for a course project. I was the Scrum Master and the only full-stack developer.

It was my first real look at REST APIs and full-stack architecture: a React frontend, a Node.js and Express backend, and PostgreSQL, all running in Docker.`,
    github_link: 'https://github.com/rinmeng/NodeNinjas',
  },
  {
    title: "SEACSUO's Website",

    images: [SEAC],
    summary:
      'Site for the South East Asian Club at UBC Okanagan, with a CMS for events, merch and announcements.',
    description: `The website for the South East Asian Club (SEAC) at UBC Okanagan. I led the design and development.

It has a public site and a custom CMS I built, where the execs manage events, merchandise and announcements, so routine updates don't have to wait for a developer.`,
    link: 'https://seacsuo.vercel.app',
    github_link: 'https://github.com/seacsuo/v2',
    stacks: [
      NextJS,
      Supabase,
      Vercel,
      ShadCNUI,
      TailwindCSS,
      TypeScript,
      PostgreSQL,
    ],
  },
  {
    title: '3 Big Booms',
    images: [COSC416],
    stacks: [Unity, CSharp],
    summary:
      'Bomberman as a 2D platformer, made in Unity for a Game Jam. I did the power-ups, enemy AI and weapons.',
    description: `A retro-style Unity game made for a course Game Jam with the theme "twist". Our team's twist was turning Bomberman into a 2D platformer.

I designed and built the core gameplay: power-ups, enemy AI and how the weapons interact. It's published on itch.io.`,
    link: 'https://stewdio.itch.io/3-big-booms',
    github_link: 'https://github.com/eagno/cosc416-Project',
  },
  {
    title: 'PHIL331 Project DCE Surveys',
    images: [PHIL331],
    stacks: [
      HTML5,
      CSS3,
      JavaScript,
      NodeJS,
      Vite,
      React,
      TailwindCSS,
      ShadCNUI,
      Vercel,
      Supabase,
      PostgreSQL,
    ],
    summary:
      'Survey platform for a Philosophy research project. I built the whole thing.',
    description: `A survey platform for a research project in my Philosophy course. I built the whole thing, start to finish.

I wanted the surveys to be easy to take and the data to land cleanly in Supabase. I learned a lot about PostgreSQL Row-Level Security along the way, and about charting data with shadcn/ui.`,
    link: 'https://phil331.vercel.app',
    github_link: 'https://github.com/rinmeng/phil331',
  },

  {
    title: 'PC8TH',
    images: [PC8TH],
    stacks: [
      HTML5,
      CSS3,
      TailwindCSS,
      NodeJS,
      JavaScript,
      Express,
      MySQL,
      Docker,
    ],
    summary:
      'Online store for PC parts, and my introduction to backend work. It got an honorable mention from the professor.',
    description: `An online store for PC parts, built with a partner as an introduction to backend development. It has product listings, a cart, and a MySQL database behind a Node.js and Express API, all in Docker.

The course professor gave it an honorable mention for its execution and depth.`,
    github_link: 'https://github.com/rinmeng/pc8th',
  },
  {
    title: 'hikelowna',
    images: [HIKELOWNA],
    stacks: [Java, AndroidStudio, Firebase],
    summary:
      'Android app for hiking trails around Kelowna, built with a team in Java and Firebase.',
    description: `An Android app for managing hiking trails around Kelowna, built with a team for an Android course. It was my first mobile project.

I learned how to structure an Android app in Java, sync real-time data with Firebase, and share a codebase with a team on a platform I'd never used.`,
    github_link: 'https://github.com/rinmeng/hikelowna',
  },
]
