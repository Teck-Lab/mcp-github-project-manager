import type { GitHubAppCredentials } from "./credentials";

/**
 * A broken installation configuration must never select a personal identity.
 * Allow other credential sources only when the App is entirely unconfigured
 * and the deployment does not require installation authentication.
 */
export function readGitHubAppCredentials(
  read: (name: string) => string | undefined
): GitHubAppCredentials | undefined {
  const appId = read("GITHUB_APP_ID")?.trim();
  const privateKey = read("GITHUB_APP_PRIVATE_KEY")?.trim();
  const installationId = read("GITHUB_APP_INSTALLATION_ID")?.trim();
  if (!appId && !privateKey && !installationId && read("GITHUB_APP_REQUIRED") !== "true") {
    return undefined;
  }
  if (!appId) throw new Error("Missing GITHUB_APP_ID");
  if (!privateKey) throw new Error("Missing GITHUB_APP_PRIVATE_KEY");
  if (!installationId) throw new Error("Missing GITHUB_APP_INSTALLATION_ID");
  // Private keys are commonly supplied with literal \n escapes in env vars.
  return { appId, privateKey: privateKey.replace(/\\n/g, "\n"), installationId };
}
