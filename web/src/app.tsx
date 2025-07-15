import { Suspense, useEffect } from "react";

import { AppChildren } from "@/router";
import { useAuthStore } from "@/hooks/useAuth";

export function App() {
  const { isLoading, checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {isLoading ? <div>Loading...</div> : <AppChildren />}
    </Suspense>
  );
}
