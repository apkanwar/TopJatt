// Ported from Footer.dc.html
export default function PortfolioFooter() {
  return (
    <footer
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
        padding: "26px 32px",
        fontFamily: "'Hanken Grotesk',system-ui,sans-serif",
        color: "var(--fg)",
        transition: "background .45s ease,color .45s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 13,
          color: "var(--fg-3)",
        }}
      >
        <span>© 2026. All rights reserved.</span>
        <span
          style={{ display: "inline-flex", alignItems: "center", gap: 9 }}
        >
          Built by
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "5px 11px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              background: "var(--surface-2)",
            }}
          >
            <span
              style={{
                width: 16,
                height: 16,
                borderRadius: 4,
                background: "var(--btn-bg)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                font: "700 9px 'Schibsted Grotesk',sans-serif",
                color: "var(--btn-fg)",
              }}
            >
              T
            </span>
            <strong style={{ color: "var(--fg)", fontWeight: 600 }}>
              Topjatt inc
            </strong>
          </span>
        </span>
      </div>
    </footer>
  );
}
