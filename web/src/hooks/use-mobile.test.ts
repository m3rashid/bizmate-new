import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import { useIsMobile } from "@/hooks/use-mobile";

describe("useIsMobile", () => {
  let mockMediaQuery: {
    matches: boolean;
    addEventListener: ReturnType<typeof vi.fn>;
    removeEventListener: ReturnType<typeof vi.fn>;
  };

  let mockInnerWidth: number;

  beforeEach(() => {
    vi.clearAllMocks();

    // Mock media query
    mockMediaQuery = {
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockReturnValue(mockMediaQuery),
    });

    // Mock window.innerWidth
    mockInnerWidth = 1024;
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: mockInnerWidth,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should initialize with undefined and then return false for desktop width", () => {
    mockInnerWidth = 1024;
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      value: mockInnerWidth,
    });

    const { result } = renderHook(() => useIsMobile());

    // Initial state should be false (since !!undefined is false)
    expect(result.current).toBe(false);
  });

  it("should return true for mobile width", () => {
    mockInnerWidth = 600;
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      value: mockInnerWidth,
    });

    const { result, rerender } = renderHook(() => useIsMobile());

    // Force a re-render to trigger the effect
    rerender();

    expect(result.current).toBe(true);
  });

  it("should return false for desktop width (768px and above)", () => {
    mockInnerWidth = 768;
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      value: mockInnerWidth,
    });

    const { result, rerender } = renderHook(() => useIsMobile());

    rerender();

    expect(result.current).toBe(false);
  });

  it("should return true for width just below mobile breakpoint", () => {
    mockInnerWidth = 767;
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      value: mockInnerWidth,
    });

    const { result, rerender } = renderHook(() => useIsMobile());

    rerender();

    expect(result.current).toBe(true);
  });

  it("should set up media query listener with correct breakpoint", () => {
    renderHook(() => useIsMobile());

    expect(window.matchMedia).toHaveBeenCalledWith("(max-width: 767px)");
    expect(mockMediaQuery.addEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });

  it("should update state when media query changes", () => {
    mockInnerWidth = 1024;
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      value: mockInnerWidth,
    });

    const { result } = renderHook(() => useIsMobile());

    // Initially desktop
    expect(result.current).toBe(false);

    // Simulate window resize to mobile
    act(() => {
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        value: 600,
      });

      const changeHandler = mockMediaQuery.addEventListener.mock.calls[0][1];
      changeHandler();
    });

    expect(result.current).toBe(true);
  });

  it("should clean up media query listener on unmount", () => {
    const { unmount } = renderHook(() => useIsMobile());

    unmount();

    expect(mockMediaQuery.removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
  });

  it("should handle media query listener correctly", () => {
    renderHook(() => useIsMobile());

    const changeHandler = mockMediaQuery.addEventListener.mock.calls[0][1];
    expect(typeof changeHandler).toBe("function");

    // Test the change handler function
    act(() => {
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        value: 500,
      });
      changeHandler();
    });

    // The change handler should check window.innerWidth
  });

  it("should maintain consistent behavior across multiple renders", () => {
    mockInnerWidth = 600;
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      value: mockInnerWidth,
    });

    const { result, rerender } = renderHook(() => useIsMobile());

    // Multiple re-renders should give consistent results
    rerender();
    const firstResult = result.current;

    rerender();
    const secondResult = result.current;

    rerender();
    const thirdResult = result.current;

    expect(firstResult).toBe(secondResult);
    expect(secondResult).toBe(thirdResult);
    expect(thirdResult).toBe(true); // Should be mobile for 600px width
  });

  it("should handle edge case at exact breakpoint", () => {
    // Test exactly at the breakpoint (768px should be desktop)
    mockInnerWidth = 768;
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      value: mockInnerWidth,
    });

    const { result, rerender } = renderHook(() => useIsMobile());

    rerender();

    expect(result.current).toBe(false); // 768px is desktop
  });

  it("should handle very small mobile widths", () => {
    mockInnerWidth = 320; // Common minimum mobile width
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      value: mockInnerWidth,
    });

    const { result, rerender } = renderHook(() => useIsMobile());

    rerender();

    expect(result.current).toBe(true);
  });

  it("should handle very large desktop widths", () => {
    mockInnerWidth = 2560; // Large desktop
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      value: mockInnerWidth,
    });

    const { result, rerender } = renderHook(() => useIsMobile());

    rerender();

    expect(result.current).toBe(false);
  });
});
