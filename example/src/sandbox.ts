import vm from "node:vm";
import { log } from "./utils/logger.js";

/**
 * Execution result from sandbox
 */
export interface SandboxResult {
  output: string;
  metadata: string;
  isFinal: boolean;
}

/**
 * Node.js VM sandbox for executing LLM-generated code.
 *
 * Implements the RLM symbolic programming model:
 * - Document injected as global variable P (symbolic handle)
 * - Utility functions for deterministic document exploration
 * - analyze()/analyzeMultiple() for recursive sub_RLM calls
 * - setFinal() to signal completion
 * - Persistent context across turns (maintains variable state)
 *
 * Uses Node's vm module for isolation — no subprocess, no IPC,
 * no async coordination issues.
 */
export class Sandbox {
  private context: vm.Context;
  private llmFunction: (query: string, text: string) => Promise<string>;
  private subRLMCounter = 0;

  constructor(
    document: string,
    llmFunction: (query: string, text: string) => Promise<string>
  ) {
    this.llmFunction = llmFunction;

    // Logs and final result accumulate here
    const logs: string[] = [];
    let finalResult = "";
    let finalCalled = false;

    // Reference to this for closures
    const self = this;

    // Build the sandbox context with P and all utility functions
    this.context = vm.createContext({
      // The symbolic handle — the document lives here, not in the LLM context
      P: document,

      // Search for literal pattern, return index + surrounding context
      search(pattern: string): Array<{ index: number; context: string }> {
        const P = self.context.P as string;
        const results: Array<{ index: number; context: string }> = [];
        let pos = 0;
        while (pos < P.length) {
          const index = P.indexOf(pattern, pos);
          if (index === -1) break;
          const start = Math.max(0, index - 100);
          const end = Math.min(P.length, index + pattern.length + 100);
          results.push({ index, context: P.slice(start, end) });
          pos = index + 1;
        }
        return results;
      },

      // Regex search
      searchRegex(
        pattern: string,
        flags?: string
      ): Array<{ index: number; match: string; context: string }> {
        const P = self.context.P as string;
        const results: Array<{
          index: number;
          match: string;
          context: string;
        }> = [];
        const regex = new RegExp(pattern, flags || "g");
        let m;
        while ((m = regex.exec(P)) !== null) {
          const start = Math.max(0, m.index - 100);
          const end = Math.min(P.length, m.index + m[0].length + 100);
          results.push({
            index: m.index,
            match: m[0],
            context: P.slice(start, end),
          });
        }
        return results;
      },

      // Slice document
      slice(start: number, end: number): string {
        return (self.context.P as string).slice(start, end);
      },

      // Extract text between markers
      extractSection(startMarker: string, endMarker: string): string[] {
        const P = self.context.P as string;
        const sections: string[] = [];
        let pos = 0;
        while (pos < P.length) {
          const startIdx = P.indexOf(startMarker, pos);
          if (startIdx === -1) break;
          const endIdx = P.indexOf(
            endMarker,
            startIdx + startMarker.length
          );
          if (endIdx === -1) {
            sections.push(P.slice(startIdx + startMarker.length));
            break;
          }
          sections.push(
            P.slice(startIdx + startMarker.length, endIdx)
          );
          pos = endIdx + endMarker.length;
        }
        return sections;
      },

      // Split P into sections
      getSections(delimiter: string): string[] {
        return (self.context.P as string).split(delimiter);
      },

      // Recursive sub_RLM call — invokes the LLM on a sub-query
      async analyze(query: string, text: string): Promise<string> {
        self.subRLMCounter++;
        const n = self.subRLMCounter;
        log.step("Sandbox", `sub_RLM(${n}): ${query.slice(0, 60)}...`);
        const result = await self.llmFunction(query, text);
        return result;
      },

      // Parallel sub_RLM on multiple texts
      async analyzeMultiple(
        query: string,
        texts: string[]
      ): Promise<string[]> {
        log.step(
          "Sandbox",
          `Analyzing ${texts.length} sections in parallel...`
        );
        const promises = texts.map((text, i) => {
          self.subRLMCounter++;
          const n = self.subRLMCounter;
          log.step(
            "Sandbox",
            `sub_RLM(${n}/${texts.length}): ${query.slice(0, 40)}...`
          );
          return self.llmFunction(query, text);
        });
        return Promise.all(promises);
      },

      // Signal final result
      setFinal(result: string): void {
        finalResult = result;
        finalCalled = true;
      },

      // Log metadata for the orchestrator
      log(message: string): void {
        logs.push(message);
        log.step("Sandbox", `metadata: "${message}"`);
      },

      // Internal accessors for the executor to read results
      _getLogs: () => logs,
      _getFinalResult: () => finalResult,
      _isFinalCalled: () => finalCalled,
      _resetForExecution: () => {
        logs.length = 0;
        finalResult = "";
        finalCalled = false;
      },
    });
  }

  /**
   * Execute LLM-generated code in the sandbox.
   * The code runs in the persistent vm.Context so variables
   * defined in previous turns are still accessible.
   */
  async execute(code: string): Promise<SandboxResult> {
    log.step("Sandbox", `Executing: ${code.split("\n")[0].slice(0, 80)}...`);

    // Reset per-execution state
    (this.context._resetForExecution as () => void)();

    // Wrap in async IIFE so top-level await works
    const wrapped = `(async () => {\n${code}\n})()`;

    try {
      const script = new vm.Script(wrapped, {
        filename: "rlm-generated.js",
      } as vm.ScriptOptions);

      // Run and await the async result
      const promise = script.runInContext(this.context);
      await promise;

      const logs = (this.context._getLogs as () => string[])();
      const finalCalled = (this.context._isFinalCalled as () => boolean)();
      const finalResult = (
        this.context._getFinalResult as () => string
      )();

      if (finalCalled) {
        return {
          output: finalResult,
          metadata: `Final result. Logs: ${logs.join("; ")}`,
          isFinal: true,
        };
      }

      return {
        output: logs.join("\n") || "Execution complete",
        metadata: logs.join("; ") || "Code executed successfully",
        isFinal: false,
      };
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : String(error);
      log.error(`Sandbox error: ${msg}`);
      return {
        output: `Error: ${msg}`,
        metadata: `Execution error: ${msg}`,
        isFinal: false,
      };
    }
  }

  /** Reset sub_RLM counter (for display purposes) */
  resetCounter(): void {
    this.subRLMCounter = 0;
  }

  /** No-op for API compatibility — vm doesn't need cleanup */
  async stop(): Promise<void> {}
}
