import { ASPEN } from "@/lib/aspen";
import BrandMark from "@/components/BrandMark";

export default function MobileGate() {
  return (
    <div className="mobile-gate" role="dialog" aria-modal="true" aria-labelledby="mobile-gate-title">
      <div className="mobile-gate-card">
        <BrandMark className="mobile-gate-brand" />
        <p className="mobile-gate-eyebrow">Mobile experience</p>
        <h1 id="mobile-gate-title" className="mobile-gate-title">
          In progress
        </h1>
        <p className="mobile-gate-copy">
          The {ASPEN.shortName} website is being refined for phones. Please open
          this site on a desktop or laptop for now.
        </p>
        <div className="mobile-gate-actions">
          <a className="mobile-gate-btn" href={ASPEN.phoneHref}>
            Call {ASPEN.phone}
          </a>
          <a
            className="mobile-gate-link"
            href={ASPEN.whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us
          </a>
        </div>
      </div>
    </div>
  );
}
