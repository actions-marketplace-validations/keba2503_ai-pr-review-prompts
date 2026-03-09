import * as core from "@actions/core";
import * as github from "@actions/github";
import { getPrompt } from "./prompts";
import { callLLM } from "./providers";

async function getDiff(octokit: ReturnType<typeof github.getOctokit>, prNumber: number): Promise<string> {
  const { owner, repo } = github.context.repo;
  const { data } = await octokit.rest.pulls.get({
    owner,
    repo,
    pull_number: prNumber,
    mediaType: { format: "diff" },
  });
  return data as unknown as string;
}

function truncateDiff(diff: string, maxSize: number): string {
  if (diff.length <= maxSize) return diff;
  const truncated = diff.slice(0, maxSize);
  const lastNewline = truncated.lastIndexOf("\n");
  return truncated.slice(0, lastNewline) + "\n\n[...truncated due to size]";
}

async function postAsComment(
  octokit: ReturnType<typeof github.getOctokit>,
  prNumber: number,
  body: string
): Promise<void> {
  const { owner, repo } = github.context.repo;
  await octokit.rest.issues.createComment({
    owner,
    repo,
    issue_number: prNumber,
    body,
  });
}

async function postAsReview(
  octokit: ReturnType<typeof github.getOctokit>,
  prNumber: number,
  body: string
): Promise<void> {
  const { owner, repo } = github.context.repo;
  await octokit.rest.pulls.createReview({
    owner,
    repo,
    pull_number: prNumber,
    event: "COMMENT",
    body,
  });
}

function buildReviewBody(reviewType: string, content: string): string {
  const header = `## AI Review — \`${reviewType}\`\n\n`;
  const footer = "\n\n---\n*Powered by [ai-pr-review-prompts](https://github.com/keba2503/ai-pr-review-prompts)*";
  return header + content + footer;
}

async function run(): Promise<void> {
  const pr = github.context.payload.pull_request;
  if (!pr) {
    core.setFailed("This action only works on pull_request events.");
    return;
  }

  const provider = core.getInput("provider", { required: true });
  const apiKey = core.getInput("api-key", { required: true });
  const model = core.getInput("model") || undefined;
  const reviewType = core.getInput("review-type") || "full";
  const maxDiffSize = parseInt(core.getInput("max-diff-size") || "60000", 10);
  const postAs = core.getInput("post-as") || "comment";
  const githubToken = core.getInput("github-token", { required: true });

  const octokit = github.getOctokit(githubToken);
  const prNumber = pr.number;

  core.info(`Starting ${reviewType} review for PR #${prNumber}`);
  core.info(`Provider: ${provider}, Model: ${model || "default"}`);

  const prompt = getPrompt(reviewType);

  core.info("Fetching PR diff...");
  const rawDiff = await getDiff(octokit, prNumber);
  const diff = truncateDiff(rawDiff, maxDiffSize);
  core.info(`Diff size: ${rawDiff.length} chars${rawDiff.length > maxDiffSize ? ` (truncated to ${maxDiffSize})` : ""}`);

  core.info("Sending to AI provider...");
  const response = await callLLM(provider, prompt, diff, { apiKey, model });

  const body = buildReviewBody(reviewType, response.content);

  core.info(`Posting review as ${postAs}...`);
  if (postAs === "review") {
    await postAsReview(octokit, prNumber, body);
  } else {
    await postAsComment(octokit, prNumber, body);
  }

  core.info("Review posted successfully.");
}

run().catch((error) => {
  core.setFailed(error instanceof Error ? error.message : String(error));
});
