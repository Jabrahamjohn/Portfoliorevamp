import { describe, it, expect } from "vitest";
import {
  methodologyData,
  caseStudiesData,
  securityPracticeData,
  labJournalData,
  founderTimelineData,
  ajnetworksData,
} from "../../src/libs/data";

describe("Gate Tests: Founder Identity + Security Analyst Architecture Extension", () => {
  it("should contain 6 signature methodology stages (Discover to Support)", () => {
    expect(methodologyData).toBeDefined();
    expect(methodologyData.length).toBe(6);
    const names = methodologyData.map((m) => m.name);
    expect(names).toEqual(["Discover", "Architect", "Build", "Secure", "Deploy", "Support"]);
  });

  it("should contain evidence-driven case studies with valid status labels", () => {
    expect(caseStudiesData).toBeDefined();
    expect(caseStudiesData.length).toBeGreaterThanOrEqual(4);
    for (const cs of caseStudiesData) {
      expect(cs.id).toBeTruthy();
      expect(cs.title).toBeTruthy();
      expect(cs.problem).toBeTruthy();
      expect(cs.role).toBeTruthy();
      expect(cs.stackUsed.length).toBeGreaterThan(0);
      expect(["Delivered", "Rebuild / In Progress"]).toContain(cs.statusLabel);
    }
  });

  it("should contain Security Practice groups for Analysis and Engineering", () => {
    expect(securityPracticeData).toBeDefined();
    expect(securityPracticeData.length).toBe(2);
    expect(securityPracticeData[0].items.length).toBeGreaterThan(0);
    expect(securityPracticeData[1].items.length).toBeGreaterThan(0);
  });

  it("should contain structured Security Lab Journal entries", () => {
    expect(labJournalData).toBeDefined();
    expect(labJournalData.length).toBeGreaterThan(0);
    for (const entry of labJournalData) {
      expect(entry.title).toBeTruthy();
      expect(entry.objective).toBeTruthy();
      expect(entry.findings).toBeTruthy();
    }
  });

  it("should contain verified Founder Timeline items from 2021 to 2026", () => {
    expect(founderTimelineData).toBeDefined();
    expect(founderTimelineData.length).toBeGreaterThanOrEqual(5);
    expect(founderTimelineData[0].year).toBe("2021");
    expect(founderTimelineData[founderTimelineData.length - 1].year).toBe("2026");
  });

  it("should contain complete AJNETWORKS bridge metadata", () => {
    expect(ajnetworksData.companyName).toBe("AJNETWORKS");
    expect(ajnetworksData.url.startsWith("http")).toBe(true);
    expect(ajnetworksData.methodology.length).toBe(6);
  });
});
