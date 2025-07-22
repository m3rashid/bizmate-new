import { describe, it, expect } from "vitest";

import {
  isUuid,
  filterBykeys,
  shuffleArray,
  truncateString,
  toSentenceCase,
  getUserFromJwtToken,
  generateRandomString,
  camelCaseToSentenceCase,
  snakeCaseToSentenceCase,
} from "@/lib/helpers";

describe("Helper Functions", () => {
  describe("generateRandomString", () => {
    it("generates a string of default length 10", () => {
      const result = generateRandomString();
      expect(typeof result).toBe("string");
      expect(result.length).toBe(10);
    });

    it("generates a string of specified length", () => {
      const lengths = [5, 15, 20, 1];
      lengths.forEach((len) => {
        const result = generateRandomString(len);
        expect(result.length).toBe(len);
      });
    });

    it("generates different strings on multiple calls", () => {
      const string1 = generateRandomString();
      const string2 = generateRandomString();
      expect(string1).not.toBe(string2);
    });

    it("handles edge case of length 0", () => {
      const result = generateRandomString(0);
      expect(result.length).toBe(0);
    });
  });

  describe("toSentenceCase", () => {
    it("converts single string to sentence case", () => {
      expect(toSentenceCase("hello")).toBe("Hello");
      expect(toSentenceCase("world")).toBe("World");
      expect(toSentenceCase("")).toBe("");
    });

    it("handles already capitalized strings", () => {
      expect(toSentenceCase("Hello")).toBe("Hello");
      expect(toSentenceCase("WORLD")).toBe("WORLD");
    });

    it("converts array of strings to sentence case joined by space", () => {
      expect(toSentenceCase(["hello", "world"])).toBe("Hello World");
      expect(toSentenceCase(["one", "two", "three"])).toBe("One Two Three");
      expect(toSentenceCase([])).toBe("");
    });

    it("handles mixed case in arrays", () => {
      expect(toSentenceCase(["hello", "WORLD", "test"])).toBe("Hello WORLD Test");
    });
  });

  describe("shuffleArray", () => {
    it("returns array with same elements", () => {
      const original = [1, 2, 3, 4, 5];
      const shuffled = shuffleArray(original);

      expect(shuffled.length).toBe(original.length);
      expect(shuffled.sort()).toEqual(original.sort());
    });

    it("does not modify original array", () => {
      const original = [1, 2, 3, 4, 5];
      const originalCopy = [...original];
      shuffleArray(original);

      expect(original).toEqual(originalCopy);
    });

    it("handles empty array", () => {
      const result = shuffleArray([]);
      expect(result).toEqual([]);
    });

    it("handles single element array", () => {
      const result = shuffleArray([42]);
      expect(result).toEqual([42]);
    });

    it("can produce different orders (statistical test)", () => {
      const original = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      let differentOrderFound = false;

      // Try multiple times to ensure we get a different order
      for (let i = 0; i < 10; i++) {
        const shuffled = shuffleArray(original);
        if (JSON.stringify(shuffled) !== JSON.stringify(original)) {
          differentOrderFound = true;
          break;
        }
      }

      expect(differentOrderFound).toBe(true);
    });
  });

  describe("camelCaseToSentenceCase", () => {
    it("converts camelCase to sentence case", () => {
      expect(camelCaseToSentenceCase("helloWorld")).toBe("Hello World");
      expect(camelCaseToSentenceCase("myVeryLongVariableName")).toBe("My Very Long Variable Name");
      expect(camelCaseToSentenceCase("testCase")).toBe("Test Case");
    });

    it("handles single word", () => {
      expect(camelCaseToSentenceCase("hello")).toBe("Hello");
    });

    it("handles empty string", () => {
      expect(camelCaseToSentenceCase("")).toBe("");
    });

    it("handles string starting with uppercase", () => {
      expect(camelCaseToSentenceCase("HelloWorld")).toBe("Hello World");
    });

    it("handles consecutive uppercase letters", () => {
      expect(camelCaseToSentenceCase("XMLHttpRequest")).toBe("XMLHttpRequest");
    });
  });

  describe("snakeCaseToSentenceCase", () => {
    it("converts snake_case to sentence case", () => {
      expect(snakeCaseToSentenceCase("hello_world")).toBe("Hello World");
      expect(snakeCaseToSentenceCase("my_very_long_variable_name")).toBe("My Very Long Variable Name");
      expect(snakeCaseToSentenceCase("test_case")).toBe("Test Case");
    });

    it("handles single word", () => {
      expect(snakeCaseToSentenceCase("hello")).toBe("Hello");
    });

    it("handles empty string", () => {
      expect(snakeCaseToSentenceCase("")).toBe("");
    });

    it("handles multiple consecutive underscores", () => {
      expect(snakeCaseToSentenceCase("hello__world")).toBe("Hello  World");
    });
  });

  describe("filterBykeys", () => {
    it("filters out specified keys", () => {
      const obj = { a: 1, b: 2, c: 3, d: 4 };
      const result = filterBykeys(obj, ["b", "d"]);
      expect(result).toEqual({ a: 1, c: 3 });
    });

    it("returns original object when no keys to filter", () => {
      const obj = { a: 1, b: 2, c: 3 };
      const result = filterBykeys(obj, []);
      expect(result).toEqual(obj);
    });

    it("returns empty object when all keys are filtered", () => {
      const obj = { a: 1, b: 2 };
      const result = filterBykeys(obj, ["a", "b"]);
      expect(result).toEqual({});
    });

    it("handles non-existent keys", () => {
      const obj = { a: 1, b: 2 };
      const result = filterBykeys(obj, ["c", "d"]);
      expect(result).toEqual(obj);
    });

    it("handles empty object", () => {
      const result = filterBykeys({}, ["a", "b"]);
      expect(result).toEqual({});
    });

    it("preserves object values correctly", () => {
      const obj = {
        name: "John",
        age: 30,
        isActive: true,
        hobbies: ["reading", "gaming"],
        meta: { created: "2023-01-01" },
      };
      const result = filterBykeys(obj, ["age", "meta"]);
      expect(result).toEqual({
        name: "John",
        isActive: true,
        hobbies: ["reading", "gaming"],
      });
    });
  });

  describe("isUuid", () => {
    it("returns true for valid UUIDs", () => {
      const validUuids = [
        "123e4567-e89b-12d3-a456-426614174000",
        "550e8400-e29b-41d4-a716-446655440000",
        "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
        "6ba7b811-9dad-11d1-80b4-00c04fd430c8",
        "00000000-0000-0000-0000-000000000000",
        "FFFFFFFF-FFFF-FFFF-FFFF-FFFFFFFFFFFF",
      ];

      validUuids.forEach((uuid) => {
        expect(isUuid(uuid)).toBe(true);
      });
    });

    it("returns false for invalid UUIDs", () => {
      const invalidUuids = [
        "123e4567-e89b-12d3-a456-42661417400", // too short
        "123e4567-e89b-12d3-a456-4266141740000", // too long
        "123e4567-e89b-12d3-a456-42661417400g", // invalid character
        "123e4567e89b12d3a456426614174000", // no hyphens
        "123e4567-e89b-12d3-a456", // incomplete
        "", // empty string
        "not-a-uuid-at-all",
        "123e4567-e89b-12d3-a456-426614174000-extra",
      ];

      invalidUuids.forEach((uuid) => {
        expect(isUuid(uuid)).toBe(false);
      });
    });
  });

  describe("getUserFromJwtToken", () => {
    // Helper function to create a JWT token
    const createJwtToken = (payload: any) => {
      const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
      const payloadStr = btoa(JSON.stringify(payload));
      const signature = "mock-signature";
      return `${header}.${payloadStr}.${signature}`;
    };

    it("returns user data for valid token", () => {
      const futureTime = Math.floor(Date.now() / 1000) + 3600; // 1 hour from now
      const mockUser = {
        id: 1,
        email: "test@example.com",
        name: "Test User",
        exp: futureTime,
        iat: Math.floor(Date.now() / 1000),
      };

      const token = createJwtToken(mockUser);
      const result = getUserFromJwtToken(token);

      expect(result).toEqual(mockUser);
    });

    it("returns null for expired token", () => {
      const pastTime = Math.floor(Date.now() / 1000) - 3600; // 1 hour ago
      const mockUser = {
        id: 1,
        email: "test@example.com",
        name: "Test User",
        exp: pastTime,
        iat: Math.floor(Date.now() / 1000) - 7200,
      };

      const token = createJwtToken(mockUser);
      const result = getUserFromJwtToken(token);

      expect(result).toBeNull();
    });

    it("returns null for null token", () => {
      const result = getUserFromJwtToken(null);
      expect(result).toBeNull();
    });

    it("returns null for invalid token format", () => {
      const invalidTokens = [
        "invalid.token",
        "invalid",
        "",
        "too.many.parts.here.invalid",
        "header.invalid-base64.signature",
      ];

      invalidTokens.forEach((token) => {
        const result = getUserFromJwtToken(token);
        expect(result).toBeNull();
      });
    });

    it("returns null for token with invalid user data", () => {
      const invalidUsers = [
        { email: "invalid-email", name: "Test" }, // missing id, exp, iat
        { id: "not-a-number", email: "test@example.com", name: "Test" }, // invalid id type
        { id: 1, email: "invalid-email", name: "Test", exp: Date.now(), iat: Date.now() }, // invalid email
        { id: 1, email: "test@example.com", name: "", exp: Date.now(), iat: Date.now() }, // empty name
      ];

      invalidUsers.forEach((user) => {
        const token = createJwtToken(user);
        const result = getUserFromJwtToken(token);
        expect(result).toBeNull();
      });
    });

    it("returns null for malformed JSON in token", () => {
      const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
      const invalidPayload = btoa("invalid-json{");
      const signature = "mock-signature";
      const token = `${header}.${invalidPayload}.${signature}`;

      const result = getUserFromJwtToken(token);
      expect(result).toBeNull();
    });
  });

  describe("truncateString", () => {
    it("truncates string longer than maxLength", () => {
      expect(truncateString("Hello World", 5)).toBe("Hello...");
      expect(truncateString("This is a very long string", 10)).toBe("This is a ...");
    });

    it("returns original string if shorter than or equal to maxLength", () => {
      expect(truncateString("Hello", 10)).toBe("Hello");
      expect(truncateString("Hello World", 11)).toBe("Hello World");
      expect(truncateString("Test", 4)).toBe("Test");
    });

    it("handles undefined input", () => {
      expect(truncateString(undefined, 10)).toBe("");
    });

    it("handles empty string", () => {
      expect(truncateString("", 10)).toBe("");
    });

    it("handles zero maxLength", () => {
      expect(truncateString("Hello", 0)).toBe("...");
    });

    it("handles maxLength of 1", () => {
      expect(truncateString("Hello", 1)).toBe("H...");
    });

    it("handles very long strings", () => {
      const longString = "a".repeat(1000);
      const result = truncateString(longString, 50);
      expect(result).toBe("a".repeat(50) + "...");
      expect(result.length).toBe(53); // 50 + "..."
    });
  });
});
