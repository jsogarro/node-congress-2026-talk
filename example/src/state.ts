import { Annotation } from "@langchain/langgraph";

/**
 * RLM State definition matching the presentation slides exactly.
 *
 * This state tracks the symbolic programming approach where:
 * - The LLM generates TypeScript code (generatedCode)
 * - Code executes in a Deno sandbox with document as variable P
 * - Execution results and metadata accumulate across turns
 */
export const RLMState = Annotation.Root({
  // The user's question
  query: Annotation<string>,

  // The full source document (injected as P in sandbox)
  document: Annotation<string>,

  // LLM-generated TypeScript code to execute in sandbox
  generatedCode: Annotation<string>({
    reducer: (_, b) => b, // Replace on each turn
    default: () => "",
  }),

  // Results from sandbox code execution
  executionOutput: Annotation<string>({
    reducer: (_, b) => b, // Replace on each turn
    default: () => "",
  }),

  // Metadata accumulated across all turns (what the LLM "learned")
  executionMetadata: Annotation<string[]>({
    reducer: (a, b) => [...a, ...b], // Accumulate
    default: () => [],
  }),

  // Current turn counter
  turn: Annotation<number>({
    reducer: (_, b) => b,
    default: () => 0,
  }),

  // Maximum turns before forcing synthesis
  maxTurns: Annotation<number>({
    reducer: (_, b) => b,
    default: () => 5,
  }),

  // Synthesized final answer
  finalAnswer: Annotation<string>({
    reducer: (_, b) => b,
    default: () => "",
  }),
});
