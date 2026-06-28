import assert from "node:assert/strict";
import fs from "node:fs";
import { scorePacket, formatScore } from "../score.mjs";

const packet = JSON.parse(fs.readFileSync(new URL("../examples/sample-injury-claim-packet.json", import.meta.url), "utf8"));
const result = scorePacket(packet);

assert.equal(result.title, "Sample Injury Claim Evidence Packet");
assert.equal(result.total, 15);
assert.equal(result.complete, 7);
assert.equal(result.totalPoints, 62);
assert.equal(result.completedPoints, 35);
assert.equal(result.score, 56);
assert(result.missingHighPriority.some((item) => item.id === "medical-bills") === false);
assert(result.missingHighPriority.some((item) => item.id === "initial-treatment") === false);
assert(result.missingHighPriority.some((item) => item.id === "carrier-correspondence") === false);

const output = formatScore(result);
assert(output.includes("Injury Claim Value Factors Summary"));
assert(output.includes("7/15 evidence items complete"));
assert(output.includes("35/62 factor points (56%)"));
console.log("score.test.mjs passed");
