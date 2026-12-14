# system-prompt-length

A [Pi](https://pi.dev) extension that reports how much fixed context you are feeding the model in the current session.

Running `/system-prompt-length` prints:

```
System prompt: 10,322 chars (~2,581 tokens)
Tool definitions (14): 8,412 chars (~2,103 tokens)
Context files (3): 3,912 chars (~978 tokens)
Total context: 18,734 chars (~4,684 tokens)
```

## What it measures

- **System prompt** — Pi's current system prompt string, via `ctx.getSystemPrompt()`.
- **Tool definitions** — the tools currently declared to the model (`pi.getActiveTools()`), measured as their name, description, and parameter schema.
- **Context files** — the loaded `AGENTS.md`, `CLAUDE.md`, and other context files, summed content length.
- **Total context** — system prompt + tool definitions.

The measurement is taken live at the moment you run the command, so it works at any point in a session and is independent of when the extension was loaded.

## Install

```sh
pi install npm:system-prompt-length
```

Then reload the session or restart Pi.

## Usage

Type `/system-prompt-length`. The result appears as a notification.

## Notes

- Token counts are an estimate using ~4 characters per token, not exact billed tokens.
- "Tool definitions" estimates the declarations as name + description + parameter schema; the provider's exact per-request JSON wrapper differs slightly between APIs.
- "Context files" is a breakdown item that is already contained within the system prompt, so it is not added again into the total.

## Development

The extension ships as TypeScript and runs through Pi's `jiti` loader without a build step.

```sh
# Test locally without installing
pi -e ./src/index.ts
```

## License

MIT
