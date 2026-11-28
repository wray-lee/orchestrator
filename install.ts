#!/usr/bin/env node

import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

type Variant = 'all' | 'main' | 'lite' | 'v2' | 'v2-lite';

const args: string[] = process.argv.slice(2);

let customPath: string | null = null;
let variant: Variant = 'all';

const VALID_VARIANTS = new Set<string>(['all', 'main', 'lite', 'v2', 'v2-lite']);

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--path' || arg === '-p') {
    customPath = args[++i] ?? null;
  } else if (VALID_VARIANTS.has(arg.toLowerCase())) {
    variant = arg.toLowerCase() as Variant;
  }
}

const skillsBaseDir: string = customPath
  ? path.resolve(customPath)
  : path.join(os.homedir(), '.claude', 'skills');

const srcDir: string = __dirname;

console.log(`\x1b[36m📦 Installing Orchestrator (${variant}) for Claude Code...\x1b[0m`);
console.log(`\x1b[90mTarget skills directory: ${skillsBaseDir}\x1b[0m\n`);

function installSkill(skillFolderName: string, label: string): boolean {
  const targetDir = path.join(skillsBaseDir, skillFolderName);
  fs.mkdirSync(targetDir, { recursive: true });
  const srcFile = path.join(srcDir, skillFolderName, 'SKILL.md');
  const destFile = path.join(targetDir, 'SKILL.md');

  if (!fs.existsSync(srcFile)) {
    console.error(`\x1b[31m✖ Error: source file not found at ${srcFile}\x1b[0m`);
    return false;
  }

  fs.copyFileSync(srcFile, destFile);
  console.log(`\x1b[32m✔ Installed ${label}\x1b[0m -> ${destFile}`);
  return true;
}

if (variant === 'all' || variant === 'main') {
  installSkill('orchestrator', '/orchestrator (Standard)');
}

if (variant === 'all' || variant === 'lite' || variant === 'v2') {
  installSkill('orchestrator-v2', '/orchestrator-lite (v2 Token-Optimized)');
}

if (variant === 'all' || variant === 'v2-lite') {
  installSkill('orchestrator-v2-lite', '/orchestrator-v2-lite (Main-Adjudicated)');
}

console.log(`\n\x1b[32m✨ Clean installation complete! (Zero bloat, no .git or doc clutter)\x1b[0m`);
console.log(`\x1b[33m👉 Ensure mattpocock-skills is installed:\x1b[0m claude plugin install mattpocock-skills`);
console.log(`\x1b[36m👉 Run '/reload-plugins' in Claude Code to start using.\x1b[0m\n`);
