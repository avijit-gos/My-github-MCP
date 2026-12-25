/** @format */

import { z } from "zod";

export const GithubRepoOverviewSchema = z.object({
  name: z.string().describe("Name of the repository"),
  owner: z.object({
    login: z.string().describe("Name of the owner of the repository"),
  }),
  private: z.boolean().describe("Indicates if the repository is private"),
  html_url: z.string().describe("URL of the repository"),
  description: z.string().nullable().describe("Description of the repository"),
  forks_count: z.number().describe("Number of forks of the repository"),
  stargazers_count: z
    .number()
    .describe("Number of stargazers of the repository"),
  watchers_count: z.number().describe("Number of watchers of the repository"),
  default_branch: z.string().describe("Default branch of the repository"),
  open_issues_count: z
    .number()
    .describe("Number of open issues of the repository"),
  topics: z.array(z.string()).describe("Topics of the repository"),
  language: z
    .string()
    .nullable()
    .describe("Programming language of the repository"),
});
