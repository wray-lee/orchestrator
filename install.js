#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const os = __importStar(require("os"));
const args = process.argv.slice(2);
let customPath = null;
let variant = 'all';
const VALID_VARIANTS = new Set(['all', 'main', 'lite', 'v2', 'v2-lite']);
for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--path' || arg === '-p') {
        customPath = args[++i] ?? null;
    }
    else if (VALID_VARIANTS.has(arg.toLowerCase())) {
        variant = arg.toLowerCase();
    }
}
const skillsBaseDir = customPath
    ? path.resolve(customPath)
    : path.join(os.homedir(), '.claude', 'skills');
const srcDir = __dirname;
console.log(`\x1b[36m📦 Installing Orchestrator (${variant}) for Claude Code...\x1b[0m`);
console.log(`\x1b[90mTarget skills directory: ${skillsBaseDir}\x1b[0m\n`);
function installSkill(skillFolderName, label) {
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
