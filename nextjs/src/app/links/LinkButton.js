"use client";
// One link on the /links page. Sends a GA4 "link_click" event (link_name, link_url) before following the link.

const ICONS = {
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  school: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 9.5 12 4l10 5.5-10 5.5L2 9.5Z" />
      <path d="M6 12v4.5c0 1.4 2.7 3 6 3s6-1.6 6-3V12" />
      <path d="M22 9.5V15" />
    </svg>
  ),
  web: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  ),
};

function track(name, href) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "link_click", { link_name: name, link_url: href, transport_type: "beacon" });
  }
}

export default function LinkButton({ name, href, label, sub, image, icon, featured, isNew = true, iconOnly, c }) {
  const common = { href, target: "_blank", rel: "noopener", onClick: () => track(name, href), style: c ? { "--c": c } : undefined };
  if (iconOnly) {
    return (
      <a {...common} className="lp-sbtn" aria-label={label}>
        {ICONS[icon]}
      </a>
    );
  }
  const row = (
    <>
      <span className="lp-ic">{ICONS[icon]}</span>
      <span className="lp-txt">
        <span className="lp-label">{label}</span>
        <span className="lp-sub">{sub}</span>
      </span>
      {featured && isNew && <span className="lp-new">NEW</span>}
    </>
  );
  if (featured) {
    return (
      <a {...common} className="lp-btn lp-feat">
        <span className="lp-thumb"><img src={image} alt={label} loading="eager" /></span>
        <span className="lp-row">{row}</span>
      </a>
    );
  }
  return (
    <a {...common} className="lp-btn">
      {row}
    </a>
  );
}
