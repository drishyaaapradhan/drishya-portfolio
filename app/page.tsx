import { Shield, Server, Code2, Database, Mail, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Regis Aged Care Network Security Simulation",
    description:
      "Designed a Packet Tracer network model for an aged care environment with VLANs, ACLs, port security, and security-focused planning.",
    tech: ["Cisco Packet Tracer", "VLANs", "ACLs", "Snort"],
  },
  {
    title: "XYZ School Forensics Investigation",
    description:
      "Investigated a cybercrime scenario using PCAP analysis and digital forensics techniques to identify the source of harassing emails.",
    tech: ["Wireshark", "PCAP", "Digital Forensics", "Kali Linux"],
  },
  {
    title: "LMS / Portfolio Web Platform",
    description:
      "Built and deployed a modern web platform using Next.js, Payload CMS, Vercel, NeonDB, and Blob storage.",
    tech: ["Next.js", "Payload CMS", "Vercel", "NeonDB"],
  },
];

const skills = [
  {
    title: "Cyber Security",
    icon: Shield,
    items: ["Digital Forensics", "Ethical Hacking", "Packet Analysis", "Phishing Analysis"],
  },
  {
    title: "Networking",
    icon: Server,
    items: ["Routing & Switching", "VLANs", "ACLs", "IP Addressing", "Network Design"],
  },
  {
    title: "Development",
    icon: Code2,
    items: ["Next.js", "React", "Payload CMS", "Vercel", "GitHub"],
  },
  {
    title: "Cloud & Data",
    icon: Database,
    items: ["AWS S3", "Athena", "Glue", "ETL", "SQL", "Snowflake basics"],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-cyan-400">
            Personal Portfolio
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Drishya Pradhan
          </h1>

          <p className="mt-4 text-lg text-zinc-300 md:text-xl">
            Cyber Security Student | Builder | Aspiring Security Professional
          </p>

          <p className="mt-6 max-w-2xl text-zinc-400">
            I’m a Cyber Security student in Australia building practical experience through
            networking, digital forensics, ethical hacking, cloud and data labs, and modern web
            development.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-cyan-500 px-5 py-3 font-medium text-black transition hover:opacity-90"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-xl border border-white/15 px-5 py-3 font-medium transition hover:bg-white/5"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-semibold">About Me</h2>
        <p className="mt-6 max-w-3xl leading-8 text-zinc-400">
          I’m currently studying Bachelor of Cyber Security at Victoria University and building
          hands-on skills through labs, academic projects, and personal development work. My
          interests include network security, digital forensics, ethical hacking, AWS data
          engineering labs, and full-stack web projects. Alongside study, I also work in aged care,
          which has helped me develop discipline, responsibility, and strong time management.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-semibold">Skills</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div key={skill.title} className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
                <Icon className="mb-4 h-6 w-6 text-cyan-400" />
                <h3 className="text-xl font-semibold">{skill.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                  {skill.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-semibold">Featured Projects</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div key={project.title} className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4 text-sm">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-cyan-400 hover:underline"
                >
                  View Details <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-semibold">Contact</h2>
        <p className="mt-4 max-w-2xl text-zinc-400">
          I’m open to internships, graduate opportunities, and professional connections in cyber
          security, IT, and web technology.
        </p>

        <div className="mt-8 space-y-4">
          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900 px-5 py-4">
            <Mail className="text-cyan-400" size={18} />
            <span className="text-zinc-300">drishyaaus@gmail.com</span>
          </div>

          <p className="text-zinc-400">
            GitHub:{" "}
            <a
              href="https://github.com/drishyaaapradhan"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 hover:underline"
            >
              github.com/drishyaaapradhan
            </a>
          </p>

          <p className="text-zinc-400">
            Website:{" "}
            <a
              href="https://drishya-portfolio-phi.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-400 hover:underline"
            >
              drishya-portfolio-phi.vercel.app
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}