import { ABOUT } from "@/lib/aspen";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section className="asp-stage asp-stage-screen" id="about">
      <div className="asp-stage-inner asp-stage-inner-center">
        <div className="about-layout">
          <Reveal>
            <div className="about-copy">
              <div className="asp-stage-eyebrow">{ABOUT.eyebrow}</div>
              <h2 className="asp-stage-title about-title">{ABOUT.title}</h2>
              <p className="about-body">{ABOUT.body}</p>
            </div>
          </Reveal>

          <Reveal>
            <div className="about-visual">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ABOUT.image}
                alt={ABOUT.imageAlt}
                className="about-visual-img"
                loading="lazy"
              />
              <div className="about-visual-frame" aria-hidden />
            </div>
          </Reveal>
        </div>

        <div className="about-pillars">
          {ABOUT.pillars.map((pillar, i) => (
            <Reveal key={pillar.title}>
              <article className="about-pillar">
                <span className="about-pillar-index" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="about-pillar-title">{pillar.title}</h3>
                <p className="about-pillar-copy">{pillar.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
