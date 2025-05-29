import { For, JSXElement } from "solid-js";

type DescriptionListProps = {
  title?: string;
  description?: string;
  data: Array<{ left: JSXElement; right: JSXElement }>;
};

export function DescriptionList(props: DescriptionListProps) {
  return (
    <div>
      {props.title || props.description ? (
        <div class="px-4 sm:px-0">
          {props.title ? <h3 class="text-base font-semibold leading-7 text-gray-900">{props.title}</h3> : null}
          {props.description ? <p class="mt-1 max-w-2xl text-sm leading-6 text-gray-500">{props.description}</p> : null}
        </div>
      ) : null}
      <div class="mt-6 border-t border-gray-100">
        <dl class="divide-y divide-gray-100">
          <For each={props.data}>
            {(item) => (
              <div class="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
                <dt class="text-sm font-medium leading-6 text-gray-900">{item.left}</dt>
                <dd class="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0">{item.right}</dd>
              </div>
            )}
          </For>
        </dl>
      </div>
    </div>
  );
}
