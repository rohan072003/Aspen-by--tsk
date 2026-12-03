import { SOLUTIONS } from "@/lib/aspen";

const ICONS = {
  hrms: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="9" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16.2" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M4.2 18.6c.9-2.7 2.9-4.1 5.7-4.1s4.8 1.4 5.7 4.1M14.2 14.7c1.8.2 3.3 1.2 4.1 3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  ),
  security: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3.4 19.2 6v5.2c0 4.5-3 7.7-7.2 9-4.2-1.3-7.2-4.5-7.2-9V6L12 3.4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M12 11.1v3.1M10.5 12.65h3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  ),
};

export default function Solutions() {
  return (
    <section className="solutions-stage relative z-[2]" id="solutions">
      <div className="solutions-glow" aria-hidden />

      <div className="solutions-inner">
        <header className="solutions-head">
          <div className="solutions-eyebrow">Explore by requirement</div>
          <div className="solutions-head-row">
            <h2 className="solutions-title">
              Two solution areas.
              <span className="solutions-title-soft"> One point of contact.</span>
            </h2>
            <p className="solutions-lede">
              Choose the area you want to discuss. We&apos;ll collect a few details
              so the right person can follow up.
            </p>
          </div>
        </header>

        <div className="solutions-split">
          {SOLUTIONS.map((item, index) => (
            <article
              key={item.id}
              className={`solutions-panel solutions-panel-${item.id}`}
            >
              <div className="solutions-panel-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="solutions-panel-img"
                  loading="lazy"
                />
                <div className="solutions-panel-media-fade" />
                <span className="solutions-index" aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="solutions-panel-body">
                <div className="solutions-panel-kicker">
                  <span className="solutions-panel-icon">{ICONS[item.id]}</span>
                  <span>{item.tag.replace(/^\d+\s*·\s*/, "")}</span>
                </div>

                <h3 className="solutions-panel-title">{item.title}</h3>
                <p className="solutions-panel-copy">{item.body}</p>

                <ul className="solutions-list">
                  {item.items.map((li) => (
                    <li key={li}>
                      <span className="solutions-check" aria-hidden>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M5 12.5 10 17.5 19 7"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {li}
                    </li>
                  ))}
                </ul>

                <a
                  className="solutions-cta"
                  href="#book"
                  data-interest={item.interest}
                >
                  {item.cta}
                  <span aria-hidden>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
