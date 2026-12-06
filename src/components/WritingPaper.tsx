import { useEffect } from "react";
import "./Founder.css";

export default function WritingPaper({ title, body }: { title: string; body?: string }) {
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <main className="personal-site">
      <div className="personal-column">
        <header className="personal-header">
          <h1>{title}</h1>
        </header>
        <a className="personal-paper-main" href="/">
          <span aria-hidden="true">←</span> Main
        </a>
        {body && <article className="personal-paper-body" dangerouslySetInnerHTML={{ __html: body }} />}
      </div>
    </main>
  );
}
