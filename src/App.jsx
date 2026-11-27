const EMAIL = "nasimmuhammadc@gmail.com";
const GITHUB = "https://github.com/MuhammadNasim1";
const LINKEDIN = "https://linkedin.com/in/muhammad-nasim-776077445";

const facts = [
  ["Based in", "Kozhikode, Kerala"],
  ["Focus", "MERN stack and REST APIs"],
  ["Main tools", "React, Node.js, Express, MongoDB"],
  ["Education", "BCA, Yenepoya University (2026)"],
  ["Looking for", "Entry-level full stack roles"],
];

const projects = [
  {
    title: "Amani Label",
    role: "E-commerce website | Full Stack Developer",
    points: [
      "Built responsive Home, About and Contact pages for a clothing brand with React and Tailwind CSS.",
      "Added page navigation with React Router and shopping cart state with Redux Toolkit.",
      "Developed Express.js REST APIs, connected MongoDB Atlas and implemented JWT-based authentication.",
    ],
    stack: ["React", "Tailwind CSS", "Redux Toolkit", "Node.js", "Express.js", "MongoDB Atlas"],
  },
  {
    title: "House Price Prediction",
    role: "Machine learning web application | Full Stack Developer",
    points: [
      "Built an app that predicts house prices from area, bedrooms and bathrooms.",
      "Developed a FastAPI endpoint that accepts JSON input and returns model predictions.",
      "Prepared input data with Pandas, loaded the trained model with Joblib and configured CORS for the React frontend.",
    ],
    stack: ["React", "Python", "FastAPI", "Pandas", "scikit-learn", "Joblib"],
  },
];

const skills = [
  ["Languages", "JavaScript, Python, HTML, CSS"],
  ["Frontend", "ReactJS, React Router, Redux Toolkit, Tailwind CSS, Bootstrap"],
  ["Backend", "Node.js, Express.js, FastAPI, RESTful APIs, JWT authentication, CORS"],
  ["Database", "MongoDB, MongoDB Atlas"],
  ["Machine learning", "Pandas, scikit-learn, Joblib"],
  ["Tools", "Git, GitHub"],
  ["Concepts", "OOP, MVC architecture, component-based architecture, state management, SEO, website performance optimization"],
];

const certs = [
  "Figma for UI/UX: Master Web Design in Figma",
  "Introduction to Relational Database and SQL; SQL Joins",
  "Fundamentals of Java Programming; Foundations of Computer Science",
  "AI and Deep Learning Concepts and Applications",
];

const sections = ["projects", "skills", "education", "contact"];

const wrap = "mx-auto max-w-[960px] px-5";
const btn = "inline-block rounded-lg border-[1.5px] px-5 py-3 font-semibold no-underline";
const btnPrimary = `${btn} border-accent bg-accent text-accent-ink`;
const btnGhost = `${btn} border-line text-ink hover:border-accent`;
const sectionTitle = "mb-6 text-[1.9rem] tracking-[-0.015em]";

function Header() {
  return (
    <header className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-[22px]`}>
      <a className="font-display text-[1.15rem] font-bold no-underline" href="#top">
        Muhammad Nasim
      </a>
      <nav aria-label="Sections" className="flex flex-wrap gap-5">
        {sections.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className="font-medium text-muted no-underline underline-offset-4 hover:text-ink hover:underline"
          >
            {id.charAt(0).toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Facts() {
  return (
    <aside className="rounded-xl border border-t-4 border-line border-t-gold bg-surface px-[22px] py-2">
      <h2 className="pb-1.5 pt-3.5 text-[1.1rem]">At a glance</h2>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label} className="border-t border-line py-3">
            <dt className="text-[0.85rem] text-muted">{label}</dt>
            <dd className="mt-0.5 font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

function Hero() {
  return (
    <div className={`${wrap} grid items-center gap-10 pb-6 pt-6 md:grid-cols-[1.1fr_0.9fr] md:pt-12`}>
      <div>
        <h1 className="text-[clamp(2.6rem,7.5vw,4.7rem)] font-bold leading-none tracking-[-0.025em]">
          Muhammad Nasim
        </h1>
        <p className="mb-2.5 mt-5 max-w-[34ch] text-[1.2rem] font-medium">
          Full stack developer building web apps with the MERN stack and REST APIs.
        </p>
        <p className="mb-7 max-w-[52ch] text-muted">
          I build responsive React interfaces and connect them to Node, Express and MongoDB backends.
          I also work with Python and FastAPI for machine learning projects.
        </p>
        <div className="flex flex-wrap gap-3">
          <a className={btnPrimary} href={`mailto:${EMAIL}`}>Email me</a>
          <a className={btnGhost} href={GITHUB} target="_blank" rel="noopener noreferrer">View GitHub</a>
        </div>
      </div>
      <Facts />
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className={`${wrap} pt-[72px]`}>
      <h2 className={sectionTitle}>Projects</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="rounded-xl border border-l-4 border-line border-l-accent bg-surface p-6">
            <h3 className="text-[1.3rem]">{p.title}</h3>
            <p className="mb-3.5 mt-1 text-[0.95rem] text-muted">{p.role}</p>
            <ul className="mb-[18px] list-disc space-y-2 pl-[18px]">
              {p.points.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <ul className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-md border border-line px-2.5 py-0.5 text-[0.85rem] text-muted">{s}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className={`${wrap} pt-[72px]`}>
      <h2 className={sectionTitle}>Skills</h2>
      <dl className="border-b border-line">
        {skills.map(([name, list]) => (
          <div key={name} className="grid gap-1 border-t border-line py-3.5 md:grid-cols-[170px_1fr] md:gap-4">
            <dt className="font-semibold">{name}</dt>
            <dd className="text-muted">{list}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className={`${wrap} pt-[72px]`}>
      <h2 className={sectionTitle}>Education and certifications</h2>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="text-[1.2rem]">Bachelor of Computer Applications</h3>
          <p className="mt-1 text-muted">Yenepoya (Deemed to be University)</p>
          <p className="mt-1 text-muted">2023 to June 2026</p>
        </div>
        <ul className="list-disc space-y-1.5 pl-[18px] text-muted">
          {certs.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className={`${wrap} pt-[72px]`}>
      <h2 className={sectionTitle}>Contact</h2>
      <p className="mb-5 max-w-[48ch] text-muted">
        I’m looking for an entry-level full stack role. The quickest way to reach me is email.
      </p>
      <div className="flex flex-wrap gap-3">
        <a className={btnPrimary} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <a className={btnGhost} href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className={btnGhost} href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <span id="top" />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className={`${wrap} pb-8 pt-16 text-[0.9rem] text-muted`}>
        © 2026 Muhammad Nasim. Kozhikode, Kerala.
      </footer>
    </>
  );
}
