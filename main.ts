import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const label =
  "WARNING: Contents will say a heartfelt goodbye, walk the same way for three blocks, then perform a second, smaller goodbye.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
