import { ClientOnly } from "@tanstack/react-router";
import { GitHubCalendar } from "react-github-calendar";

const GITHUB_USERNAME = "Mohamed-samy0";

const theme = {
  dark: ["#1f2026", "#5a2a14", "#9a4519", "#e0662a", "#ff7a3d"],
};

export function ActivityView() {
  return (
    <div className="px-6 sm:px-10 py-8 sm:py-10">
      <p className="font-mono text-xs text-muted-foreground mb-6">
        {`# activity.log — github.com/${GITHUB_USERNAME}`}
      </p>
      <div className="overflow-x-auto rounded-xl border border-border bg-card p-5">
        <div className="min-w-[700px] flex justify-center">
          {/* The calendar's server and client markup differ (React error #418 on a direct
              ?file=activity.log load), so render it only after hydration. The placeholder
              matches the rendered calendar (788x178 with these block/font sizes) so nothing shifts. */}
          <ClientOnly fallback={<div aria-hidden className="h-[178px] w-[788px] max-w-full" />}>
            <GitHubCalendar
              username={GITHUB_USERNAME}
              theme={theme}
              colorScheme="dark"
              blockSize={13}
              blockMargin={4}
              fontSize={12}
            />
          </ClientOnly>
        </div>
      </div>
      <p className="mt-5 font-mono text-xs text-muted-foreground">
        {"// consistently committing code, exploring open source and refining architecture."}
      </p>
    </div>
  );
}
