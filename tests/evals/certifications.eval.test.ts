import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { certificationsData } from "../../src/libs/data";

describe("Periodic Eval Suite: Certifications Asset & Coverage Quality", () => {
  const publicDir = path.resolve(process.cwd(), "public");

  it("evaluates that 100% of referenced PDF files are valid non-empty PDFs", () => {
    for (const cert of certificationsData) {
      if (cert.pdfUrl) {
        const fullPdfPath = path.join(publicDir, cert.pdfUrl);
        const stats = fs.statSync(fullPdfPath);
        expect(stats.size).toBeGreaterThan(1000);

        const buffer = Buffer.alloc(5);
        const fd = fs.openSync(fullPdfPath, "r");
        fs.readSync(fd, buffer, 0, 5, 0);
        fs.closeSync(fd);
        expect(buffer.toString("utf8").startsWith("%PDF")).toBe(true);
      }
    }
  });

  it("evaluates that preview PNG images exist and are non-empty", () => {
    for (const cert of certificationsData) {
      if (cert.previewImgUrl) {
        const fullImgPath = path.join(publicDir, cert.previewImgUrl);
        const stats = fs.statSync(fullImgPath);
        expect(stats.size).toBeGreaterThan(1000);
      }
    }
  });

  it("evaluates that at least 3 verified credentials with external URLs exist", () => {
    const verifiedCount = certificationsData.filter((c) => c.credentialUrl).length;
    expect(verifiedCount).toBeGreaterThanOrEqual(3);
  });
});
