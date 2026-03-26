# Breaking the Context Ceiling

**Implementing Recursive Language Models with LangGraph and TypeScript**

Materials from my [Node Congress 2026](https://gitnation.com/contents/breaking-the-context-ceiling-implementing-recursive-language-models-with-langgraph-and-typescript) talk.

## Resources

- [Watch the talk](https://gitnation.com/contents/breaking-the-context-ceiling-implementing-recursive-language-models-with-langgraph-and-typescript)
- [Read the blog post](https://jsogarro.com/blog/breaking-the-context-ceiling/)
- [Slides PDF](./slides/slides.pdf)

## What's Included

| Directory | Contents |
|-----------|----------|
| `example/` | Working TypeScript + LangGraph RLM implementation |
| `slides/` | Presentation slides (PDF) |

## Quick Start

```bash
cd example/
npm install
cp .env.example .env
# Add your Anthropic API key to .env

npm run dev -- ./data/sample.txt "What were the key architectural decisions in Node.js?"
```

See [`example/README.md`](./example/README.md) for full setup instructions and architecture details.

## Talk Abstract

Modern LLMs advertise massive context windows — 200K tokens, even 1M. But anyone who's tried to analyze a 100-page document knows the dirty secret: performance degrades well before you hit the limit.

Recursive Language Models offer a different approach. Instead of fighting context limits, they work *within* them. The LLM never sees the full document — it writes code to explore a symbolic handle, making recursive sub-calls to analyze what it finds. The document stays in a sandboxed runtime; only metadata flows back to the LLM.

In this talk, we implement a working RLM from scratch using LangGraph and TypeScript.

## Architecture

```
User Query + Document
        │
        ▼
   ┌──────────────┐
   │  Orchestrator │──── LLM generates code
   │               │──── Sees only metadata, never the document
   └──────┬───────┘
          │
          ▼
   ┌──────────────┐
   │ Code Executor │──── Runs code in Node.js VM sandbox
   │               │──── Document available as variable P
   │               │──── analyze() / analyzeMultiple() for sub-LLM calls
   └──────┬───────┘
          │
     ┌────┴────┐
     │ Loop?   │──── More turns needed → back to Orchestrator
     └────┬────┘
          │
          ▼
   ┌──────────────┐
   │  Synthesizer  │──── Merges findings into final answer
   └──────────────┘
          │
          ▼
     Final Answer
```

## License

MIT
