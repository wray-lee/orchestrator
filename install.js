#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const args = process.argv.slice(2);

// Options parsing
let customPath = null;
let variant = 'all';

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--path' || arg === '-p') {
    customPath = args[++i];
  } else if (['all', 'main', 'lite'].includes(arg.toLowerCase())) {
    variant = arg.toLowerCase();
  }
}

const skillsBaseDir = customPath
  ? path.resolve(customPath)
  : path.join(os.homedir(), '.claude', 'skills');

const srcDir = __dirname;

console.log(`\x1b[36m📦 Installing Orchestrator (${variant}) for Claude Code...\x1b[0m`);
console.log(`\x1b[90mTarget skills directory: ${skillsBaseDir}\x1b[0m\n`);

function installSkill(subDir, srcFileName, label) {
  const targetDir = path.join(skillsBaseDir, subDir);
  fs.mkdirSync(targetDir, { recursive: true });
  const srcFile = path.join(srcDir, srcFileName);
  const destFile = path.join(targetDir, 'SKILL.md');

  if (!fs.existsSync(srcFile)) {
    console.error(`\x1b[31m✖ Error: source file ${srcFileName} not found in ${srcDir}\x1b[0m`);
    return false;
  }

  fs.copyFileSync(srcFile, destFile);
  console.log(`\x1b[32m✔ Installed ${label}\x1b[0m -> ${destFile}`);
  return true;
}

if (variant === 'all' || variant === 'main') {
  installSkill('orchestrator', 'SKILL.md', '/orchestrator (Standard)');
}

if (variant === 'all' || variant === 'lite') {
  installSkill('orchestrator-lite', 'SKILL.lite.md', '/orchestrator-lite (Token-Optimized)');
}

console.log(`\n\x1b[32m✨ Clean installation complete! (Zero bloat, no .git or doc clutter)\x1b[0m`);
console.log(`\x1b[33m👉 Ensure mattpocock-skills is installed:\x1b[0m claude plugin install mattpocock-skills`);
console.log(`\x1b[36m👉 Run '/reload-plugins' in Claude Code to start using.\x1b[0m\n`);
