import { type PropsWithChildren, type ReactElement } from "react";
import { render, screen, type RenderOptions } from "@testing-library/react";

// eslint-disable-next-line react-refresh/only-export-components
function TestWrapper({ children }: Readonly<PropsWithChildren>) {
  return <div data-testid="test-wrapper">{children}</div>;
}

const customRender = (ui: ReactElement, options?: Omit<RenderOptions, "wrapper">) =>
  render(ui, { wrapper: TestWrapper, ...options });

export { customRender as render, screen };
