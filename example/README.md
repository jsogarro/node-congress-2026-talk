# Recursive Language Models with LangGraph.js

A working implementation of the **True RLM** pattern from the Node Congress 2026 talk "Breaking the Context Ceiling." The LLM never sees the full document — it writes code to explore a symbolic handle, making recursive sub-calls to analyze what it finds.

## What This Demonstrates

This project implements the core idea from [Zhang, Kraska & Khattab's RLM paper](https://arxiv.org/abs/2409.19951) using LangGraph.js and TypeScript:

1. **Symbolic handle** — the document lives in a Node.js VM sandbox as variable `P`, not in the LLM's context window
2. **Symbolic programming** — the LLM generates JavaScript code to search, slice, and analyze the document
3. **Symbolic recursion** — the generated code can call `analyze()` / `analyzeMultiple()` to launch parallel sub-LLM calls on focused sections
4. **Iterative turns** — the orchestrator reviews metadata from previous turns and generates new code to dig deeper

## Prerequisites

- **Node.js 20+**
- **Anthropic API key** (for Claude Sonnet 4)

## Installation

```bash
npm install
```

Configure your API key:

```bash
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
```

## Usage

Run with the included sample document:

```bash
npm run dev
```

Or specify a custom document and query:

```bash
npm run dev -- ./path/to/document.txt "Your question here"
```

### Naive Single-Pass Comparison

The `naive.ts` script sends the entire document to Claude in a single API call, demonstrating why context limits are a problem:

```bash
npm run naive
```

### Example Queries

```bash
npm run dev -- ./data/sample.txt "What were the key architectural decisions in Node.js?"
npm run dev -- ./data/sample.txt "How has the Node.js module system evolved?"
npm run dev -- ./data/sample.txt "What led to the io.js fork and how was it resolved?"
```

## Architecture

The system uses three LangGraph nodes connected with conditional edges:

```
START
  ↓
Orchestrator (LLM generates code)
  ↓
  ├─ turn < maxTurns? → Code Executor (runs code in VM sandbox)
  │                        ↓
  │                        ├─ results ready? → Synthesizer
  │                        └─ needs more? → Orchestrator (loop)
  │
  └─ maxTurns reached → Synthesizer (final answer)
                           ↓
                         END
```

### 1. Orchestrator (`src/nodes/orchestrator.ts`)

Generates JavaScript code to explore the document. The LLM sees only document metadata (length, previous turn results) — never the document itself. On each turn it can refine its approach based on what previous code executions discovered.

### 2. Code Executor (`src/nodes/code-executor.ts`)

Runs LLM-generated code in a sandboxed `vm.Context` where the document is available as `P`. The sandbox provides utility functions:

- `search(pattern)` / `searchRegex(pattern, flags)` — find occurrences with surrounding context
- `slice(start, end)` — extract document sections by index
- `extractSection(startMarker, endMarker)` — extract text between markers
- `analyze(query, text)` — recursive sub-LLM call on a focused section
- `analyzeMultiple(query, texts)` — parallel sub-LLM calls via `Promise.all`
- `setFinal(result)` — signal completion

### 3. Synthesizer (`src/nodes/synthesizer.ts`)

Takes execution results and metadata from all turns and produces a comprehensive final answer.

## State Management

The state (`src/state.ts`) uses LangGraph's `Annotation.Root`:

```typescript
{
  query: string              // User's question
  document: string           // Full source document (passed to sandbox, not LLM)
  generatedCode: string      // LLM-generated code (replaced each turn)
  executionOutput: string    // Sandbox output (replaced each turn)
  executionMetadata: string[] // Accumulated metadata across turns (reducer: append)
  turn: number               // Current turn counter
  maxTurns: number           // Safety limit (default: 5)
  finalAnswer: string        // Synthesized result
}
```

The `executionMetadata` field uses an **append reducer** — each turn's metadata accumulates, giving the orchestrator a growing picture of what's been discovered.

## Project Structure

```
example/
├── src/
│   ├── nodes/
│   │   ├── orchestrator.ts    # LLM generates code to explore document
│   │   ├── code-executor.ts   # Runs generated code in VM sandbox
│   │   └── synthesizer.ts     # Final answer generation
│   ├── utils/
│   │   ├── chunker.ts         # Text chunking utility
│   │   ├── logger.ts          # Colored console output
│   │   └── tracing.ts         # Optional LangSmith tracing
│   ├── sandbox.ts             # Node.js VM sandbox with utility functions
│   ├── state.ts               # State definition with Annotation.Root
│   ├── graph.ts               # Graph assembly and conditional routing
│   ├── index.ts               # CLI entry point
│   └── naive.ts               # Naive single-pass comparison
├── data/
│   └── sample.txt             # Sample document (Node.js history)
├── package.json
├── tsconfig.json
└── .env.example
```

## LangSmith Tracing (Optional)

To enable tracing, add to your `.env`:

```
LANGCHAIN_TRACING_V2=true
LANGCHAIN_API_KEY=your-langsmith-key
LANGCHAIN_PROJECT=rlm-node-congress-2026
```

## License

MIT
