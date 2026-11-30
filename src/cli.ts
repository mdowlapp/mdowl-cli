#!/usr/bin/env node

const command = process.argv[2];

if (command === "find") {
  console.log("Searching notes...");
  process.exit(0);
}

if (command === undefined || command === "--help" || command === "-h") {
  console.log(`mdowl — markdown notes

Usage:
  mdowl find
`);
  process.exit(0);
}

console.error(`Unknown command: ${command}

Usage:
  mdowl find
`);
process.exit(1);
