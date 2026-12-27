import { describe, expect, it } from "vitest";
import { FALLBACK_EXCURSIONS, resolveExcursions } from "@/lib/excursions";

describe("excursions fallback", () => {
  it("holds the 14 original entries: 4 scheduled, 10 on request", () => {
    expect(FALLBACK_EXCURSIONS).toHaveLength(14);
    expect(FALLBACK_EXCURSIONS.filter((e) => e.kind === "ready")).toHaveLength(4);
    expect(FALLBACK_EXCURSIONS.filter((e) => e.kind === "custom")).toHaveLength(10);
  });

  it("marks old dates as the previous programme and keeps the date", () => {
    const trikeri = FALLBACK_EXCURSIONS.find((e) => e.name === "Τρίκερι");
    expect(trikeri?.date_label).toBe("Προηγ. πρόγραμμα · 23 Μαΐου");
  });

  it("is shown publicly when the database is unavailable", () => {
    expect(resolveExcursions({ data: null, failed: true, status: 503 }, false)).toBe(FALLBACK_EXCURSIONS);
    expect(resolveExcursions({ data: null, failed: true, status: 0 }, false)).toBe(FALLBACK_EXCURSIONS);
  });

  it("is not shown for a successful empty result", () => {
    expect(resolveExcursions({ data: [], failed: false, status: 200 }, false)).toEqual([]);
  });

  it("is never shown in the admin list", () => {
    expect(resolveExcursions({ data: null, failed: true, status: 503 }, true)).toEqual([]);
  });

  it("is not shown for errors other than unavailability", () => {
    expect(resolveExcursions({ data: null, failed: true, status: 401 }, false)).toEqual([]);
  });
});
