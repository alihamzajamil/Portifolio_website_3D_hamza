import { config } from "@/data/config";
import { GitHubStarsButton } from "../ui/shadcn-io/github-stars-button";

export default function GitHubStars({ className }: { className?: string }) {
  return (
    <GitHubStarsButton
      href={config.github.repoUrl}
      stars={config.github.stars}
      aria-label="View portfolio source on GitHub"
      className={className}
    />
  );
}
