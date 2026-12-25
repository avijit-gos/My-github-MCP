/** @format */

import { z } from "zod";
import { MCPServer } from "mcp-use";
import { GithubRepoOverviewSchema } from "./src/schemas/github_repo.schema.js";
import { fetchGithubRepoOverview } from "./src/tools/github_repo.tool.js";

type AppInputType = {
  owner: string;
  repo: string;
};
export const AppInputSchemaType = z.object({
  repo: z.string().describe("Name of the repository"),
  owner: z.string().describe("Name of the repository owner"),
});

/**
 * Create a Server from MCPServer instance
 */
const server = new MCPServer({
  name: "mcp_github_app_2026",
  title: "mcp_github_app_2026",
  description: "A server that provides an overview of GitHub repositories",
  version: "1.0.0",
  instructions: `You are a GitHub repository assistant. You have access to the following tools:
    1. get-repository-overview:
       Get repository details such as name, description, stars, forks, language, and open issues count.
    2. get-repository-open-issues:
       Fetch all open issues of a GitHub repository.
    3. get-repository-contributors:
       Fetch contributors of a GitHub repository.
    4. get-repository-pull-requests:
       Fetch open pull requests of a GitHub repository.
    Always ask for the repository owner and repository name if they are not provided.
    Select the appropriate tool based on the user's request.
  `,
});

/**
 * Register a github overview tool with the server
 */
export const GithubRepoOverviewTool = server.tool(
  {
    name: "get-repository-overview",
    title: "Get Repository Overview",
    description:
      "Get repository details such as name, description, stars, forks, language, and open issues count.",
    inputSchema: AppInputSchemaType,
    outputSchema: GithubRepoOverviewSchema,
    view: {
      name: "repo_overview",
    },
  },
  async ({ owner, repo }) => {
    const data = await fetchGithubRepoOverview(owner, repo);
    const summary = `Repository ${data.name} Overview:
  - Owner: ${data.owner.login}
  - Private: ${data.private}
  - URL: ${data.html_url}
  - Description: ${data.description}
  - Forks: ${data.forks_count}
  - Stars: ${data.stargazers_count}
  - Watchers: ${data.watchers_count}
  - Default Branch: ${data.default_branch}
  - Open Issues: ${data.open_issues_count}
  - Topics: ${data.topics.join(", ")}
  - Language: ${data.language}`;
    return {
      content: [{ type: "text", text: summary }],
      structuredContent: data,
    };
  }
);

export default server;
