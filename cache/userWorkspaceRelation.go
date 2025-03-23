package cache

import (
	"slices"
	"time"
)

var workspaceUserRelationCache *localCache[int32, []int32] = newLocalCache[int32, []int32](
	"WorkspaceUserRelationCache",
	1000,
	5*time.Minute,
	nil,
)

func CheckIfUserBelongsToThisWorkspace(userId, workspaceId int32) bool {
	cacheItem, found := workspaceUserRelationCache.Get(workspaceId)
	if !found {
		return false
	}
	return slices.Contains(cacheItem, userId)
}
