import { describe, it, expect } from "vitest";

import { generateUniqueSlug, parseUniqueSlug, uniqueIdPrefixes, type UniqueIdPrefix } from "@/lib/ids";

describe("ID Functions", () => {
  describe("generateUniqueSlug", () => {
    it("generates slug with correct prefix for user type", () => {
      const slug = generateUniqueSlug("user", 123);
      expect(slug).toMatch(/^u-[a-zA-Z0-9]{8,}$/);
      expect(slug.startsWith("u-")).toBe(true);
    });

    it("generates slug with correct prefix for workspace type", () => {
      const slug = generateUniqueSlug("workspace", 456);
      expect(slug).toMatch(/^ws-[a-zA-Z0-9]{8,}$/);
      expect(slug.startsWith("ws-")).toBe(true);
    });

    it("generates slug with correct prefix for role type", () => {
      const slug = generateUniqueSlug("role", 789);
      expect(slug).toMatch(/^r-[a-zA-Z0-9]{8,}$/);
      expect(slug.startsWith("r-")).toBe(true);
    });

    it("generates different slugs for different IDs of the same type", () => {
      const slug1 = generateUniqueSlug("user", 1);
      const slug2 = generateUniqueSlug("user", 2);
      expect(slug1).not.toBe(slug2);
    });

    it("generates different slugs for same ID but different types", () => {
      const userSlug = generateUniqueSlug("user", 123);
      const workspaceSlug = generateUniqueSlug("workspace", 123);
      const roleSlug = generateUniqueSlug("role", 123);

      expect(userSlug).not.toBe(workspaceSlug);
      expect(userSlug).not.toBe(roleSlug);
      expect(workspaceSlug).not.toBe(roleSlug);
    });

    it("generates consistent slugs for the same type and ID", () => {
      const slug1 = generateUniqueSlug("user", 123);
      const slug2 = generateUniqueSlug("user", 123);
      expect(slug1).toBe(slug2);
    });

    it("handles large ID numbers", () => {
      const largeId = 999999999;
      const slug = generateUniqueSlug("user", largeId);
      expect(slug).toMatch(/^u-[a-zA-Z0-9]{8,}$/);
    });

    it("handles ID of 0", () => {
      const slug = generateUniqueSlug("user", 0);
      expect(slug).toMatch(/^u-[a-zA-Z0-9]{8,}$/);
    });

    it("generates slug with minimum length of 8 characters after prefix", () => {
      const slug = generateUniqueSlug("user", 1);
      const slugPart = slug.split("-")[1];
      expect(slugPart.length).toBeGreaterThanOrEqual(8);
    });
  });

  describe("parseUniqueSlug", () => {
    it("correctly parses a valid user slug", () => {
      const originalId = 123;
      const slug = generateUniqueSlug("user", originalId);
      const result = parseUniqueSlug(slug);

      expect(result).not.toBeNull();
      expect(result?.type).toBe(uniqueIdPrefixes.user[1]); // Should be 1
      expect(result?.id).toBe(originalId);
    });

    it("correctly parses a valid workspace slug", () => {
      const originalId = 456;
      const slug = generateUniqueSlug("workspace", originalId);
      const result = parseUniqueSlug(slug);

      expect(result).not.toBeNull();
      expect(result?.type).toBe(uniqueIdPrefixes.workspace[1]); // Should be 2
      expect(result?.id).toBe(originalId);
    });

    it("correctly parses a valid role slug", () => {
      const originalId = 789;
      const slug = generateUniqueSlug("role", originalId);
      const result = parseUniqueSlug(slug);

      expect(result).not.toBeNull();
      expect(result?.type).toBe(uniqueIdPrefixes.role[1]); // Should be 3
      expect(result?.id).toBe(originalId);
    });

    it("returns null for invalid slug format", () => {
      const invalidSlugs = [
        "invalid-slug",
        "u-invalid",
        "ws-",
        "r-123invalid",
        "unknown-validslug",
        "",
        "no-dash",
        "too-many-dashes-here",
        "u-",
      ];

      invalidSlugs.forEach((slug) => {
        const result = parseUniqueSlug(slug);
        expect(result).toBeNull();
      });
    });

    it("returns null for unknown prefix", () => {
      const result = parseUniqueSlug("unknown-abcdefgh");
      expect(result).toBeNull();
    });

    it("returns null for empty string", () => {
      const result = parseUniqueSlug("");
      expect(result).toBeNull();
    });

    it("returns null for slug without dash", () => {
      const result = parseUniqueSlug("uabcdefgh");
      expect(result).toBeNull();
    });

    it("returns null for malformed sqids", () => {
      const result = parseUniqueSlug("u-invalidbase64!");
      expect(result).toBeNull();
    });

    it("handles edge case with ID 0", () => {
      const originalId = 0;
      const slug = generateUniqueSlug("user", originalId);
      const result = parseUniqueSlug(slug);

      expect(result).not.toBeNull();
      expect(result?.id).toBe(originalId);
    });

    it("handles large ID numbers", () => {
      const originalId = 999999999;
      const slug = generateUniqueSlug("workspace", originalId);
      const result = parseUniqueSlug(slug);

      expect(result).not.toBeNull();
      expect(result?.id).toBe(originalId);
    });
  });

  describe("Round-trip functionality", () => {
    const testCases: Array<{ type: UniqueIdPrefix; id: number }> = [
      { type: "user", id: 1 },
      { type: "user", id: 123 },
      { type: "user", id: 999999 },
      { type: "workspace", id: 1 },
      { type: "workspace", id: 456 },
      { type: "workspace", id: 888888 },
      { type: "role", id: 1 },
      { type: "role", id: 789 },
      { type: "role", id: 777777 },
      { type: "user", id: 0 },
      { type: "workspace", id: 0 },
      { type: "role", id: 0 },
    ];

    testCases.forEach(({ type, id }) => {
      it(`round-trip works for ${type} with ID ${id}`, () => {
        const slug = generateUniqueSlug(type, id);
        const parsed = parseUniqueSlug(slug);

        expect(parsed).not.toBeNull();
        expect(parsed?.type).toBe(uniqueIdPrefixes[type][1]);
        expect(parsed?.id).toBe(id);
      });
    });
  });

  describe("uniqueIdPrefixes constant", () => {
    it("has correct structure", () => {
      expect(uniqueIdPrefixes.user).toEqual(["u", 1]);
      expect(uniqueIdPrefixes.workspace).toEqual(["ws", 2]);
      expect(uniqueIdPrefixes.role).toEqual(["r", 3]);
    });

    it("has unique prefixes", () => {
      const prefixes = [uniqueIdPrefixes.user[0], uniqueIdPrefixes.workspace[0], uniqueIdPrefixes.role[0]];

      const uniquePrefixes = new Set(prefixes);
      expect(uniquePrefixes.size).toBe(prefixes.length);
    });

    it("has unique type IDs", () => {
      const typeIds = [uniqueIdPrefixes.user[1], uniqueIdPrefixes.workspace[1], uniqueIdPrefixes.role[1]];

      const uniqueTypeIds = new Set(typeIds);
      expect(uniqueTypeIds.size).toBe(typeIds.length);
    });
  });

  describe("Performance and consistency", () => {
    it("generates consistent results across multiple calls", () => {
      const type: UniqueIdPrefix = "user";
      const id = 12345;

      const slugs = Array.from({ length: 10 }, () => generateUniqueSlug(type, id));
      const firstSlug = slugs[0];

      slugs.forEach((slug) => {
        expect(slug).toBe(firstSlug);
      });
    });

    it("can handle rapid generation of different slugs", () => {
      const slugs = Array.from({ length: 100 }, (_, i) => generateUniqueSlug("user", i));

      // All slugs should be unique
      const uniqueSlugs = new Set(slugs);
      expect(uniqueSlugs.size).toBe(slugs.length);

      // All slugs should be parseable
      slugs.forEach((slug, index) => {
        const parsed = parseUniqueSlug(slug);
        expect(parsed).not.toBeNull();
        expect(parsed?.id).toBe(index);
      });
    });
  });
});
