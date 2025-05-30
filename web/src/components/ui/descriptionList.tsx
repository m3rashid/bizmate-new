import { For, JSXElement } from "solid-js";

import { cn } from "@/utils/style";

type DescriptionListProps = {
  title?: string;
  description?: string;
  data: Array<{ left: JSXElement; right: JSXElement }>;
  listClass?: string;
  headerClass?: string;
  itemClass?: string;
};

export function DescriptionList(props: DescriptionListProps) {
  return (
    <div>
      {props.title || props.description ? (
        <div class={props.headerClass}>
          {props.title ? <h3 class="text-base font-semibold leading-7 text-gray-900">{props.title}</h3> : null}
          {props.description ? <p class="mt-1 max-w-2xl text-sm leading-6 text-gray-500">{props.description}</p> : null}
        </div>
      ) : null}

      <dl class={cn("mt-2 border-t border-t-gray-100 flex flex-col gap-0.5", props.listClass)}>
        <For each={props.data}>
          {(item) => (
            <div class={cn("flex w-full justify-between sm:gap-4", props.itemClass)}>
              <dt class="text-sm font-medium leading-6 text-gray-900">{item.left}</dt>
              <dd class="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0">{item.right}</dd>
            </div>
          )}
        </For>
      </dl>
    </div>
  );
}
