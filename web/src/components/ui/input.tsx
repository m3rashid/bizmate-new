import { createSignal, JSX, JSXElement, Show, splitProps } from "solid-js";

import { cn } from "@/utils/style";

export interface InputProps<T> extends JSX.InputHTMLAttributes<T> {
  label?: string;
  errorText?: string;
  labelClass?: string;
  descriptionText?: string;
  contentBefore?: JSXElement;
  contentAfter?: JSXElement;
  containerClass?: string;
}

export function Input(props: InputProps<HTMLInputElement>) {
  const [local, inputProps] = splitProps(props, [
    "label",
    "errorText",
    "labelClass",
    "descriptionText",
    "contentBefore",
    "contentAfter",
    "containerClass",
  ]);

  const [inputType, _] = createSignal(props.type);

  return (
    <div class={cn("w-full")}>
      {local.label ? (
        <label
          for={props.id ?? props.name}
          class={cn("block text-sm font-medium leading-6 text-gray-900 mb-0.5", local.labelClass)}
        >
          {local.label}
          <Show when={props.required}>
            <span class="text-danger ml-1">*</span>
          </Show>
        </label>
      ) : null}

      {local.errorText ? <p class="my-1 text-sm text-red-500">{local.errorText}</p> : null}

      <div
        class={cn(
          "rounded-md shadow-sm flex items-center justify-center gap-1 ring-1 ring-inset ring-gray-300 px-3 py-1.5 focus-within:outline-1",
          local.errorText ? "text-red-500 ring-1 ring-inset ring-red-300 placeholder:text-red-300" : "",
          props.containerClass
        )}
      >
        {local.contentBefore}
        <input
          {...inputProps}
          id={props.id ?? props.name}
          type={props.type === "password" ? inputType() : props.type}
          class={cn(
            "block flex-1 w-full border-0 text-gray-900 placeholder:text-disabled sm:text-sm sm:leading-6 ring-0 outline-0",
            props.class
          )}
        />
        {local.contentAfter}
      </div>

      {local.descriptionText ? <p class="mt-1 text-sm text-gray-500">{local.descriptionText}</p> : null}
    </div>
  );
}
