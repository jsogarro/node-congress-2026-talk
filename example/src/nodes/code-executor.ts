import { ChatAnthropic } from "@langchain/anthropic";
import { RunnableConfig } from "@langchain/core/runnables";
import { RLMState } from "../state.js";
import { Sandbox } from "../sandbox.js";
import { log } from "../utils/logger.js";

// LLM for sub_RLM calls
const model = new ChatAnthropic({
  model: "claude-sonnet-4-20250514",
  temperature: 0,
});

// Global sandbox instance (persists across turns)
let globalSandbox: Sandbox | null = null;

// Current config for sub_RLM calls (updated each turn)
let currentConfig: RunnableConfig | undefined;

/**
 * Get or create the sandbox with the document.
 * The sandbox persists across turns to maintain variable state.
 */
function getOrCreateSandbox(
  document: string,
  llmFunction: (query: string, text: string) => Promise<string>
): Sandbox {
  if (!globalSandbox) {
    globalSandbox = new Sandbox(document, llmFunction);
  }
  return globalSandbox;
}

/**
 * LLM function for sub_RLM calls.
 * Makes a direct LLM call with the query and text.
 * Forwards the current RunnableConfig so LangSmith traces sub_RLM calls.
 */
async function handleSubRLM(query: string, text: string): Promise<string> {
  const prompt = `${query}\n\nText to analyze:\n${text}`;
  const response = await model.invoke(prompt, currentConfig);

  return typeof response.content === "string"
    ? response.content
    : JSON.stringify(response.content);
}

/**
 * Code executor node: executes LLM-generated code in the Node.js VM sandbox.
 *
 * - Creates/reuses persistent sandbox (vm.Context)
 * - Executes generatedCode with P and utility functions available
 * - Handles sub_RLM requests via analyze()/analyzeMultiple()
 * - Returns execution output and metadata
 */
export async function codeExecutor(
  state: typeof RLMState.State,
  config?: RunnableConfig
): Promise<Partial<typeof RLMState.State>> {
  log.step("Code Executor", "Executing generated code...");

  // Store config so sub_RLM calls inherit tracing
  currentConfig = config;

  try {
    const sandbox = getOrCreateSandbox(state.document, handleSubRLM);
    const result = await sandbox.execute(state.generatedCode);

    const preview = result.output.slice(0, 120).replace(/\n/g, " ");
    log.success(`Execution complete: ${preview}...`);

    return {
      executionOutput: result.output,
      executionMetadata: [result.metadata],
    };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    log.error(`Execution failed: ${errorMsg}`);

    return {
      executionOutput: `Error: ${errorMsg}`,
      executionMetadata: [`Error during execution: ${errorMsg}`],
    };
  }
}
