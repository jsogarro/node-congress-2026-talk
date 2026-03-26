import { ChatAnthropic } from "@langchain/anthropic";
import { RunnableConfig } from "@langchain/core/runnables";
import { RLMState } from "../state.js";
import { log } from "../utils/logger.js";

const model = new ChatAnthropic({
  model: "claude-sonnet-4-20250514",
  temperature: 0,
});

/**
 * System prompt for the orchestrator LLM.
 * Instructs the model to generate TypeScript code using utility functions.
 */
const RLM_SYSTEM_PROMPT = `You are a code-generating AI that writes JavaScript to analyze documents stored in a sandboxed Node.js VM.

You have access to these utility functions:

**Document Access:**
- P — Global string containing the full document (read-only). You can check P.length.

**Search Tools:**
- search(pattern) — Find all literal occurrences. Returns array of { index, context } where context is ±100 chars around the match.
- searchRegex(pattern, flags) — Regex search. Returns array of { index, match, context }.

**Extraction Tools:**
- slice(start, end) — Return P.slice(start, end).
- extractSection(startMarker, endMarker) — Extract all text between pairs of markers.
- getSections(delimiter) — Split P by delimiter.

**Analysis Tools (async — MUST use await):**
- await analyze(query, text) — Send text to a sub-LLM for analysis. Keep text under 10,000 chars for best results.
- await analyzeMultiple(query, texts) — Analyze multiple texts in parallel. Each text should be under 10,000 chars.

**Output:**
- setFinal(result) — Signal completion with the final answer string.
- log(message) — Log a progress message.

**Strategy for large documents (>100K chars):**
1. First, use search() or searchRegex() to find relevant markers/headings
2. Use the markers' indices to slice() focused sections (5,000-10,000 chars each)
3. Keep the number of sections manageable: 3-8 sections is ideal
4. Use analyzeMultiple() on these focused sections
5. Combine the analysis results and call setFinal()

**Rules:**
- Write plain JavaScript. No type annotations (no : string, : number, etc.)
- ALWAYS await analyze() and analyzeMultiple()
- Keep each text passed to analyze() under 10,000 chars
- Aim for 3-8 sub_RLM calls, not dozens
- Use log() to report what you find
- Call setFinal() exactly once with your complete answer

Return ONLY the code inside a \`\`\`typescript block. No explanations outside the block.`;

/**
 * Orchestrator node: generates TypeScript code to explore the document.
 *
 * The LLM sees:
 * - Document metadata (length, previous exploration results)
 * - The query
 * - Previous turn metadata (what it learned so far)
 *
 * The LLM does NOT see the full document P - it must use code to explore it.
 */
export async function orchestrator(
  state: typeof RLMState.State,
  config?: RunnableConfig
): Promise<Partial<typeof RLMState.State>> {
  const turnNum = state.turn + 1;
  log.step("Orchestrator", `Turn ${turnNum} — LLM generating code...`);

  // Build prompt with metadata about P, not P itself
  const metadataInfo =
    state.executionMetadata.length > 0
      ? `\n\nPrevious exploration results:\n${state.executionMetadata.join("\n")}`
      : "";

  const prompt = `You have access to a document stored in variable P.

Document metadata:
- Length: ${state.document.length.toLocaleString()} characters
- Available via: P (global variable)
${metadataInfo}

User query: ${state.query}

Write TypeScript code using the utility functions to find the answer. Use analyze() or analyzeMultiple() for sub-analyses. Call setFinal() when you have the complete answer.`;

  const response = await model.invoke(
    [
      { role: "system", content: RLM_SYSTEM_PROMPT },
      { role: "user", content: prompt },
    ],
    config
  );

  const content =
    typeof response.content === "string"
      ? response.content
      : JSON.stringify(response.content);

  // Extract code from markdown code blocks
  const codeMatch = content.match(/```typescript\s*([\s\S]*?)\s*```/);
  const generatedCode = codeMatch ? codeMatch[1].trim() : content.trim();

  log.success(`Generated ${generatedCode.split("\n").length} lines of code`);

  return {
    generatedCode,
    turn: turnNum,
  };
}
