import { HARDWARE } from "@/lib/aspen";
import Reveal from "@/components/Reveal";

export default function Hardware() {
  return (
    <section className="asp-stage" id="security-products">
      <div className="asp-stage-inner">
        <Reveal>
          <header className="asp-stage-head">
            <div className="asp-stage-eyebrow">Selected hardware</div>
            <div className="asp-stage-head-row">
              <h2 className="asp-stage-title">
                Security products available through{" "}
                <span className="asp-stage-accent">Aspen.</span>
              </h2>
              <p className="asp-stage-lede">
                Exact specifications, compatibility and availability are confirmed
                with our team before ordering.
              </p>
            </div>
          </header>
        </Reveal>

        <div className="hardware-grid">
          {HARDWARE.map((item) => (
            <Reveal key={item.title}>
              <article className="hardware-card">
                <div className="hardware-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`${item.title} product image`}
                    className="hardware-card-img"
                    loading="lazy"
                  />
                </div>
                <div className="hardware-card-body">
                  <h3 className="hardware-card-title">{item.title}</h3>
                  <p className="hardware-card-copy">{item.body}</p>
                  <a
                    href="#book"
                    data-interest={item.interest}
                    className="asp-text-link"
                  >
                    Enquire about this model <span aria-hidden>→</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
