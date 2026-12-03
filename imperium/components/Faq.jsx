import { FAQ } from "@/lib/aspen";
import Reveal from "@/components/Reveal";

export default function Faq() {
  return (
    <section className="asp-stage" id="faq">
      <div className="asp-stage-inner asp-stage-inner-narrow">
        <Reveal>
          <header className="asp-stage-head asp-stage-head-center">
            <div className="asp-stage-eyebrow">Common questions</div>
            <h2 className="asp-stage-title">
              Before you get in{" "}
              <span className="asp-stage-accent">touch</span>
            </h2>
          </header>
        </Reveal>

        <div className="faq-list">
          {FAQ.map((item) => (
            <Reveal key={item.q}>
              <details className="faq-item">
                <summary className="faq-summary">
                  <span>{item.q}</span>
                  <span className="faq-toggle" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="faq-answer">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
