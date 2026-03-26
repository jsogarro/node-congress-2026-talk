#!/usr/bin/env npx tsx
/**
 * Naive single-pass: sends the entire document to Claude in one API call.
 * Demonstrates the context window limit — expected to fail with a 400 error.
 */
import "dotenv/config";
import { readFileSync } from "fs";

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
if (!ANTHROPIC_API_KEY) {
  console.error("ANTHROPIC_API_KEY not set. Copy .env.example to .env and add your key.");
  process.exit(1);
}

async function main() {
  const filePath = process.argv[2] || "./data/api-v2-migration-guide.md";
  const query = process.argv[3] || "What are all the breaking changes in the v2 API migration?";

  const document = readFileSync(filePath, "utf-8");

  console.log(`\nNaive Single-Pass Demo`);
  console.log(`=`.repeat(50));
  console.log(`Document: ${document.length.toLocaleString()} chars (~${Math.round(document.length / 4).toLocaleString()} tokens)`);
  console.log(`Query: ${query}`);
  console.log(`\nSending entire document to Claude in a single API call...\n`);

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      messages: [
        { role: "user", content: `${query}\n\n${document}` },
      ],
    }),
  });

  const data = (await response.json()) as any;

  if (!response.ok) {
    console.log(`ERROR: ${response.status}`);
    console.log(`Type: ${data.error?.type}`);
    console.log(`Message: ${data.error?.message}`);
  } else {
    console.log("Unexpected success:");
    console.log(data.content?.[0]?.text?.slice(0, 500));
  }
}

main();
