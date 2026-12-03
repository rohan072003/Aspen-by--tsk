import { CLIENTS } from "@/lib/aspen";

export default function Clients() {
  // Enough logos for wide screens; duplicate exactly 2× for seamless -50% loop
  const unit = [...CLIENTS, ...CLIENTS];
  const loop = [...unit, ...unit];

  return (
    <section
      className="clients-ribbon relative z-[2] hidden md:block"
      id="clients"
      aria-label="Organisations we work with"
    >
      <div className="clients-ribbon-head">
        <div className="asp-stage-eyebrow">Organisations we work with</div>
        <p className="clients-ribbon-title">
          Built on trusted{" "}
          <span className="asp-stage-accent">relationships.</span>
        </p>
      </div>

      <div className="clients-ribbon-inner">
        <div
          className="clients-track"
          tabIndex={0}
          aria-label="Client logos carousel. Hover or focus to pause."
        >
          {loop.map((client, i) => (
            <span
              key={`${client.name}-${i}`}
              className="clients-logo"
              aria-hidden={i >= unit.length ? true : undefined}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={client.src}
                alt={i >= unit.length ? "" : client.name}
                loading="lazy"
              />
              <span className="clients-sep" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
