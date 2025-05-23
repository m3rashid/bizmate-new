import { Workspace, CreateWorkspaceData } from '@/types/workspace';
import { apiClient } from './base';

export async function getWorkspaces() {
  try {
    const res = await apiClient<Workspace[]>('/api/auth/user-workspaces');
    return res ?? [];
  } catch (err) {
    return [];
  }
}

export async function createWorkspace(data: CreateWorkspaceData) {
  try {
    const res = await apiClient('/api/auth/create-workspace', { method: 'POST', body: data });
    return res;
  } catch (err) {}
}
