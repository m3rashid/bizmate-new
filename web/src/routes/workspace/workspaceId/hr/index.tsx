import { useSearchParams } from "@solidjs/router";
import { createSignal, For, lazy } from "solid-js";

import { cn } from "@/utils/style";
import { PageContainer } from "@/components/global/pageContainer";

const Users = lazy(() => import("@/components/hr/users"));
const Roles = lazy(() => import("@/components/hr/roles"));
const Invites = lazy(() => import("@/components/hr/invites"));

const hrTabs = [
  { route: "users", label: "Users", Component: Users },
  { route: "roles", label: "Roles", Component: Roles },
  { route: "invitations", label: "Workspace Invitations", Component: Invites },
] as const;

const hrTabRoutes = hrTabs.map((tab) => tab.route);
type HrTabRoute = (typeof hrTabRoutes)[number];

function defaultTab(params: Partial<{ tab: HrTabRoute }>): HrTabRoute {
  const tabRoute = params.tab as HrTabRoute;
  if (tabRoute && hrTabRoutes.includes(tabRoute)) return tabRoute;
  return "users";
}

export default function HumanResources() {
  const [params, setParams] = useSearchParams<{ tab: HrTabRoute }>();

  const [currentTab, setCurrentTab] = createSignal(defaultTab(params));

  function handleTabChange(tab: HrTabRoute) {
    setCurrentTab(tab);
    setParams({ tab });
  }

  return (
    <PageContainer>
      <div class="px-2 sm:px-4 h-12 flex items-center gap-4 flex-wrap bg-white shadow-sm">
        <For each={hrTabs}>
          {(tab) => (
            <button
              onClick={() => handleTabChange(tab.route)}
              class={cn("select-none cursor-pointer", tab.route === currentTab() ? "" : "")}
            >
              {tab.label}
            </button>
          )}
        </For>
      </div>

      <main class="h-[calc(100vh-96px)]">
        {(() => {
          const _currentTab = hrTabs.find((tab) => tab.route === currentTab());
          if (!_currentTab) return null;
          return <_currentTab.Component />;
        })()}
      </main>
    </PageContainer>
  );
}
