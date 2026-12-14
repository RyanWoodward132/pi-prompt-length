/**
 * system-prompt-length
 *
 * Reports the size of the fixed context fed to the model: system prompt,
 * tool definitions, and context files. Measured live, so it works at any
 * point in a session regardless of when the extension was loaded.
 *
 * Usage: /system-prompt-length
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const estimateTokens = (chars: number): number => Math.round(chars / 4);

function sizeOf(value: unknown): number {
  try {
    return JSON.stringify(value).length;
  } catch {
    return 0;
  }
}

export default function (pi: ExtensionAPI) {
  pi.registerCommand("system-prompt-length", {
    description: "Show the size of the system prompt, tools, and context files",
    handler: async (_args, ctx) => {
      const promptChars = ctx.getSystemPrompt().length;

      // Context files (AGENTS.md, CLAUDE.md, ...) are embedded in the system prompt.
      const files = ctx.getSystemPromptOptions().contextFiles ?? [];
      const contextFileCount = files.length;
      const contextFilesChars = files.reduce((sum, file) => sum + file.content.length, 0);

      // Tool definitions declared to the model.
      const activeNames = new Set(pi.getActiveTools());
      const activeTools = pi.getAllTools().filter((tool) => activeNames.has(tool.name));
      let toolsChars = 0;
      for (const tool of activeTools) {
        toolsChars += sizeOf({ name: tool.name, description: tool.description, parameters: tool.parameters });
      }

      const totalChars = promptChars + toolsChars;

      const lines = [
        `System prompt: ${promptChars.toLocaleString()} chars (~${estimateTokens(promptChars).toLocaleString()} tokens)`,
        `Tool definitions (${activeTools.length}): ${toolsChars.toLocaleString()} chars (~${estimateTokens(toolsChars).toLocaleString()} tokens)`,
        `Context files (${contextFileCount}): ${contextFilesChars.toLocaleString()} chars (~${estimateTokens(contextFilesChars).toLocaleString()} tokens)`,
        `Total context: ${totalChars.toLocaleString()} chars (~${estimateTokens(totalChars).toLocaleString()} tokens)`,
      ];

      ctx.ui.notify(lines.join("\n"), "info");
    },
  });
}
