/** Command-line tool to generate Markov text. */

const fs = require("fs");
const axios = require("axios");
const MarkovMachine = require("./markov");

function generateText(text) {
  const machine = new MarkovMachine(text);
  console.log(machine.makeText());
}

function readFile(path) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading file ${path}:`);
      console.error(`  ${err}`);
      process.exit(1);
    }

    generateText(data);
  });
}

async function readUrl(url) {
  try {
    const response = await axios.get(url);
    generateText(response.data);
  } catch (err) {
    console.error(`Error fetching URL ${url}:`);
    console.error(`  ${err}`);
    process.exit(1);
  }
}

const sourceType = process.argv[2];
const source = process.argv[3];

if (!sourceType || !source) {
  console.error("Usage:");
  console.error("  node makeText.js file <path>");
  console.error("  node makeText.js url <url>");
  process.exit(1);
}

if (sourceType === "file") {
  readFile(source);
} else if (sourceType === "url") {
  readUrl(source);
} else {
  console.error(`Unknown source type: ${sourceType}`);
  console.error("Use 'file' or 'url'.");
  process.exit(1);
}