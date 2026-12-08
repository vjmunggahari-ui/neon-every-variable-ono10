const fs = require("fs");
const path = require("path");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry =
  "I renamed every variable to data2 because it cut onboarding to one sentence: everything is data2, and no new hire has ever asked a follow-up question.";

fs.mkdirSync(outDir, { recursive: true });
// No trailing newline: entry.txt is exactly the one line, nothing else.
// Explicit 0644 mode so the gate's file-mode check holds under any umask
// (writeFileSync's mode is masked by umask, so chmod after the write).
const entryPath = path.join(outDir, "entry.txt");
fs.writeFileSync(entryPath, entry, { encoding: "utf8", mode: 0o644 });
fs.chmodSync(entryPath, 0o644);
