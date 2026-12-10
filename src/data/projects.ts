export type Project = {
  /** File name shown in the explorer and used in `?file=` */
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  demo: string;
  github: string;
  image: string;
  caseStudy: {
    challenge: string;
    architecture: string;
    learnings: string;
  };
};

export const projects: Project[] = [
  {
    slug: "prostore.tsx",
    category: "e-commerce",
    title: "ProStore",
    description:
      "A full-stack e-commerce platform and back-office built with the Next.js 16 App Router, covering the whole loop from browsing and checkout to fulfilment, reviews and an admin dashboard.",
    tags: ["Next.js 16", "TypeScript", "Prisma", "Neon", "Auth.js", "Stripe", "PayPal"],
    demo: "https://prostore.mohamedsamy.engineer/",
    github: "https://github.com/Mohamed-samy0/prostore",
    image: "/projects/prostore.webp",
    caseStudy: {
      challenge:
        "Building an end-to-end commerce system rather than a static template: persistent guest carts that merge into the user's cart on sign-in, a multi-step checkout with multiple payment providers (PayPal, Stripe, Cash on Delivery), and an admin dashboard to manage products, orders and users.",
      architecture:
        "Built on the Next.js 16 App Router, with Server Actions handling every mutation instead of a separate REST layer, and API routes kept only for NextAuth, Stripe webhooks and UploadThing. Route groups separate the storefront, auth, user area and admin. Prisma 7 models the commerce domain over Neon PostgreSQL with precise Decimal types for money, Auth.js v5 handles credentials auth, and a proxy.ts guards protected routes and issues the guest cart cookie. Forms are validated end-to-end with React Hook Form and Zod, and receipts go out through Resend with React Email.",
      learnings:
        "Keeping mutations in colocated Server Actions removes the need for a hand-written API layer, and confirming Stripe payments through webhooks is more reliable than trusting the client. Modelling money as Decimal and validating with Zod on both sides keeps the checkout flow predictable.",
    },
  },
  {
    slug: "nextstore.tsx",
    category: "e-commerce",
    title: "NextStore Platform",
    description:
      "A production-ready e-commerce solution built with Next.js 15 App Router, featuring server-side rendering, real-time payments, and enterprise-grade authentication.",
    tags: ["Next.js 15", "TypeScript", "Prisma", "Supabase", "Stripe", "Clerk"],
    demo: "https://nextjs-store-project-alpha.vercel.app/",
    github: "https://github.com/Mohamed-samy0/nextjs-store-project",
    image: "https://github.com/user-attachments/assets/451095a4-b505-4f8e-93db-47b8de08ca91",
    caseStudy: {
      challenge:
        "Building a secure, scalable e-commerce platform that handles real-time payments, persistent carts, and prevents duplicate orders, all while keeping the client JS bundle size minimal for peak performance.",
      architecture:
        "Architected around Next.js 15 App Router using Server Components by default to eliminate hydration costs. Integrated Prisma as a type-safe ORM over a managed Supabase PostgreSQL database. Handled payments securely via Stripe webhooks rather than relying on brittle redirect URLs.",
      learnings:
        "Relying on server-side webhooks for payment confirmation is critical for reliability. Utilizing Prisma over direct SQL eliminated runtime errors by providing end-to-end type safety across the API and DB layers.",
    },
  },
  {
    slug: "wild-oasis-dashboard.tsx",
    category: "dashboard",
    title: "The Wild Oasis Dashboard",
    description:
      "A full-stack internal hotel management dashboard built for staff to manage cabins, bookings, and guests seamlessly.",
    tags: ["React 19", "React Query", "Supabase", "Styled Components"],
    demo: "https://the-wild-oasis-kohl-eight.vercel.app/dashboard",
    github: "https://github.com/mohamed-samy0/the-wild-oasis",
    image: "https://github.com/user-attachments/assets/ff31e445-5f9f-4764-a250-8a757d470b1d",
    caseStudy: {
      challenge:
        "Creating a performant, data-heavy dashboard for hotel staff to manage bookings, filter guest statuses, and handle cabin management with direct image uploads, all while maintaining a smooth and interactive UI.",
      architecture:
        "Built with React 19 and Vite. Utilized TanStack React Query for robust remote state management, caching, and optimistic UI updates. Supabase powered the PostgreSQL database, Authentication, and Storage for high-quality images. Used Recharts for dynamic data visualization.",
      learnings:
        "React Query drastically simplifies remote state management, making the app feel native and incredibly fast. Combining it with Supabase as a Backend-as-a-Service allows for rapid, secure development of complex internal tools.",
    },
  },
  {
    slug: "wild-oasis-portal.tsx",
    category: "booking",
    title: "The Wild Oasis Portal",
    description:
      "A luxurious customer-facing cabin booking platform where users can explore cabins, make reservations, and share experiences.",
    tags: ["Next.js 15", "NextAuth", "Tailwind CSS", "Server Actions"],
    demo: "https://the-rustic-haven-booking.vercel.app/",
    github: "https://github.com/mohamed-samy0/the-wild-oasis-website",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
    caseStudy: {
      challenge:
        "Designing a seamless reservation system with interactive date selection to prevent double-bookings, alongside engineering a custom full-stack review and rating system from scratch.",
      architecture:
        "Leveraged Next.js App Router with Server Components and Server Actions for data mutations without client-side JS overhead. Integrated NextAuth.js for secure Google OAuth login. Designed a relational database in Supabase linking Cabins, Guests, Bookings, and Reviews.",
      learnings:
        "Next.js Server Actions significantly streamline data mutation workflows (like adding/deleting reviews) and instantly update the UI using revalidatePath. Relational data modeling is key to a robust backend architecture.",
    },
  },
  {
    slug: "fast-react-pizza.tsx",
    category: "web app",
    title: "Fast React Pizza Co.",
    description:
      "A modern, highly interactive web application for ordering pizzas, featuring custom UI redesign and fluid animations.",
    tags: ["React Router", "Redux Toolkit", "Framer Motion", "Tailwind"],
    demo: "https://fast-react-pizza-co-olive.vercel.app/",
    github: "https://github.com/Mohamed-samy0/Fast-React-Pizza-Co.",
    image: "https://github.com/user-attachments/assets/6d311556-b06a-4cb5-bc58-daae76bcf014",
    caseStudy: {
      challenge:
        "Building a complex cart and ordering system that stays perfectly in sync across routes without loading spinners, while delivering a premium UX with buttery-smooth animations and reverse-geocoding.",
      architecture:
        "Utilized React Router's modern loaders and actions for 'fetch-before-render' data fetching. Redux Toolkit manages global cart state. Framer Motion drives staggered list animations and spring-based reveals, all styled with Tailwind CSS v4.",
      learnings:
        "Fetching data within routing mechanisms (loaders/actions) provides a vastly superior UX compared to traditional fetch-on-render patterns. Purposeful animations elevate the perceived performance and premium feel of the app.",
    },
  },
];
