import { JSXElement } from 'solid-js';
import { cn } from '@/utils/style';

type CardProps = {
  children: JSXElement;
  class?: string;
};

export function Card(props: Readonly<CardProps>) {
  return (
    <div
      class={cn(
        'bg-white rounded-lg shadow-sm border border-gray-200',
        props.class
      )}
    >
      {props.children}
    </div>
  );
}
