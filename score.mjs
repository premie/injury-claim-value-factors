#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const modelPath = new URL("./factors/injury-claim-value-factors.json", import.meta.url);
const model = JSON.parse(fs.readFileSync(modelPath, "utf8"));

function flattenItems(factorModel = model) {
  return factorModel.categories.flatMap((category) =>
    category.items.map((item) => ({ ...item, category: category.label, categoryWeight: category.weight }))
  );
}

export function scorePacket(packet, factorModel = model) {
  const completed = new Set(packet.completedItems || []);
  const items = flattenItems(factorModel);
  const totalPoints = items.reduce((sum, item) => sum + item.points, 0);
  const completedPoints = items.filter((item) => completed.has(item.id)).reduce((sum, item) => sum + item.points, 0);
  const missingHighPriority = items.filter((item) => item.priority === "high" && !completed.has(item.id));
  const score = totalPoints ? Math.round((completedPoints / totalPoints) * 100) : 0;
  return {
    title: packet.title || "Untitled Injury Claim Evidence Packet",
    complete: completed.size,
    total: items.length,
    completedPoints,
    totalPoints,
    score,
    missingHighPriority,
  };
}

export function formatScore(result) {
  const lines = [
    `Injury Claim Value Factors Summary: ${result.title}`,
    `${result.complete}/${result.total} evidence items complete`,
    `${result.completedPoints}/${result.totalPoints} factor points (${result.score}%)`,
    "",
    "High-priority missing items:",
  ];
  if (result.missingHighPriority.length === 0) lines.push("- None");
  else for (const item of result.missingHighPriority) lines.push(`- ${item.label} (${item.category})`);
  return lines.join("\n");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const inputPath = process.argv[2];
  if (!inputPath) {
    console.error("Usage: node score.mjs examples/sample-injury-claim-packet.json");
    process.exit(1);
  }
  const packet = JSON.parse(fs.readFileSync(path.resolve(inputPath), "utf8"));
  console.log(formatScore(scorePacket(packet)));
}
