import type { CSSProperties } from "react";
import Image from "next/image";
import acceluav from "@/public/work/acceluav.webp";
import lmsStudent from "@/public/work/akccel-lms-student.webp";
import biryani from "@/public/work/box-of-biryani.webp";
import { achievements, apps, contact, experience, projects, research, skills } from "./content";
import { ThemeToggle } from "./theme-toggle";

const external = { target: "_blank", rel: "noreferrer" };
const isRepo = (url: string) => url.startsWith("https://github.com/");

// WhatsApp glyph from Simple Icons (CC0).
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
);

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
          <h1><span>Lohith Krishna</span> <span>Bhagavan</span></h1>
          <div className="hero-row">
            <div className="hero-copy">
              <p>Software engineer, agentic AI and DevOps. I build AI agents, websites, learning platforms and ordering systems.</p>
              <div className="actions">
                <a className="button primary" href="#projects">View projects</a>
                <a className="button" href={contact.resume} download>Download résumé</a>
              </div>
            </div>
            <div className="deck">
              <div><Image className="shot" src={biryani} sizes="(max-width: 800px) 70vw, 45vw" alt="" /></div>
              <div><Image className="shot" src={acceluav} sizes="(max-width: 800px) 70vw, 45vw" alt="" /></div>
              <div><Image className="shot" src={lmsStudent} priority sizes="(max-width: 800px) 75vw, 48vw" alt="Three projects: Box of Biryani, AccelUAV and the AKCCEL student dashboard" /></div>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <h2 className="wrap">Projects</h2>
          <div className="panels">
            {projects.map((p, i) => (
              <article className="panel" key={p.name} style={{ "--i": i, background: p.bg, color: p.ink } as CSSProperties}>
                <div className="panel-copy">
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <p className="panel-meta">{p.meta}</p>
                  {p.url && <a className="button visit" style={{ background: p.ink, color: p.bg }} href={p.url} aria-label={isRepo(p.url) ? `View the ${p.name} code on GitHub` : `Visit the ${p.name} website`} {...external}>{isRepo(p.url) ? "View on GitHub" : "Visit website"}</a>}
                </div>
                <div className={`art ${p.layout}`}>
                  {p.shots.map((s) => <Image key={s.alt} src={s.src} sizes="(max-width: 800px) 90vw, 58vw" alt={s.alt} />)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section" id="apps">
          <h2>Apps</h2>
          <div className="apps">
            {apps.map((a) => (
              <article key={a.name}>
                <Image src={a.image} sizes="(max-width: 800px) 45vw, 380px" alt={a.alt} />
                <div>
                  <h3>{a.name}</h3>
                  <p>{a.text}</p>
                  <p className="meta">{a.meta}</p>
                  <a className="link" href={a.href} {...external}>{a.action}</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section" id="research">
          <h2>AI and robotics</h2>
          {research.map((r) => (
            <article className="result" key={r.name}>
              <p className="figure"><strong>{r.result}</strong>{r.label}</p>
              <div><h3>{r.name}</h3><p>{r.text}</p><p className="meta">{r.tech}</p>{r.href && <a className="link" href={r.href} {...external}>View on GitHub</a>}</div>
            </article>
          ))}
        </section>

        <section className="wrap section work-history" id="experience">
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
            <a className="button whatsapp" href={contact.whatsapp} {...external}><WhatsAppIcon />Chat on WhatsApp</a>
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
      <a className="float whatsapp" href={contact.whatsapp} aria-label="Chat with Lohith on WhatsApp" {...external}><WhatsAppIcon /></a>
      <footer className="wrap footer"><span>© 2026 Dammu Lohith Krishna Bhagavan</span><a href="#home">Back to top</a></footer>
    </>
  );
}
