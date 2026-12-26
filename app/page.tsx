import Image from "next/image";
import akccel from "@/public/work/akccel.webp";
import lmsAdmin from "@/public/work/akccel-lms-admin.webp";
import lmsStudent from "@/public/work/akccel-lms-student.webp";
import orbit from "@/public/work/orbit.webp";
import albatross from "@/public/work/albatross.webp";
import { achievements, clients, contact, experience, research, sites, skills, smaller, tools } from "./content";
import { ThemeToggle } from "./theme-toggle";

const external = { target: "_blank", rel: "noreferrer" };
const toolArt = [albatross, orbit];

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <header className="nav wrap" id="home">
        <a className="brand" href="#home" aria-label="LKB, home">LKB</a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a className="wide" href="#experience">Experience</a>
          <a className="wide" href="#profile">Profile</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeToggle />
      </header>

      <main>
        <section className="hero wrap">
          <h1>Lohith Krishna Bhagavan</h1>
          <div className="hero-row">
            <div className="hero-copy">
              <p>Software engineer and UI/UX designer. I design and build websites, learning platforms and desktop tools.</p>
              <div className="actions">
                <a className="button primary" href="#projects">View projects</a>
                <a className="button" href={contact.resume} download>Download résumé</a>
              </div>
            </div>
            <Image className="shot" src={lmsStudent} priority sizes="(max-width: 800px) 92vw, 62vw" alt="Student dashboard of the AKCCEL learning platform, showing due work, progress and the next live session" />
          </div>
        </section>

        <section className="wrap section" id="projects">
          <h2>Client projects</h2>
          <article className="lead">
            <div className="lead-art">
              <Image className="shot" src={akccel} sizes="(max-width: 800px) 92vw, 70vw" alt="AKCCEL homepage with the headline The world is changing faster than the way most of us are being prepared for it" />
              <Image className="shot over" src={lmsAdmin} sizes="(max-width: 800px) 70vw, 42vw" alt="AKCCEL admin overview with enrolment, attendance and weekly completion, filled with demo data" />
            </div>
            <div className="lead-copy">
              <h3>AKCCEL</h3>
              <div>
                <p>A public website and a learning management system for an engineering education company. Students follow live sessions, assignments and a capstone. Mentors review work. Admins run cohorts, payments and campaigns.</p>
                <p className="meta">Design and development. Next.js, React, TypeScript, Tailwind</p>
                <a className="link" href="https://akccel.com" {...external}>Visit akccel.com</a>
              </div>
            </div>
          </article>

          <div className="clients">
            {clients.map((c) => (
              <article key={c.name}>
                {c.image
                  ? <Image className="shot" src={c.image} sizes="(max-width: 800px) 92vw, 55vw" alt={c.alt!} />
                  : <div className="nameplate" aria-hidden="true">{c.name}</div>}
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <p className="meta">{c.role}</p>
                {c.live ? <a className="link" href={`https://${c.domain}`} {...external}>Visit {c.domain}</a> : <p className="domain">{c.domain}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section" id="github">
          <h2>From my GitHub</h2>
          <div className="tools">
            {tools.map((t, i) => (
              <article key={t.name}>
                <Image src={toolArt[i]} sizes="220px" alt={i ? "LKB Orbit radial menu with file formats around the cursor" : "Albatross app icon"} />
                <div>
                  <h3>{t.name}</h3>
                  <p>{t.text}</p>
                  <p className="meta">{t.tech}</p>
                  <a className="link" href={t.href} {...external}>View {t.name} code</a>
                </div>
              </article>
            ))}
          </div>
          <div className="sites">
            {sites.map((s) => (
              <a key={s.name} href={s.href} {...external}>
                <Image className="shot" src={s.image} sizes="(max-width: 800px) 92vw, 46vw" alt={s.alt} />
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </a>
            ))}
          </div>
          <ul className="smaller">
            {smaller.map((s) => (
              <li key={s.name}><strong>{s.name}</strong><span>{s.text}</span><a className="link" href={s.href} aria-label={`${s.action}: ${s.name}`} {...external}>{s.action}</a></li>
            ))}
          </ul>
        </section>

        <section className="wrap section" id="research">
          <h2>AI and robotics</h2>
          {research.map((r) => (
            <article className="result" key={r.name}>
              <p className="figure"><strong>{r.result}</strong>{r.label}</p>
              <div><h3>{r.name}</h3><p>{r.text}</p><p className="meta">{r.tech}</p></div>
            </article>
          ))}
        </section>

        <section className="wrap section" id="experience">
          <h2>Experience</h2>
          <ol className="jobs">
            {experience.map((e) => (
              <li key={e.role}><p className="meta">{e.period}</p><h3>{e.role}</h3><p className="company">{e.company}</p><p>{e.text}</p></li>
            ))}
          </ol>
        </section>

        <section className="wrap section profile" id="profile">
          <h2>I like the gap between a complex idea and something that feels natural to use.</h2>
          <p>I started out curious about how software solves practical problems. That led me through design systems, full-stack builds, computer vision experiments and robotics teams.</p>
          <div className="facts">
            <div id="skills">
              <h3>Skills</h3>
              <dl>{skills.map(([group, items]) => <div key={group}><dt>{group}</dt><dd>{items}</dd></div>)}</dl>
            </div>
            <div>
              <h3 id="education">Education</h3>
              <ul className="schools">
                <li><Image src="/gitam-logo.png" width={56} height={56} alt="" /><div><strong>B.Tech, Computer Science Engineering</strong><p>GITAM Deemed to be University, 2023 to 2026</p></div></li>
                <li><Image src="/sanketika-logo.png" width={56} height={56} alt="" /><div><strong>Diploma, Computer Engineering</strong><p>Sanketika Polytechnic College, 2020 to 2023</p></div></li>
              </ul>
              <h3 id="achievements">Achievements</h3>
              <ul className="wins">{achievements.map((a) => <li key={a.name}><strong>{a.name}</strong>{a.text && <p>{a.text}</p>}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="wrap section contact" id="contact">
          <div>
            <h2>Have a project in mind?</h2>
            <a className="mail" href={`mailto:${contact.email}`}>{contact.email}</a>
            <p className="ways">
              <a className="link" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
              <a className="link" href={contact.linkedin} {...external}>LinkedIn</a>
              <a className="link" href={contact.github} {...external}>GitHub</a>
            </p>
          </div>
          <form action={`mailto:${contact.email}`} method="post" encType="text/plain">
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Message<textarea name="message" rows={4} required /></label>
            <button className="button primary" type="submit">Send message</button>
            <small>Opens your email app with the message filled in.</small>
          </form>
        </section>
      </main>
      <footer className="wrap footer"><span>© 2026 Dammu Lohith Krishna Bhagavan</span><a href="#home">Back to top</a></footer>
    </>
  );
}
