import PortfolioNav from "@/components/portfolio/PortfolioNav";
import PortfolioFooter from "@/components/portfolio/PortfolioFooter";

export default function Projects() {
  return (
    <div
      className="pf-root"
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <PortfolioNav active="projects" />
      <section
        style={{
          flex: 1,
          maxWidth: 820,
          margin: "0 auto",
          padding: "128px 32px 72px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            margin: 0,
            font: "600 clamp(36px,6vw,64px)/1.02 'Schibsted Grotesk',sans-serif",
            letterSpacing: "-.03em",
            color: "var(--fg)",
          }}
        >
          Projects
        </h1>
        <p
          style={{
            margin: "18px 0 0",
            font: "400 clamp(16px,2.2vw,19px)/1.6 'Hanken Grotesk',sans-serif",
            color: "var(--fg-2)",
            maxWidth: 440,
          }}
        >
          Coming soon.
        </p>
      </section>
      <PortfolioFooter />
    </div>
  );
}
