import { LangChainTracer } from "@langchain/core/tracers/tracer_langchain";
import { log } from "./logger.js";

/**
 * Create a LangSmith tracing callback handler.
 * Returns undefined if tracing is not configured, which
 * LangChain/LangGraph silently ignores.
 */
export function createTracingHandler(): LangChainTracer | undefined {
  if (
    process.env.LANGCHAIN_TRACING_V2 !== "true" ||
    !process.env.LANGCHAIN_API_KEY
  ) {
    log.warn("LangSmith tracing not configured (set LANGCHAIN_TRACING_V2=true and LANGCHAIN_API_KEY)");
    return undefined;
  }

  const projectName = process.env.LANGCHAIN_PROJECT || "rlm-node-congress-2026";
  log.success(`LangSmith tracing enabled (project: ${projectName})`);

  return new LangChainTracer({ projectName });
}
