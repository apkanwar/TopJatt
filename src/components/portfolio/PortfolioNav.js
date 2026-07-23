import { useEffect, useState } from "react";
import Link from "next/link";

// Renders a next/link for internal page routes ("/...") and a plain anchor
// for same-page hash links ("#", "#about"), preserving the design's markup.
function NavAnchor({ href, onClick, className, style, children }) {
  if (href && href.startsWith("/")) {
    return (
      <Link href={href} onClick={onClick} className={className} style={style}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} onClick={onClick} className={className} style={style}>
      {children}
    </a>
  );
}

// Ported from Nav.dc.html — sticky nav with loader, theme toggle,
// scroll progress, mobile menu and back-to-top.
export default function PortfolioNav({ active = "home" }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [section, setSection] = useState("home");
  const [narrow, setNarrow] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const onHome = active === "home";

  useEffect(() => {
    const isNarrow = () => {
      try {
        return window.matchMedia("(max-width:760px)").matches;
      } catch (e) {
        return false;
      }
    };

    const onScroll = () => {
      const el = document.documentElement;
      const st = el.scrollTop || document.body.scrollTop || 0;
      const h = el.scrollHeight - el.clientHeight;
      let sec = "home";
      const a = document.getElementById("about");
      if (a && a.getBoundingClientRect().top <= 140) sec = "about";
      setScrolled(st > 10);
      setProgress(h > 0 ? Math.min(100, (st / h) * 100) : 0);
      setShowTop(st > 460);
      setSection(sec);
    };

    const onResize = () => setNarrow(isNarrow());

    setNarrow(isNarrow());
    onScroll();

    // First-visit loader (once per session)
    let firstVisit = true;
    try {
      firstVisit = !sessionStorage.getItem("ak_loader_shown");
    } catch (e) {
      firstVisit = true;
    }
    let timer;
    if (firstVisit) {
      setLoading(true);
      try {
        sessionStorage.setItem("ak_loader_shown", "1");
      } catch (e) {}
      timer = setTimeout(() => setLoading(false), 1750);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      clearTimeout(timer);
    };
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const dark = root.getAttribute("data-theme") === "dark";
    if (dark) {
      root.removeAttribute("data-theme");
      try {
        localStorage.setItem("ak_theme", "light");
      } catch (e) {}
    } else {
      root.setAttribute("data-theme", "dark");
      try {
        localStorage.setItem("ak_theme", "dark");
      } catch (e) {}
    }
  };

  const scrollTop = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isActive = (k) => {
    if (onHome) {
      if (k === "home") return section === "home";
      if (k === "about") return section === "about";
    }
    return active === k;
  };

  const defs = [
    ["home", "Home", onHome ? "#" : "/"],
    ["about", "About", onHome ? "#about" : "/#about"],
    ["projects", "Projects", "/projects"],
    ["resume", "Resume", "/resume"],
  ];
  const items = defs.map(([k, label, href]) => ({
    key: k,
    label,
    href,
    onClick: onHome && k === "home" ? scrollTop : undefined,
    color: isActive(k) ? "var(--accent)" : "var(--fg-3)",
  }));
  const menuItems = items.concat([
    {
      key: "contact",
      label: "Contact",
      href: "/contact",
      onClick: undefined,
      color: active === "contact" ? "var(--accent)" : "var(--fg-3)",
    },
  ]);

  const cBase = {
    padding: "8px 16px",
    borderRadius: "9px",
    font: "600 14px 'Hanken Grotesk',sans-serif",
  };
  const contactStyle =
    active === "contact"
      ? { ...cBase, background: "var(--accent)", color: "#fff" }
      : { ...cBase, background: "var(--btn-bg)", color: "var(--btn-fg)" };

  const wide = !narrow;
  const menuShown = narrow && menuOpen;

  return (
    <>
      {loading && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            background: "#0b0b0c",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 22,
            animation: "pf-curtainUp 1.7s cubic-bezier(.76,0,.24,1) forwards",
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: 340,
              height: 340,
              borderRadius: "50%",
              background:
                "radial-gradient(circle,rgba(124,120,255,.22),transparent 68%)",
              filter: "blur(20px)",
            }}
          />
          <div
            style={{
              position: "relative",
              display: "flex",
              overflow: "hidden",
              font: "600 clamp(46px,11vw,78px)/1 'Schibsted Grotesk',sans-serif",
              letterSpacing: "-.04em",
              color: "#fff",
            }}
          >
            <span
              style={{
                display: "inline-block",
                transform: "translateY(115%)",
                animation:
                  "pf-letterUp .7s cubic-bezier(.22,.61,.36,1) .12s forwards",
              }}
            >
              A
            </span>
            <span
              style={{
                display: "inline-block",
                transform: "translateY(115%)",
                animation:
                  "pf-letterUp .7s cubic-bezier(.22,.61,.36,1) .24s forwards",
              }}
            >
              K
            </span>
          </div>
          <div
            style={{
              position: "relative",
              width: 132,
              height: 2,
              background: "rgba(255,255,255,.14)",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: "100%",
                background: "linear-gradient(90deg,#7c78ff,#4f46e5)",
                transform: "translateX(-100%)",
                animation: "pf-barSlide 1.05s cubic-bezier(.4,0,.2,1) .38s forwards",
              }}
            />
          </div>
          <div
            style={{
              position: "relative",
              font: "500 10px 'Hanken Grotesk',sans-serif",
              letterSpacing: ".36em",
              color: "rgba(255,255,255,.42)",
              opacity: 0,
              animation: "pf-fadeUp2 .6s ease .55s forwards",
            }}
          >
            AKAMJOT KANWAR
          </div>
        </div>
      )}

      {/* Scroll progress bar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: 2,
          zIndex: 9998,
          background: "var(--accent)",
          width: progress + "%",
          transition: "width .1s linear",
        }}
      />

      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9990,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          padding: scrolled ? "11px 22px" : "16px 26px",
          background: "var(--bg)",
          borderBottom: "1px solid var(--border)",
          boxShadow: scrolled
            ? "0 1px 0 var(--border),0 10px 30px -20px rgba(0,0,0,.22)"
            : "none",
          transition:
            "padding .3s ease,box-shadow .3s ease,background .45s ease",
        }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}
        >
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            title="Toggle light / dark"
            className="pf-theme-btn"
            style={{
              flex: "none",
              width: 24,
              height: 24,
              borderRadius: 7,
              border: "none",
              background: "var(--btn-bg)",
              color: "var(--btn-fg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              font: "700 10px 'Schibsted Grotesk',sans-serif",
              cursor: "pointer",
            }}
          >
            AK
          </button>
          <NavAnchor
            href={onHome ? "#" : "/"}
            onClick={onHome ? scrollTop : undefined}
            style={{
              font: "600 15px 'Schibsted Grotesk',sans-serif",
              letterSpacing: "-.01em",
              color: "var(--fg)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Akamjot Kanwar
          </NavAnchor>
        </div>

        {wide && (
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            {items.map((it) => (
              <NavAnchor
                key={it.key}
                href={it.href}
                onClick={it.onClick}
                className="pf-navlink"
                style={{
                  font: "500 14px 'Hanken Grotesk',sans-serif",
                  color: it.color,
                  whiteSpace: "nowrap",
                }}
              >
                {it.label}
              </NavAnchor>
            ))}
            <NavAnchor
              href="/contact"
              className="pf-contact-btn"
              style={contactStyle}
            >
              Contact
            </NavAnchor>
          </div>
        )}

        {narrow && (
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
            style={{
              flex: "none",
              width: 40,
              height: 40,
              borderRadius: 10,
              border: "1px solid var(--border-2)",
              background: "var(--surface)",
              color: "var(--fg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 17,
              lineHeight: 1,
              cursor: "pointer",
            }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        )}
      </nav>

      {menuShown && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 9985,
            padding: "72px 18px 18px",
            background: "var(--bg)",
            borderBottom: "1px solid var(--border)",
            boxShadow: "0 24px 46px -26px rgba(0,0,0,.45)",
            display: "flex",
            flexDirection: "column",
            gap: 4,
            animation: "pf-slideDown .26s cubic-bezier(.22,.61,.36,1) both",
          }}
        >
          {menuItems.map((it) => (
            <NavAnchor
              key={it.key}
              href={it.href}
              onClick={it.onClick}
              className="pf-menu-item"
              style={{
                padding: "14px 12px",
                borderRadius: 11,
                font: "600 16px 'Hanken Grotesk',sans-serif",
                color: it.color,
              }}
            >
              {it.label}
            </NavAnchor>
          ))}
        </div>
      )}

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="pf-totop"
          style={{
            position: "fixed",
            right: 26,
            bottom: 26,
            zIndex: 9990,
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "1px solid var(--border-2)",
            background: "var(--surface)",
            color: "var(--fg)",
            fontSize: 18,
            lineHeight: 1,
            cursor: "pointer",
            boxShadow: "0 8px 24px -12px rgba(0,0,0,.25)",
            animation: "pf-fadeUp .35s ease both",
          }}
        >
          ↑
        </button>
      )}
    </>
  );
}
