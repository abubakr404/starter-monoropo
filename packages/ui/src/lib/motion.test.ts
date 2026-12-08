import { describe, expect, it } from "vitest";
import { figmaComponentNodes } from "../theme/figma-bridge";
import * as motionApi from "./motion";

describe("Motion surface", () => {
  it("re-exports core Motion for React helpers", () => {
    expect(motionApi.motion).toBeTruthy();
    expect(typeof motionApi.AnimatePresence).toBe("function");
    expect(typeof motionApi.useReducedMotion).toBe("function");
    expect(typeof motionApi.useMotionValue).toBe("function");
  });

  it("registers Motion note figma node", () => {
    expect(figmaComponentNodes.MotionNote).toBe("318:383");
  });
});
