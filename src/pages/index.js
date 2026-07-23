import { useEffect, useState } from "react";
import Image from "next/image";
import PortfolioNav from "@/components/portfolio/PortfolioNav";
import PortfolioFooter from "@/components/portfolio/PortfolioFooter";

const HOBBIES = [
  {
    key: "chess",
    title: "Chess",
    emoji: "♟️",
    blurb:
      "Write more about chess here. When you started, your rating, favourite openings, and what you love about the game. Click to edit this text.",
  },
  {
    key: "poker",
    title: "Poker",
    emoji: "🃏",
    blurb:
      "Write more about poker here. Your game of choice, bankroll approach, and how probability and psychology shape the way you play. Click to edit this text.",
  },
  {
    key: "reading",
    title: "Reading",
    emoji: "📚",
    blurb:
      "Write more about reading here. Favourite books, genres, and the ideas that have shaped how you think. Click to edit this text.",
  },
  {
    key: "trading",
    title: "Trading",
    emoji: "📈",
    blurb:
      "Write more about trading here. What markets you trade, your style, and what keeps you engaged. Click to edit this text.",
  },
  {
    key: "minecraft",
    title: "Minecraft",
    emoji: "⛏️",
    blurb:
      "Write more about Minecraft here. What you like to build, favourite modes, and your best projects. Click to edit this text.",
  },
  {
    key: "sports",
    title: "Sports",
    emoji: "⚽",
    blurb:
      "Write more about sports here. Teams you follow, what you play, and why it matters to you. Click to edit this text.",
  },
];

export default function Home() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = HOBBIES.find((h) => h.key === open);

  return (
    <div className="pf-root">
      <PortfolioNav active="home" />

      {/* Hero */}
      <section
        style={{
          maxWidth: 820,
          margin: "0 auto",
          padding: "120px 32px 44px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 380,
            animation: "pf-fadeUp .9s cubic-bezier(.22,.61,.36,1) .1s both",
          }}
        >
          <div
            style={{
              position: "relative",
              borderRadius: "50%",
              overflow: "hidden",
              border: "1px solid var(--border)",
              boxShadow: "0 40px 80px -40px rgba(0,0,0,.35)",
              aspectRatio: "1 / 1",
              background: "var(--img-bg)",
            }}
          >
            <Image
              src="/topjatt/home.png"
              alt="Akamjot Kanwar"
              fill
              priority
              sizes="380px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
        <h1
          style={{
            margin: "34px 0 0",
            font: "600 clamp(40px,6.8vw,84px)/.98 'Schibsted Grotesk',sans-serif",
            letterSpacing: "-.035em",
            color: "var(--fg)",
            textWrap: "balance",
            animation: "pf-fadeUp .75s cubic-bezier(.22,.61,.36,1) .2s both",
          }}
        >
          Akamjot Kanwar
        </h1>
        <p
          style={{
            margin: "22px 0 0",
            font: "400 clamp(18px,2.4vw,22px)/1.5 'Hanken Grotesk',sans-serif",
            color: "var(--fg-2)",
            maxWidth: 460,
            textWrap: "pretty",
            animation: "pf-fadeUp .75s cubic-bezier(.22,.61,.36,1) .32s both",
          }}
        >
          Student @ University of Toronto studying Mathematics &amp; Physical
          Sciences
        </p>
        <a
          href="#about"
          aria-label="Scroll to about"
          className="pf-scroll-cue"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 7,
            width: "max-content",
            margin: "48px auto 0",
            color: "var(--fg-3)",
            font: "600 11px 'Hanken Grotesk',sans-serif",
            letterSpacing: ".22em",
            animation: "pf-fadeIn 1s ease 1.1s both",
          }}
        >
          SCROLL
          <span
            style={{ fontSize: 15, animation: "pf-bob 1.8s ease-in-out infinite" }}
          >
            ↓
          </span>
        </a>
      </section>

      {/* About */}
      <section
        id="about"
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          padding: "40px 32px 64px",
          scrollMarginTop: 92,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))",
            gap: 40,
            alignItems: "stretch",
          }}
        >
          <div style={{ height: "100%" }}>
            <div
              style={{
                borderRadius: 20,
                overflow: "hidden",
                border: "1px solid var(--border)",
                boxShadow: "0 30px 60px -36px rgba(0,0,0,.32)",
                height: "100%",
                minHeight: 460,
                position: "relative",
                background: "var(--img-bg)",
              }}
            >
              <Image
                src="/topjatt/about.png"
                alt="Akamjot Kanwar headshot"
                fill
                sizes="(min-width:1080px) 520px, 100vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>

          <div>
            <h2
              style={{
                margin: 0,
                font: "600 clamp(34px,5vw,52px)/1.03 'Schibsted Grotesk',sans-serif",
                letterSpacing: "-.03em",
                color: "var(--fg)",
              }}
            >
              Hi, I&apos;m Akam
            </h2>
            <p
              style={{
                margin: "22px 0 0",
                fontSize: 17,
                lineHeight: 1.75,
                color: "var(--fg-2)",
                textWrap: "pretty",
              }}
            >
              I&apos;m a Mathematics and Physical Sciences student at the
              University of Toronto. Write a short paragraph here about who you
              are, what drives you, and how math, markets, and code intersect for
              you.
            </p>
            <p
              style={{
                margin: "16px 0 0",
                fontSize: 17,
                lineHeight: 1.75,
                color: "var(--fg-2)",
                textWrap: "pretty",
              }}
            >
              Add a second paragraph about your background and what you&apos;re
              working toward. Keep it personal and specific.
            </p>

            <div style={{ marginTop: 34 }}>
              <h3
                style={{
                  margin: 0,
                  font: "600 clamp(24px,3vw,30px) 'Schibsted Grotesk',sans-serif",
                  letterSpacing: "-.02em",
                  color: "var(--fg)",
                }}
              >
                Hobbies &amp; Passions
              </h3>
              <p style={{ margin: "10px 0 0", fontSize: 15, color: "var(--fg-3)" }}>
                Tap any card to open it.
              </p>
              <div
                style={{
                  marginTop: 20,
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fill,minmax(min(130px,100%),1fr))",
                  gap: 12,
                }}
              >
                {HOBBIES.map((h) => (
                  <button
                    key={h.key}
                    onClick={() => setOpen(h.key)}
                    className="pf-hobby"
                    style={{
                      textAlign: "left",
                      cursor: "pointer",
                      width: "100%",
                      padding: "18px 16px",
                      borderRadius: 14,
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      fontFamily: "inherit",
                    }}
                  >
                    <span style={{ fontSize: 24, lineHeight: 1 }}>{h.emoji}</span>
                    <div style={{ marginTop: 10 }}>
                      <span
                        style={{
                          font: "600 15px 'Schibsted Grotesk',sans-serif",
                          color: "var(--fg)",
                        }}
                      >
                        {h.title}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hobby modal */}
      {active && (
        <div
          onClick={() => setOpen(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10001,
            background: "rgba(6,6,10,.62)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            animation: "pf-fadeIn .2s ease both",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(520px,100%)",
              maxHeight: "88vh",
              overflow: "auto",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 20,
              boxShadow: "0 50px 100px -30px rgba(0,0,0,.5)",
              padding: 22,
              animation: "pf-popIn .35s cubic-bezier(.22,.61,.36,1) both",
            }}
          >
            <button
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="pf-close"
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                width: 34,
                height: 34,
                borderRadius: "50%",
                border: "1px solid var(--border-2)",
                background: "var(--surface)",
                color: "var(--fg)",
                fontSize: 15,
                cursor: "pointer",
                zIndex: 2,
              }}
            >
              ✕
            </button>
            <div
              style={{
                height: 220,
                borderRadius: 14,
                overflow: "hidden",
                background:
                  "radial-gradient(120% 120% at 30% 20%, var(--accent-weak), transparent 60%), var(--img-bg)",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 84,
              }}
            >
              <span>{active.emoji}</span>
            </div>
            <h3
              style={{
                margin: "18px 0 0",
                font: "600 24px 'Schibsted Grotesk',sans-serif",
                color: "var(--fg)",
              }}
            >
              {active.emoji} {active.title}
            </h3>
            <p
              style={{
                margin: "12px 0 2px",
                fontSize: 15,
                lineHeight: 1.7,
                color: "var(--fg-2)",
              }}
            >
              {active.blurb}
            </p>
          </div>
        </div>
      )}

      <PortfolioFooter />
    </div>
  );
}
