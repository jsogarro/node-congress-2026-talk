import { StateGraph, START, END } from "@langchain/langgraph";
import { RLMState } from "./state.js";
import { orchestrator } from "./nodes/orchestrator.js";
import { codeExecutor } from "./nodes/code-executor.js";
import { synthesizer } from "./nodes/synthesizer.js";

/**
 * Routing after orchestrator node.
 *
 * If maxTurns reached → go to synthesizer
 * Otherwise → go to code executor
 */
function routeAfterOrchestrator(state: typeof RLMState.State): string {
  if (state.turn >= state.maxTurns) {
    return "synthesizer";
  }
  return "codeExecutor";
}

/**
 * Routing after code executor node.
 *
 * If results ready (isFinal flag or max turns) → go to synthesizer
 * Otherwise → loop back to orchestrator for another turn
 */
function routeAfterExecution(state: typeof RLMState.State): string {
  // Check if code called setFinal (indicated in metadata or output)
  const hasFinalResult =
    state.executionOutput.includes("Final result") ||
    state.executionMetadata.some((m) => m.includes("Final result"));

  if (hasFinalResult || state.turn >= state.maxTurns) {
    return "synthesizer";
  }

  return "orchestrator"; // Loop back for another turn
}

/**
 * RLM graph topology:
 *
 * START → Orchestrator
 * Orchestrator →|generated code| Code Executor
 * Orchestrator →|max turns reached| Synthesizer
 * Code Executor →|needs another turn| Orchestrator (loop)
 * Code Executor →|results ready| Synthesizer
 * Synthesizer → END
 */
const graph = new StateGraph(RLMState)
  .addNode("orchestrator", orchestrator)
  .addNode("codeExecutor", codeExecutor)
  .addNode("synthesizer", synthesizer)
  .addEdge(START, "orchestrator")
  .addConditionalEdges("orchestrator", routeAfterOrchestrator)
  .addConditionalEdges("codeExecutor", routeAfterExecution)
  .addEdge("synthesizer", END)
  .compile();

export { graph };
