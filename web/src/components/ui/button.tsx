import { children, JSX, splitProps } from 'solid-js';
import { twMerge } from 'tailwind-merge';

export const buttonVariants = {
  primary: 'bg-primary hover:bg-primary focus-visible:outline-primary',
  danger: 'bg-danger hover:bg-danger focus-visible:outline-danger',
  secondary: 'bg-secondary hover:bg-secondary focus-visible:outline-secondary',
  disabled: 'bg-disabled hover:bg-disabled focus-visible:outline-disabled',
  sucess: 'bg-success hover:bg-success focus-visible:outline-success',
  simple:
    'bg-white text-gray-700 hover:bg-gray-50 focus-visible:outline-gray-200 border border-gray-300',
} as const;

export type ButtonVariant = keyof typeof buttonVariants;
export type ButtonSize = keyof typeof buttonSizes;

export const buttonSizes = {
  small: 'px-3 py-1.5 text-sm',
  medium: 'px-5 py-2 text-base',
  large: 'px-7 py-2 text-base',
} as const;

export interface ButtonProps extends JSX.ButtonHTMLAttributes<any> {
  // LeftIcon?: JSXElement;
  // RightIcon?: JSXElement;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button(props: ButtonProps) {
  const [local, buttonProps] = splitProps(props, ['variant', 'size']);
  const ch = children(() => props.children);

  return (
    <button
      {...buttonProps}
      class={twMerge(
        'inline-flex items-center justify-center gap-x-2 cursor-pointer rounded-md font-semibold text-white shadow-sm focus-visible:outline focus-visible:outline-offset-2 select-none',
        buttonVariants[local.variant ?? 'primary'],
        buttonSizes[local.size ?? 'medium'],
        props.disabled ? `${buttonVariants.disabled} cursor-not-allowed` : '',
        buttonProps.class
      )}
    >
      {ch()}
    </button>
  );
}
