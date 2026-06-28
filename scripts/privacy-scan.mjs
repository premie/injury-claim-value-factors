#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const deny = [/sk-[A-Za-z0-9_-]{20,}/,/gho_[A-Za-z0-9_]{20,}/,/xox[baprs]-[A-Za-z0-9-]{10,}/,/Bearer\s+[A-Za-z0-9._-]{20,}/i,/client[_ -]?secret/i,/refresh[_ -]?token/i,/social security|ssn/i,/date of birth|dob/i,/clio\.com\/app/i,/dropbox\.com\/scl/i,/telegram/i,/matter[_ -]?id/i,/claim number/i,/settlement amount/i];
const skip = new Set([".git", "node_modules"]);
const self = path.resolve(process.argv[1]);
const failures = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else {
      if (path.resolve(full) === self) continue;
      const text = fs.readFileSync(full, "utf8");
      for (const pattern of deny) if (pattern.test(text)) failures.push(`${path.relative(root, full)} matched ${pattern}`);
    }
  }
}
walk(root);
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("privacy scan passed");
