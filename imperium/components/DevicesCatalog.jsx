"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const CATEGORIES = ["All", "Access", "CCTV", "Barriers", "Door entry"];

const SITE_PRESETS = [
  {
    id: "factory",
    label: "Factory gate",
    interest: "Multiple products / not sure",
    summary:
      "High-footfall shift gate + vehicle lane: anti-spoofing face scan feeds Aspen HRMS while barriers and 8MP colour night-vision cameras log every entry.",
    items: ["vesta", "flap-multi", "boom-dc", "bullet-8mp"],
  },
  {
    id: "office",
    label: "Office lobby",
    interest: "Multiple products / not sure",
    summary:
      "Clean reception & staff access: face + fingerprint terminal paired with a single-lane stainless flap barrier, video intercom and perimeter bullet camera.",
    items: ["arion", "flap-single", "vdp-touch", "bullet-mount"],
  },
  {
    id: "society",
    label: "Housing society",
    interest: "Security consultation",
    summary:
      "Main gate, parking & flat security: 8MP gate bullet, 32× auto-tracking PTZ dome, 6 m DC boom barrier, video door phone and face-unlock smart lock.",
    items: ["bullet-8mp", "ptz-32x", "boom-dc", "vdp-std", "lock-hbl400"],
  },
];

// First 8 match the 4x2 showcase layout; last 3 are additional flagship models from docs/client/aspen-security-catalogue.pdf.
const DEVICES = [
  {
    id: "vesta",
    title: "Face Recognition Terminal",
    model: "eSSL · AiFace Vesta+ PoE",
    cat: "Access",
    hrmsSync: true,
    image: "/products/aiface-vesta.png",
    body: "Touchless attendance and door access with anti-spoofing against photos, video and 3D masks.",
    specs: ["≤ 0.5 s scan", "6,000 faces", "-30 to 60 °C"],
    interest: "Biometric access",
    featured: true,
  },
  {
    id: "arion",
    title: "Face Terminal, Large Display",
    model: "eSSL · AiFace Arion",
    cat: "Access",
    hrmsSync: true,
    image: "/products/aiface-arion.png",
    body: "Face, fingerprint, card and PIN on one terminal — built for busy gates, lobbies and staff attendance.",
    specs: ["Face + print", "6,000 users", "Wi-Fi · TCP/IP"],
    interest: "Biometric access",
    featured: true,
  },
  {
    id: "bullet-mount",
    title: "Dual-Light Bullet Camera with Mount",
    model: "CP PLUS · CP-URC-TC51PL3C",
    cat: "CCTV",
    hrmsSync: false,
    image: "/products/cp-urc-tc51.jpg",
    body: "Colour night vision for gates, compound walls and perimeters with integrated junction mount.",
    specs: ["Dual-light", "Outdoor rated", "Gate & perimeter"],
    interest: "CCTV cameras",
    featured: true,
  },
  {
    id: "flap-single",
    title: "Flap Barrier",
    model: "eSSL · FB-E-1000",
    cat: "Barriers",
    hrmsSync: true,
    image: "/products/devices/flap-fbe1000.jpg",
    body: "One person per scan at pedestrian lanes; opens automatically on power loss for fire safety.",
    specs: ["35 people/min", "SUS304 · IP56", "5M cycles"],
    interest: "Gate automation and barriers",
    featured: true,
  },
  {
    id: "flap-multi",
    title: "Multi-Lane Flap / Swing Barrier",
    model: "eSSL · FB-E-2216",
    cat: "Barriers",
    hrmsSync: true,
    image: "/products/devices/flap-fbe2216.jpg",
    body: "Wider & multi-lane pedestrian control with 6 infrared sensor pairs and RGB-lit acrylic wings.",
    specs: ["35–50 / min", "6 IR pairs", "RS485 · Dry contact"],
    interest: "Gate automation and barriers",
    featured: true,
  },
  {
    id: "vdp-std",
    title: "Video Door Phone",
    model: "CP PLUS · CP-UVK-701A",
    cat: "Door entry",
    hrmsSync: false,
    image: "/products/cp-uvk-701a.jpg",
    body: "See and speak to visitors on the indoor screen before unlocking the door or lobby.",
    specs: ["Indoor screen", "Two-way audio", "Door release"],
    interest: "Security consultation",
    featured: true,
  },
  {
    id: "vdp-touch",
    title: "Video Door Phone, Outdoor Unit",
    model: "CP PLUS · CP-UVK-711M",
    cat: "Door entry",
    hrmsSync: false,
    image: "/products/cp-uvk-711m.jpg",
    body: "Weatherproof gate and lobby camera station paired with a wide graphical indoor monitor.",
    specs: ["Gate + lobby", "Wide monitor", "Intercom UI"],
    interest: "Security consultation",
    featured: true,
  },
  {
    id: "bullet-8mp",
    title: "8MP Dual-Light Bullet Camera",
    model: "CP PLUS · CP-UNC-TC81L5C",
    cat: "CCTV",
    hrmsSync: false,
    image: "/products/devices/bullet-8mp.jpg",
    body: "4K Ultra-HD gate and driveway bullet with Starlight, smart human/vehicle tripwire and built-in mic.",
    specs: ["8MP 4K", "IR 50 m · Warm 30 m", "IP67 · PoE"],
    interest: "CCTV cameras",
    featured: true,
  },
  {
    id: "boom-dc",
    title: "6 m DC Boom Barrier",
    model: "eSSL · BG-DC-101",
    cat: "Barriers",
    hrmsSync: false,
    image: "/products/devices/boom-bgdc101.jpg",
    body: "Brushless DC vehicle barrier with telescopic 6 m arm, manual hand wheel and UHF / loop support.",
    specs: ["6 m in 6 s", "2M cycles · IP54", "Loop · Radar · UHF"],
    interest: "Gate automation and barriers",
    featured: false,
  },
  {
    id: "ptz-32x",
    title: "2MP 32× IR PTZ Speed Dome",
    model: "CP PLUS · CP-UNP-E3221L18",
    cat: "CCTV",
    hrmsSync: false,
    image: "/products/devices/ptz-32x.jpg",
    body: "Pan, tilt and 32× optical zoom with auto-tracking — one camera watches an entire gate or yard.",
    specs: ["32× optical", "IR 180 m", "IP67 · IK10 · PoE+"],
    interest: "CCTV cameras",
    featured: false,
  },
  {
    id: "lock-hbl400",
    title: "Face Recognition Smart Lock",
    model: "ZKTeco · HBL400",
    cat: "Door entry",
    hrmsSync: false,
    image: "/products/devices/lock-hbl400.jpg",
    body: "Automatic aluminium-alloy door lock with 3D face, fingerprint, IC card, PIN and Wi-Fi mobile app.",
    specs: ["Face + print", "Wi-Fi app", "Indoor viewer"],
    interest: "Smart door locks",
    featured: false,
  },
];

export default function DevicesCatalog() {
  const reduce = useReducedMotion();
  const [category, setCategory] = useState("All");
  const [siteId, setSiteId] = useState(null);
  const [showAllModels, setShowAllModels] = useState(false);

  const activePreset = useMemo(
    () => SITE_PRESETS.find((s) => s.id === siteId) || null,
    [siteId],
  );

  const visibleDevices = useMemo(() => {
    if (activePreset) {
      return activePreset.items
        .map((id) => DEVICES.find((d) => d.id === id))
        .filter(Boolean);
    }
    if (category === "All") {
      return showAllModels ? DEVICES : DEVICES.filter((d) => d.featured);
    }
    return DEVICES.filter((d) => d.cat === category);
  }, [activePreset, category, showAllModels]);

  const extraCount = DEVICES.length - DEVICES.filter((d) => d.featured).length;

  const pickCategory = (cat) => {
    setSiteId(null);
    setCategory(cat);
  };

  const pickSite = (id) => {
    if (siteId === id) {
      setSiteId(null);
      return;
    }
    setSiteId(id);
  };

  const presetDetails = activePreset
    ? `Site survey request (${activePreset.label}):\n${visibleDevices
        .map((d) => `- ${d.title} (${d.model})`)
        .join("\n")}`
    : "";

  return (
    <section className="dv" id="devices" aria-labelledby="dv-title">
      <div className="dv-bg" aria-hidden />

      <div className="dv-inner">
        <motion.header
          className="dv-head"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="dv-eyebrow">
            <span className="dv-eyebrow-dot" aria-hidden />
            Our devices
          </span>
          <h2 id="dv-title" className="dv-title">
            Choose hardware that <span>fits your site</span>
          </h2>
          <p className="dv-lead">
            A factory gate, an office lobby and a housing society entrance need different equipment. We survey first, then recommend.
          </p>
        </motion.header>

        {/* Controls: Category pills + Site Survey presets */}
        <div className="dv-controls">
          <div className="dv-cats" role="tablist" aria-label="Filter devices by category">
            {CATEGORIES.map((cat) => {
              const active = !activePreset && category === cat;
              const count =
                cat === "All"
                  ? DEVICES.length
                  : DEVICES.filter((d) => d.cat === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`dv-cat${active ? " is-on" : ""}`}
                  onClick={() => pickCategory(cat)}
                >
                  {active && (
                    <motion.span
                      layoutId={reduce ? undefined : "dv-cat-bg"}
                      className="dv-cat-bg"
                      transition={{ duration: 0.28, ease: EASE }}
                      aria-hidden
                    />
                  )}
                  <span className="dv-cat-label">{cat}</span>
                  <span className="dv-cat-count" aria-hidden>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="dv-sites" role="group" aria-label="Filter recommended kit by site type">
            <span className="dv-sites-label">Or match my site:</span>
            <div className="dv-sites-pills">
              {SITE_PRESETS.map((site) => {
                const on = siteId === site.id;
                return (
                  <button
                    key={site.id}
                    type="button"
                    aria-pressed={on}
                    className={`dv-site${on ? " is-on" : ""}`}
                    onClick={() => pickSite(site.id)}
                  >
                    <span className="dv-site-dot" aria-hidden />
                    {site.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Site Kit Banner */}
        <AnimatePresence initial={false}>
          {activePreset && (
            <motion.div
              key={activePreset.id}
              className="dv-kit"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              <div className="dv-kit-copy">
                <span className="dv-kit-kicker">
                  Recommended {activePreset.label.toLowerCase()} kit · {visibleDevices.length} devices
                </span>
                <p>{activePreset.summary}</p>
              </div>
              <div className="dv-kit-actions">
                <a
                  href="#book"
                  data-interest={activePreset.interest}
                  data-details={presetDetails}
                  className="dv-kit-btn"
                >
                  Quote this {visibleDevices.length}-device setup
                  <span aria-hidden>→</span>
                </a>
                <button
                  type="button"
                  className="dv-kit-clear"
                  onClick={() => setSiteId(null)}
                >
                  Show all
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <motion.div layout={!reduce} className="dv-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleDevices.map((item) => (
              <motion.article
                key={item.id}
                layout={!reduce}
                className="dv-card"
                initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.32, ease: EASE }}
              >
                <div className="dv-media">
                  <div className="dv-badges">
                    <span className="dv-badge-cat">{item.cat}</span>
                    {item.hrmsSync && (
                      <span className="dv-badge-sync" title="Punches sync directly into Aspen HRMS">
                        <i aria-hidden />
                        HRMS sync
                      </span>
                    )}
                  </div>

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`${item.title} (${item.model})`}
                    className="dv-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="dv-body">
                  <span className="dv-model">{item.model}</span>
                  <h3 className="dv-card-title">{item.title}</h3>
                  <p className="dv-card-copy">{item.body}</p>

                  <ul className="dv-specs" aria-label="Key specifications">
                    {item.specs.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>

                  <div className="dv-card-foot">
                    <a
                      href="#book"
                      data-interest={item.interest}
                      data-details={`Interested in hardware quote: ${item.title} (${item.model})`}
                      className="dv-quote"
                    >
                      Get a quote
                      <span aria-hidden>→</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Expand toggle for the 3 additional Security Catalogue models when viewing default 4x2 All */}
        {!activePreset && category === "All" && (
          <div className="dv-more">
            <button
              type="button"
              className="dv-more-btn"
              onClick={() => setShowAllModels((v) => !v)}
            >
              {showAllModels
                ? "Show compact 8-device view"
                : `View ${extraCount} more catalogue models (6 m Boom Barrier, 32× PTZ Dome, Face Smart Lock)`}
              <span className={showAllModels ? "is-open" : undefined} aria-hidden>
                ↓
              </span>
            </button>
          </div>
        )}

        {/* Site survey reassurance strip */}
        <div className="dv-survey">
          <div className="dv-survey-copy">
            <span className="dv-survey-icon" aria-hidden>
              <svg viewBox="0 0 24 24">
                <path d="M12 21s7-6.6 7-11.5a7 7 0 1 0-14 0C5 14.4 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.3" />
              </svg>
            </span>
            <div>
              <b>Already have biometric machines or cameras installed?</b>
              <p>
                Our Pune team surveys your gate lanes, cabling and existing devices first — keeping compatible hardware and quoting only what your site actually needs.
              </p>
            </div>
          </div>
          <a
            href="#book"
            data-interest="Security consultation"
            data-details="Requesting an on-site hardware survey and compatibility check."
            className="dv-survey-cta"
          >
            Request a free site survey
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
