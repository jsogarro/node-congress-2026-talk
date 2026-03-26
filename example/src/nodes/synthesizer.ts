import { ChatAnthropic } from "@langchain/anthropic";
import { RunnableConfig } from "@langchain/core/runnables";
import { RLMState } from "../state.js";
import { log } from "../utils/logger.js";

const model = new ChatAnthropic({
  model: "claude-sonnet-4-20250514",
  temperature: 0,
});

/**
 * Synthesizer node: creates final answer from execution results.
 *
 * Takes the executionOutput from the code executor and synthesizes
 * it into a comprehensive, user-friendly answer.
 */
export async function synthesizer(
  state: typeof RLMState.State,
  config?: RunnableConfig
): Promise<Partial<typeof RLMState.State>> {
  log.step("Synthesizer", "Generating final answer...");

  const prompt = `Query: ${state.query}

Execution results from code analysis:
${state.executionOutput}

Previous exploration metadata:
${state.executionMetadata.join("\n")}

Synthesize these results into a comprehensive, well-structured answer to the user's query.`;

  const response = await model.invoke(
    [
      {
        role: "system",
        content:
          "Synthesize execution results into a comprehensive answer. Be clear and concise.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    config
  );

  const finalAnswer =
    typeof response.content === "string"
      ? response.content
      : JSON.stringify(response.content);

  log.success("Answer synthesized");

  return {
    finalAnswer,
  };
}
