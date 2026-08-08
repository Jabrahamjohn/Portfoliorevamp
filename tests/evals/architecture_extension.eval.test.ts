import { describe, it, expect } from "vitest";
import { caseStudiesData, writeupData } from "../../src/libs/data";

describe("Periodic Eval Suite: Architecture Extension Narrative & Evidence Quality", () => {
  it("evaluates SGSS Medical Fund case study status and security narrative", () => {
    const sgss = caseStudiesData.find((c) => c.id === "sgss-portal");
    expect(sgss).toBeDefined();
    expect(sgss?.statusLabel).toBe("Delivered");
    expect(sgss?.security).toContain("GovernanceAuditLog");
    expect(sgss?.security).toContain("self-approval");
  });

  it("evaluates that technical writeup matches SGSS Medical Fund Portal", () => {
    expect(writeupData).toBeDefined();
    expect(writeupData.relatedProject).toBe("SGSS Medical Fund Portal");
    expect(writeupData.sections.length).toBeGreaterThan(5);
  });

  it("evaluates that all case studies contain evidence reference text", () => {
    for (const cs of caseStudiesData) {
      expect(cs.evidenceText).toBeTruthy();
      expect(cs.evidenceText.length).toBeGreaterThan(10);
    }
  });
});
