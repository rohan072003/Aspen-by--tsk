import { PRODUCTS } from "@/lib/aspen";
import Reveal from "@/components/Reveal";

export default function Products() {
  return (
    <section className="asp-stage asp-stage-soft" id="products">
      <div className="asp-stage-inner">
        <Reveal>
          <header className="asp-stage-head">
            <div className="asp-stage-eyebrow">Product categories</div>
            <div className="asp-stage-head-row">
              <h2 className="asp-stage-title">
                Find the solution you&apos;re{" "}
                <span className="asp-stage-accent">looking for.</span>
              </h2>
              <p className="asp-stage-lede">
                Product selection depends on site conditions, compatibility,
                capacity and business requirements. Ask us about suitable models
                and configuration.
              </p>
            </div>
          </header>
        </Reveal>

        <div className="products-grid">
          {PRODUCTS.map((item, i) => (
            <Reveal key={item.title}>
              <article className="products-card">
                <div className="products-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="products-card-img"
                    loading="lazy"
                  />
                  <span className="products-card-num" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="products-card-body">
                  <h3 className="products-card-title">{item.title}</h3>
                  <p className="products-card-copy">{item.body}</p>
                  <a
                    href="#book"
                    data-interest={item.interest}
                    className="asp-text-link"
                  >
                    Discuss this product <span aria-hidden>→</span>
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
