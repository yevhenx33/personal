import { useLayoutEffect, useRef } from "react";
import portrait from "../assets/AV.png";
import { listedPublications } from "../publications";
import "./Founder.css";

export default function Founder() {
  const introRef = useRef<HTMLElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const clearLegacySectionLink = () => {
      const { pathname, search, hash } = window.location;
      if (pathname === "/" && (hash === "#work" || hash === "#writing")) {
        window.history.replaceState(window.history.state, "", pathname + search);
      }
    };

    clearLegacySectionLink();
    window.addEventListener("hashchange", clearLegacySectionLink);
    return () => window.removeEventListener("hashchange", clearLegacySectionLink);
  }, []);

  useLayoutEffect(() => {
    const intro = introRef.current;
    const bio = bioRef.current;
    if (!intro || !bio) return;

    const syncPortraitHeight = () => {
      intro.style.setProperty("--portrait-height", `${bio.getBoundingClientRect().height}px`);
    };

    syncPortraitHeight();
    const observer = new ResizeObserver(syncPortraitHeight);
    observer.observe(bio);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="personal-site">
      <div className="personal-column">
        <header className="personal-header">
          <h1>Yevhen</h1>
        </header>

        <main className="personal-content">
          <section ref={introRef} className="personal-intro" aria-label="About Yevhen">
            <img src={portrait} width="1892" height="1944" alt="Yevhen’s profile image" />
            <div ref={bioRef}>
              <p>I design and build DeFi protocols.</p>
              <p>I’m currently building <a href="https://rld.fi/">RLD</a>, an Open Data Node for on-chain finance: free historical and live data, stress simulation and exposure tracing.</p>
              <p>I’m obsessed with data, latency optimization and on-chain mechanism design.</p>
              <p>Outside work, I’m interested in Jungian psychology, philosophy and specialty coffee.</p>
            </div>
          </section>

          <section aria-labelledby="work-heading">
            <h2 id="work-heading">Selected work</h2>
            <dl className="personal-projects">
              <div>
                <dt><a href="https://rld.fi/">RLD</a></dt>
                <dd>Open Data Node. Self-host, sync, and query historical and live on-chain financial data.</dd>
              </div>
              <div>
                <dt><a href="https://x.com/lumisfi_">Lumis</a></dt>
                <dd>Delta-neutral and ETH denominated vaults with built-in impermanent loss hedging.</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="writing-heading">
            <h2 id="writing-heading">Writing</h2>
            <ul className="personal-archive">
              {listedPublications.map(({ date, title, url }, index) => {
                const startsYear = listedPublications[index - 1]?.date !== date;
                return (
                  <li key={url} className={startsYear ? "personal-year-start" : undefined}>
                    <time dateTime={date} className={startsYear ? undefined : "sr-only"}>
                      {date}
                    </time>
                    <a href={url} target="_blank" rel="noopener">{title}</a>
                  </li>
                );
              })}
            </ul>
          </section>
        </main>

        <footer className="personal-footer">
          <a href="https://github.com/yevhenx33">GitHub</a>
          <a href="https://t.me/yevhenx">Telegram</a>
          <a href="https://x.com/yevhenx">X</a>
          <a href="mailto:yevhen@rld.fi">Email</a>
        </footer>
      </div>
    </div>
  );
}
