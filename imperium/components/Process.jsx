import { PROCESS } from "@/lib/aspen";
import Reveal from "@/components/Reveal";

export default function Process() {
  return (
    <section className="asp-stage asp-stage-soft asp-stage-screen" id="process">
      <div className="asp-stage-inner asp-stage-inner-center">
        <Reveal>
          <header className="asp-stage-head asp-stage-head-center">
            <div className="asp-stage-eyebrow">Simple next steps</div>
            <h2 className="asp-stage-title">
              From enquiry to a{" "}
              <span className="asp-stage-accent">suitable solution.</span>
            </h2>
            <p className="asp-stage-lede asp-stage-lede-center">
              We start by understanding your requirements instead of recommending
              equipment or software before we know what you need.
            </p>
          </header>
        </Reveal>

        <div className="process-track">
          {PROCESS.map((step, i) => (
            <Reveal key={step.n}>
              <article className="process-item">
                {i < PROCESS.length - 1 ? (
                  <span className="process-connector" aria-hidden />
                ) : null}
                <span className="process-num">{step.n}</span>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-copy">{step.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
