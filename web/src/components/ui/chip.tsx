import { children, JSXElement } from 'solid-js';
import { twMerge } from 'tailwind-merge';

const chipVariants = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  success: 'bg-success',
  danger: 'bg-danger',
  disabled: 'bg-disabled',
  simple: 'bg-white text-black border-2 border-borderColor',
} as const;

const chipSizes = {
  small: 'px-2 py-1 h-6 text-xs',
  medium: 'px-3 py-1 h-7 text-sm',
  large: 'px-4 py-2 h-8 text-base',
} as const;

export type ChipProps = {
  class?: string;
  size?: keyof typeof chipSizes;
  variant?: keyof typeof chipVariants;
  children?: JSXElement;
};

export function Chip(props: ChipProps) {
  const c = children(() => props.children);
  return (
    <div
      class={twMerge(
        'flex select-none items-center justify-center rounded-lg text-white',
        chipVariants[props.variant || 'primary'],
        chipSizes[props.size || 'medium'],
        props.class
      )}
    >
      {c()}
    </div>
  );
}
