import { children, JSX } from "solid-js";

import { cn } from "@/utils/style";

export type ParagraphProps = Omit<JSX.HTMLAttributes<HTMLParagraphElement>, "children"> & {
  text: string;
};
export function Paragraph(props: ParagraphProps) {
  return <p class={props.class}>{props.text}</p>;
}

export type ImageProps = JSX.ImgHTMLAttributes<HTMLImageElement>;
export function Image(props: ImageProps) {
  // eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element
  return <img {...props} class={cn("inline-block", props.class)} />;
}

export type LinkProps = JSX.AnchorHTMLAttributes<HTMLAnchorElement> & { text?: string };
export function Link(props: LinkProps) {
  const ch = children(() => props.children);
  return (
    <a
      {...props}
      class={cn(
        "visited:cursor-auto visited:text-linkVisited visited:underline hover:cursor-pointer hover:text-linkActive active:cursor-pointer active:text-linkActive active:underline visited:active:text-linkActive",
        props.class
      )}
    >
      {props.text || ch()}
    </a>
  );
}

export const textTypes = ["h1", "h2", "h3", "h4", "h5", "h6", "p"] as const;
type TextType = (typeof textTypes)[number];

export const textVariants: Record<TextType, string> = {
  h1: "my-2 text-4xl font-bold",
  h2: "my-2 text-3xl font-bold",
  h3: "my-2 text-2xl font-bold",
  h4: "my-1 text-xl font-bold",
  h5: "my-1 text-lg font-bold",
  h6: "my-1 text-md font-bold",
  p: "my-1 text-md",
} as const;
export type HeadingProps = Omit<JSX.HTMLAttributes<HTMLHeadingElement>, "children"> & {
  text: string;
  type?: TextType;
};
// export const Text = (textProps: HeadingProps) => {
// const [local, props] = splitProps(textProps, ['text', 'type', 'class']);

// const _type = local.type && textTypes.includes(local.type) ? local.type : textTypes[0];

// return createElement(_type, {
//   ...props,
//   className: cn('mx-0 block', textVariants[_type], className),
//   ...{ ...props, children: text },
// });
// };

export type CodeProps = { code: string; className?: string };
export function Code(props: CodeProps) {
  return (
    <pre
      class={cn(
        "mx-0 my-2 block overflow-hidden whitespace-pre rounded-md bg-gray-800 p-2 font-mono text-gray-50 hover:overflow-auto",
        props.className
      )}
    >
      {props.code}
    </pre>
  );
}
