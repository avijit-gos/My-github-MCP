/** @format */

import { GithubRepoResponseType } from "../types/github_repo.type.js";

export const fetchGithubRepoOverview = async (
  owner: string,
  repo: string
): Promise<GithubRepoResponseType> => {
  try {
    if (!owner || !repo) {
      throw new Error("Owner and repository name must be provided");
    }
    if (!owner.trim()) throw new Error("Owner name cannot be empty");
    if (!repo.trim()) throw new Error("Repository name cannot be empty");

    const response = await fetch(
      `https://api.github.com/repos/${owner}/${repo}`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "fetch-github-repo-info",
        },
      }
    );

    if (response.status === 404) {
      throw new Error(`Repository ${owner}/${repo} not found`);
    }
    if (response.status === 403) {
      throw new Error(`Access forbidden to repository ${owner}/${repo}`);
    }
    if (response.status === 401) {
      throw new Error(`Unauthorized access to repository ${owner}/${repo}`);
    }
    if (!response.ok) {
      throw new Error(`Failed to fetch repository: ${response.statusText}`);
    }
    const data = (await response.json()) as GithubRepoResponseType;
    console.log(data);
    return {
      name: data.name,
      owner: {
        login: data.owner.login,
      },
      private: data.private,
      html_url: data.html_url,
      description: data.description || "No description provided",
      forks_count: data.forks_count,
      stargazers_count: data.stargazers_count,
      watchers_count: data.watchers_count,
      default_branch: data.default_branch,
      open_issues_count: data.open_issues_count,
      topics: data.topics,
      language: data.language || "Not specified",
    };
  } catch (error) {
    console.log("Error fetching GitHub repository overview:", error);
    throw new Error("Failed to fetch GitHub repository overview");
  }
};
