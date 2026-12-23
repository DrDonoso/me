export const siteConfig = {
  name: "David Rodríguez Donoso",
  handle: "drdonoso",
  title: "Cloud & DevOps Consultant",
  company: "Microsoft",
  companyUrl: "https://www.microsoft.com",
  city: "Barcelona",
  intro:
    "I build cloud platforms for engineering teams and self‑hosted tools for everyday life.",
  description:
    "Portfolio of David Rodríguez Donoso — Cloud & DevOps Consultant at Microsoft, based in Barcelona.",
  accentColor: "#D97706",
  // Use the darker shade for text and buttons on the light background.
  accentTextColor: "#B45309",
  dark: {
    accentColor: "#F59E0B",
    accentTextColor: "#FBBF24",
  },
  photo: "/profile.webp",
  photoFallback: "/profile.jpg",
  photoAlt: "A dog looking at a laptop",
  photoCaption: "My pair programmer",
  social: {
    email: "hello@drdonoso.com",
    linkedin: "https://www.linkedin.com/in/drdonoso",
    github: "https://github.com/DrDonoso",
    twitter: "https://x.com/Dr_Donoso",
    credly: "https://www.credly.com/users/drdonoso",
    telegram: "https://t.me/drdonoso",
    kofi: "https://ko-fi.com/drdonoso",
    untappd: "https://untappd.com/user/DrDonoso",
  },
  contact: {
    heading: "Let's talk",
    text: "Got an interesting problem, a project in mind, or just want to say hi? My inbox is open.",
  },
  aboutMe: [
    "I've spent the last decade building backend systems, from retail apps to data pipelines. These days I help engineering teams design platforms on Azure, automate releases with GitHub and put AI to work in their development workflows.",
    "Off the clock I run a Proxmox homelab, automate the house with Home Assistant and spend far too much time self-hosting things I could have paid for. I share what I build as open source.",
  ],
  skills: {
    "Cloud & delivery": ["Azure", "Kubernetes", "Docker", "Helm", "GitHub Actions", "CI/CD"],
    Development: ["C#", ".NET", "Python", "TypeScript", "PowerShell", "Microservices"],
    "AI & data": ["LLMs", "RAG", "Cosmos DB", "PostgreSQL"],
    Homelab: ["Linux", "Proxmox", "Home Assistant"],
  },
  projects: [
    {
      name: "Timelife",
      featured: true,
      description:
        "Zoom from years to days on a private family timeline of photos, videos and milestones.",
      preview: "timelife",
      previewAlt: "Two timelines meet at a shared Halloween milestone in the demo family’s history",
      link: "https://github.com/DrDonoso/timelife",
      demo: "https://demo.timelife.lauvid.com",
      demoNote: "Sample family, no sign-in",
      skills: ["React", "FastAPI", "PWA"],
    },
    {
      name: "DiskSprawl",
      featured: true,
      description:
        "See what’s filling up your NAS and which folders have grown since your last scan.",
      preview: "disksprawl",
      previewAlt: "DiskSprawl’s treemap of space used by series, movies and other media folders",
      link: "https://github.com/DrDonoso/disksprawl",
      demo: "https://demo.disksprawl.drdonoso.com",
      demoNote: "Sample data, no sign-in",
      skills: ["FastAPI", "SQLite", "Docker"],
    },
    {
      name: "Finlytics",
      description:
        "Use AI to categorise transactions from bank statements and track your investments.",
      preview: "finlytics",
      previewAlt: "Finlytics comparing monthly income and expenses over six months",
      link: "https://github.com/DrDonoso/Finlytics",
      demo: "https://demo.finlytics.drdonoso.com",
      demoNote: "Demo sign-in provided",
      skills: ["Python", "LLMs", "PostgreSQL"],
    },
    {
      name: "Juntia",
      description:
        "Manage shared finances, repairs and events with your neighbours. Try it in Maple Court, a sample community.",
      preview: "juntia",
      previewAlt: "Maple Court’s Kanban board for community repairs and improvements",
      link: "https://github.com/DrDonoso/juntia",
      demo: "https://demo.juntia.drdonoso.com",
      skills: ["TypeScript", "PostgreSQL", "PDF parsing"],
    },
    {
      name: "PowerShell Terminal",
      description:
        "Set up a Windows terminal with my favourite tools, PowerShell modules and dotfiles in one command.",
      preview: "powershell",
      previewAlt: "The PowerShell font preview in Windows Terminal settings",
      link: "https://github.com/DrDonoso/PowershellTerminal",
      skills: ["PowerShell", "winget", "Dotfiles"],
    },
  ],
  experience: [
    {
      company: "Microsoft",
      title: "Cloud & DevOps Consultant",
      roles: [
        {
          dateRange: "Nov 2021 – Present",
          location: "Barcelona, Spain",
          summary:
            "Designing Azure architectures and delivery pipelines for enterprise teams, and helping them build AI tools with retrieval-augmented generation and agents.",
        },
      ],
    },
    {
      company: "Plain Concepts",
      title: "Software Development Engineer",
      roles: [
        {
          dateRange: "May 2020 – Oct 2021",
          location: "Barcelona, Spain",
          summary:
            "Built the backend of Axesor’s credit insurance platform with .NET Core and RabbitMQ, running on Kubernetes in Azure.",
        },
        {
          dateRange: "Jun 2019 – May 2020",
          location: "Frankfurt, Germany",
          summary:
            "Built an Airflow platform on Kubernetes for Axesor’s data pipelines and an application hub for Haworth.",
        },
        {
          dateRange: "Dec 2016 – Jun 2019",
          location: "Barcelona, Spain",
          summary:
            "Built the backend of a retail loyalty app serving millions of customers across Europe, from .NET microservices to automated deployments.",
        },
      ],
    },
    {
      company: "CADTECH (CT Solutions Group)",
      title: "Consultant",
      roles: [
        {
          dateRange: "Nov 2015 – Oct 2016",
          location: "Barcelona, Spain",
          summary: "Advised engineering clients and developed software for them.",
        },
      ],
    },
  ],
  languages: [
    { name: "Catalan", level: "Native" },
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
  ],
  certificationsUrl: "https://www.credly.com/users/drdonoso",
  certifications: [
    {
      name: "Azure AI Fundamentals",
      issuer: "Microsoft",
      code: "AI-900",
      date: "Sep 2024",
    },
    {
      name: "Azure Fundamentals",
      issuer: "Microsoft",
      code: "AZ-900",
      date: "Sep 2024",
    },
    {
      name: "GitHub Advanced Security",
      issuer: "GitHub",
      code: "",
      date: "May 2024",
    },
    {
      name: "DevOps Engineer Expert",
      issuer: "Microsoft",
      code: "AZ-400",
      date: "Apr 2023",
    },
    {
      name: "Azure Developer Associate",
      issuer: "Microsoft",
      code: "AZ-204",
      date: "Apr 2022",
    },
  ],
  education: [
    {
      school: "Salesians Sarrià",
      degrees: [
        {
          name: "Higher Technician in Web Application Development (DAW)",
          dateRange: "2016 – 2017",
        },
        {
          name: "Higher Technician in Multiplatform Application Development (DAM)",
          dateRange: "2014 – 2016",
        },
      ],
    },
  ],
};

export const hasContact = Boolean(siteConfig.contact && siteConfig.social.email);
export const hasExperience = [
  siteConfig.experience,
  siteConfig.education,
  siteConfig.certifications,
].some((items) => items.length > 0);
