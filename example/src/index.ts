#!/usr/bin/env node
import "dotenv/config";
import { readFileSync } from "fs";
import { graph } from "./graph.js";
import { log } from "./utils/logger.js";
import { createTracingHandler } from "./utils/tracing.js";

/**
 * CLI entry point for the True RLM demo.
 * Matches the demo output format from the presentation slides.
 */
async function main() {
  try {
    // Parse command line arguments
    const filePath = process.argv[2] || "./data/api-v2-migration-guide.md";
    const query =
      process.argv[3] || "What are all the breaking changes in the v2 API migration?";

    log.info("🚀 True Recursive Language Model Demo\n");
    log.step("Config", `File: ${filePath}`);
    log.step("Config", `Query: ${query}\n`);

    // Initialize LangSmith tracing (if configured)
    const tracer = createTracingHandler();

    // Read the document
    const document = readFileSync(filePath, "utf-8");
    log.success(
      `Loaded document (${document.length.toLocaleString()} characters)\n`
    );

    // Initialize state
    const initialState = {
      query,
      document,
      generatedCode: "",
      executionOutput: "",
      executionMetadata: [],
      turn: 0,
      maxTurns: 5,
      finalAnswer: "",
    };

    // Track start time
    const startTime = Date.now();

    // Invoke the graph (with LangSmith tracing if available)
    log.info("Starting RLM execution...\n");
    const result = await graph.invoke(initialState, {
      callbacks: tracer ? [tracer] : undefined,
    });

    // Calculate execution time
    const executionTime = ((Date.now() - startTime) / 1000).toFixed(1);

    // Display the final answer
    log.info("\n" + "=".repeat(80));
    log.info("FINAL ANSWER");
    log.info("=".repeat(80) + "\n");
    console.log(result.finalAnswer);
    log.info("\n" + "=".repeat(80));
    log.success(
      `\nComplete: Execution finished in ${executionTime}s (${result.turn} turns)\n`
    );
  } catch (error) {
    log.error(
      `Error: ${error instanceof Error ? error.message : String(error)}`
    );
    if (error instanceof Error && error.stack) {
      console.error(error.stack);
    }
    process.exit(1);
  }
}

main();
