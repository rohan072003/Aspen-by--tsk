"use client";

import { useEffect, useRef, useState } from "react";

// r = logo width / height, used to balance visual weight across logos
const CLIENTS = [
  { name: "Bridgestone", src: "/clients/trust/bridgestone.svg", r: 8.1 },
  { name: "Symbiosis", src: "/clients/trust/symbiosis.png", r: 6.72 },
  { name: "Kirloskar Electric", src: "/clients/trust/kirloskar.png", r: 1.45 },
  { name: "Bharati Vidyapeeth", src: "/clients/trust/bharati.png", r: 3.46 },
  { name: "Kalyani", src: "/clients/trust/kalyani.png", r: 0.8 },
  { name: "BAIF", src: "/clients/trust/baif.png", r: 2.43 },
  { name: "Kaeser Compressors", src: "/clients/trust/kaeser.png", r: 3.45 },
  { name: "WOM", src: "/clients/trust/wom.png", r: 3.12 },
  { name: "Wheels India", src: "/clients/trust/wheels.png", r: 2.48 },
  { name: "Sodexo", src: "/clients/trust/sodexo.png", r: 3.12 },
  { name: "Starion", src: "/clients/trust/starion.png", r: 7.32 },
  { name: "FRDC", src: "/clients/trust/frdc.png", r: 2.48 },
  { name: "Premium", src: "/clients/trust/premium.png", r: 2.87 },
  { name: "Lonavala Nagar Parishad", src: "/clients/trust/lonavala.png", r: 0.91 },
];

function logoHeight(r) {
  return `${Math.min(3, Math.max(1.35, 3.4 * r ** -0.5)).toFixed(2)}rem`;
}

function Logo({ client, hidden }) {
  return (
    <li className="ts-logo" aria-hidden={hidden || undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={client.src}
        alt={hidden ? "" : client.name}
        title={hidden ? undefined : client.name}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{ height: logoHeight(client.r) }}
      />
    </li>
  );
}

export default function TrustStrip() {
  const ref = useRef(null);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="ts" id="clients" aria-labelledby="ts-title">
      <div className="ts-inner">
        <h2 id="ts-title" className="ts-title">
          Trusted by leading <span>manufacturers, institutions</span> and public bodies
        </h2>
      </div>

      <div className={`ts-marquee${onScreen ? "" : " is-paused"}`}>
        <ul className="ts-track" aria-label="Aspen clients">
          {CLIENTS.map((c) => (
            <Logo key={c.name} client={c} />
          ))}
          {CLIENTS.map((c) => (
            <Logo key={`${c.name}-copy`} client={c} hidden />
          ))}
        </ul>
      </div>
    </section>
  );
}
