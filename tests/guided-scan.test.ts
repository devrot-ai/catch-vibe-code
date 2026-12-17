import { describe, expect, test } from "bun:test";
import { isGithubRepoInput } from "../src/lib/guided-scan";

describe("guided scan repository input", () => {
  test("accepts public GitHub owner/repository URLs with or without a scheme", () => {
    expect(isGithubRepoInput("https://github.com/devrot-ai/remebrain")).toBe(true);
    expect(isGithubRepoInput("github.com/devrot-ai/remebrain/")).toBe(true);
  });

  test("rejects website URLs and GitHub URLs that are not repository paths", () => {
    expect(isGithubRepoInput("https://example.com/owner/repo")).toBe(false);
    expect(isGithubRepoInput("https://github.com/devrot-ai")).toBe(false);
    expect(isGithubRepoInput("javascript:alert(1)")).toBe(false);
  });
});