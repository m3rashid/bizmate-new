import { describe, it, expect } from "vitest";

import { cn } from "@/lib/utils";

describe("Utility Functions", () => {
  describe("cn function", () => {
    it("merges class names correctly", () => {
      expect(cn("px-2 py-1", "text-red-500")).toBe("px-2 py-1 text-red-500");
    });

    it("handles conditional classes", () => {
      const isVisible = true;
      const isHidden = false;

      expect(cn("base-class", isVisible && "conditional-class")).toBe("base-class conditional-class");
      expect(cn("base-class", isHidden && "conditional-class")).toBe("base-class");
    });

    it("handles object syntax", () => {
      expect(
        cn("base", {
          active: true,
          disabled: false,
        }),
      ).toBe("base active");
    });

    it("handles arrays", () => {
      expect(cn(["class1", "class2"], "class3")).toBe("class1 class2 class3");
    });

    it("deduplicates classes", () => {
      expect(cn("px-2", "px-4")).toBe("px-4");
      expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
    });

    it("handles empty inputs", () => {
      expect(cn()).toBe("");
      expect(cn("", undefined, null)).toBe("");
    });

    it("handles complex scenarios", () => {
      const isActive = true;
      const isDisabled = false;
      const variant = "primary";

      expect(
        cn(
          "btn",
          {
            "btn-active": isActive,
            "btn-disabled": isDisabled,
          },
          variant === "primary" && "btn-primary",
          "hover:opacity-90",
        ),
      ).toBe("btn btn-active btn-primary hover:opacity-90");
    });
  });
});
