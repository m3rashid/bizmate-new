import * as router from "@tanstack/react-router";
import { renderHook } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";

import { permissions, useGetUserPermissions, type UserPermissions } from "@/api/permissions";
import { usePermission, checkPermission, useGetWorkspaceIdFromParams } from "@/hooks/usePermission";

vi.mock("@/api/permissions");
vi.mock("@tanstack/react-router");

const mockUseParams = vi.mocked(router.useParams);
const mockUseGetUserPermissions = vi.mocked(useGetUserPermissions);

describe("usePermission hooks and utilities", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("checkPermission", () => {
    const mockPermissions: UserPermissions = {
      workspace: [{ object_id: 1, level: permissions.PERMISSION_UPDATE }],
      form: [{ object_id: 2, level: permissions.PERMISSION_CREATE }],
    };

    it("should return false for empty permissions array", () => {
      const result = checkPermission({}, { object_type: "workspace", level: permissions.PERMISSION_UPDATE });
      expect(result).toBe(false);
    });

    it("should return true for workspace admin permissions", () => {
      const result = checkPermission(mockPermissions, { object_type: "form", level: permissions.PERMISSION_READ });
      expect(result).toBe(true);
    });

    it("should check specific object permissions", () => {
      const result = checkPermission(mockPermissions, {
        // object_id: 2,
        object_type: "form",
        level: permissions.PERMISSION_CREATE,
      });
      expect(result).toBe(true);
    });

    it("should return false for insufficient permissions", () => {
      const result = checkPermission(mockPermissions, { object_type: "user", level: permissions.PERMISSION_UPDATE });
      expect(result).toBe(false);
    });
  });

  describe("useGetWorkspaceIdFromParams", () => {
    it("should return null when no workspaceSlug in params", () => {
      mockUseParams.mockReturnValue({});

      const { result } = renderHook(() => useGetWorkspaceIdFromParams());

      expect(result.current).toBeNull();
    });

    it("should return null for invalid workspace slug format", () => {
      mockUseParams.mockReturnValue({ workspaceSlug: "invalid-slug" });

      const { result } = renderHook(() => useGetWorkspaceIdFromParams());

      expect(result.current).toBeNull();
    });

    it("should return null for wrong prefix type", () => {
      const wrongPrefix = "usr";
      const slug = `test-workspace-${wrongPrefix}123`;

      mockUseParams.mockReturnValue({ workspaceSlug: slug });

      const { result } = renderHook(() => useGetWorkspaceIdFromParams());

      expect(result.current).toBeNull();
    });
  });

  describe("usePermission", () => {
    it("should return permissions and hasPermission function", () => {
      const mockPermissions: UserPermissions = {
        workspace: [{ object_id: 1, level: permissions.PERMISSION_ADMIN }],
      };

      mockUseGetUserPermissions.mockReturnValue({ data: mockPermissions, isLoading: false, error: null } as any);

      const { result } = renderHook(() => usePermission());

      expect(result.current.permissions).toBe(mockPermissions);
      expect(typeof result.current.hasPermission).toBe("function");
    });

    it("should return false when no permissions data", () => {
      mockUseGetUserPermissions.mockReturnValue({ data: undefined, isLoading: true, error: null } as any);

      const { result } = renderHook(() => usePermission());

      const hasPermission = result.current.hasPermission("workspace", permissions.PERMISSION_ADMIN);
      expect(hasPermission).toBe(false);
    });

    it("should check permissions correctly via hasPermission function", () => {
      const mockPermissions: UserPermissions = {
        workspace: [{ object_id: 1, level: permissions.PERMISSION_ADMIN }],
      };

      mockUseGetUserPermissions.mockReturnValue({ data: mockPermissions, isLoading: false, error: null } as any);

      const { result } = renderHook(() => usePermission());

      const hasWorkspaceAdmin = result.current.hasPermission("workspace", permissions.PERMISSION_ADMIN);
      expect(hasWorkspaceAdmin).toBe(true);

      const hasUserPermission = result.current.hasPermission("user", permissions.PERMISSION_UPDATE);
      expect(hasUserPermission).toBe(true);
    });

    it("should handle object_id parameter in hasPermission", () => {
      const mockPermissions: UserPermissions = {
        form: [{ object_id: 123, level: permissions.PERMISSION_CREATE }],
      };

      mockUseGetUserPermissions.mockReturnValue({ data: mockPermissions, isLoading: false, error: null } as any);

      const { result } = renderHook(() => usePermission());

      const hasPermissionWithObjectId = result.current.hasPermission("form", permissions.PERMISSION_CREATE, 123);
      expect(hasPermissionWithObjectId).toBe(true);
    });
  });
});
