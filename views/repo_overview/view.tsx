/** @format */

import { ThemeProvider, useToolContext } from "mcp-use/react";
import "./view.css";

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en", { notation: "compact" }).format(value);

export default function GithubRepoOverviewView() {
  const view = useToolContext<"get-repository-overview">();

  if (view.status === "pending") {
    return (
      <ThemeProvider>
        <div className='card muted'>
          Loading {view.toolInput?.owner}/{view.toolInput?.repo}...
        </div>
      </ThemeProvider>
    );
  }

  if (view.status === "error") {
    return (
      <ThemeProvider>
        <div className='card error'>{view.error.message}</div>
      </ThemeProvider>
    );
  }

  const repo = view.toolOutput;
  const stats = [
    { label: "Stars", value: repo.stargazers_count },
    { label: "Forks", value: repo.forks_count },
    { label: "Watchers", value: repo.watchers_count },
    { label: "Open issues", value: repo.open_issues_count },
  ];

  return (
    <ThemeProvider>
      <div className='card'>
        <header className='header'>
          <div>
            <div className='muted'>{repo.owner.login}</div>
            <h2 className='title'>{repo.name}</h2>
          </div>
          <span className='badge'>{repo.private ? "Private" : "Public"}</span>
        </header>

        <p className={repo.description ? "" : "muted"}>
          {repo.description ?? "No description provided."}
        </p>

        <div className='stats'>
          {stats.map((stat) => (
            <div key={stat.label} className='stat'>
              <strong>{formatNumber(stat.value)}</strong>
              <span className='muted'>{stat.label}</span>
            </div>
          ))}
        </div>

        {repo.topics.length > 0 && (
          <div className='topics'>
            {repo.topics.map((topic) => (
              <span key={topic} className='badge'>
                {topic}
              </span>
            ))}
          </div>
        )}

        <footer className='footer'>
          <span className='muted'>
            {repo.language ?? "Unknown language"} · {repo.default_branch}
          </span>
          <a href={repo.html_url} target='_blank' rel='noreferrer'>
            View on GitHub
          </a>
        </footer>
      </div>
    </ThemeProvider>
  );
}
