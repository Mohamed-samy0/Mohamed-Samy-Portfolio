// PostToolUse hook: format the file Claude just wrote or edited with the project's Prettier.
// Reads the hook payload (JSON) from stdin. Never fails the tool call: errors are reported, not thrown.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

let input = "";
for await (const chunk of process.stdin) input += chunk;

let filePath;
try {
  const payload = JSON.parse(input);
  filePath = payload.tool_response?.filePath ?? payload.tool_input?.file_path;
} catch {
  process.exit(0);
}
if (!filePath || !existsSync(filePath)) process.exit(0);

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const prettier = path.join(projectDir, "node_modules", "prettier", "bin", "prettier.cjs");
if (!existsSync(prettier)) process.exit(0);

// --ignore-unknown skips files Prettier has no parser for; .prettierignore is honored.
const result = spawnSync(process.execPath, [prettier, "--write", "--ignore-unknown", filePath], {
  cwd: projectDir,
  encoding: "utf8",
});
if (result.status !== 0) {
  process.stderr.write(`prettier hook: ${result.stderr || result.stdout}`);
}
process.exit(0);
