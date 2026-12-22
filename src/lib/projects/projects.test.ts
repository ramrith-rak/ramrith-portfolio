import { describe, it, expect } from "vitest";
import { PROJECTS } from "./index";
import { asset, basePath } from "../utils";

describe("Projects Registry", () => {
  it("should contain exactly 4 projects", () => {
    expect(PROJECTS).toHaveLength(4);
  });

  it("should order projects by hiring impact (Nuamo, HRM, Thailand Post, Petopia)", () => {
    expect(PROJECTS.map((p) => p.id)).toEqual(["04", "02", "01", "03"]);
  });

  it("should use the UX/UI and AI-assisted development positioning for project 02", () => {
    const project2 = PROJECTS.find((p) => p.id === "02");
    expect(project2).toBeDefined();
    expect(project2?.tag).toBe("UX/UI DESIGN");
    expect(project2?.title).toBe("HRM — From Paper to Prototype");
    expect(project2?.description).toContain("AI assistance");
    expect(project2?.description).toContain("four coworkers");
    expect(project2?.description.toLowerCase()).not.toContain(["vibe", "coding"].join(" "));
  });

  it("should define a distinct thumbnail for project 01", () => {
    const project1 = PROJECTS.find((p) => p.id === "01");
    expect(project1).toBeDefined();
    expect(project1?.thumbnail).toBe("/projects/01/979shots_so.png");
    expect(project1?.image).toBe("/projects/01/hero.png");
    expect(project1?.description).toContain("Not an official rollout");
  });
});

describe("Asset & Base Path Utility", () => {
  it("should correctly join the base path and target asset path", () => {
    expect(asset("/Ramrith_Rakpoun_UXUI_Designer_Resume.pdf")).toBe(basePath + "/Ramrith_Rakpoun_UXUI_Designer_Resume.pdf");
    expect(asset("/projects/01/hero.png")).toBe(basePath + "/projects/01/hero.png");
  });
});
