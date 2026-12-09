import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const packageManifest = JSON.parse(
  readFileSync(new URL("../../package.json", import.meta.url), "utf8"),
) as { engines?: { node?: string } };

describe("Node.js runtime requirement", () => {
  it("requires and runs on Node.js 24.x", () => {
    expect(packageManifest.engines?.node).toBe("24.x");
    expect(process.versions.node.split(".")[0]).toBe("24");
  });
});
