#!/usr/bin/env node
const fs = require("node:fs");
const path = require("node:path");
const command = process.argv[2] || "help";
const root = path.resolve(__dirname, "..");
const source = path.join(root, "packages", "ui");
const destination = path.resolve(process.cwd(), "uifetti");
if (command === "init") {
  if (fs.existsSync(destination)) {
    console.error("A ./uifetti directory already exists. Move it or choose another location.");
    process.exitCode = 1;
  } else {
    fs.cpSync(source, destination, { recursive: true, errorOnExist: true });
    console.log("Uifetti starter copied to ./uifetti");
    console.log("Import ./uifetti/uifetti.css and review README.md.");
  }
} else {
  console.log("Uifetti CLI\n\n  npx github:sxr1hxk/uifetti init\n\nCopies the framework-light CSS starter into ./uifetti.");
}