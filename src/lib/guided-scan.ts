export function isGithubRepoInput(value: string): boolean {
  try {
    const candidate = value.includes("://") ? value : `https://${value}`;
    const parsed = new URL(candidate);
    const pathParts = parsed.pathname.split("/").filter(Boolean);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname.toLowerCase() === "github.com" &&
      pathParts.length === 2
    );
  } catch {
    return false;
  }
}