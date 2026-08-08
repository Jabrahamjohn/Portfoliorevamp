import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { certificationsData } from "../../src/libs/data";

describe("Gate Tests: Certifications Data Integrity", () => {
  const publicDir = path.resolve(process.cwd(), "public");
  const allowedCategories = new Set([
    "Cybersecurity & Software",
    "Networking & Systems",
    "Professional & Experience",
    "Academic Qualifications",
  ]);

  it("should contain non-empty certificationsData array", () => {
    expect(certificationsData).toBeDefined();
    expect(certificationsData.length).toBeGreaterThan(0);
  });

  it("should ensure every certification has mandatory fields and valid category", () => {
    for (const cert of certificationsData) {
      expect(cert.id).toBeTruthy();
      expect(cert.title).toBeTruthy();
      expect(cert.issuer).toBeTruthy();
      expect(allowedCategories.has(cert.category)).toBe(true);
    }
  });

  it("should ensure credential URLs are valid HTTP/HTTPS links if provided", () => {
    for (const cert of certificationsData) {
      if (cert.credentialUrl) {
        expect(cert.credentialUrl.startsWith("http")).toBe(true);
      }
    }
  });

  it("should ensure referenced PDF files exist in public directory", () => {
    for (const cert of certificationsData) {
      if (cert.pdfUrl) {
        const fullPdfPath = path.join(publicDir, cert.pdfUrl);
        expect(fs.existsSync(fullPdfPath)).toBe(true);
      }
    }
  });
});
