import { twMerge } from 'tailwind-merge';
import { DOMElement } from 'solid-js/jsx-runtime';

type ImageProps = {
  src: string;
  class?: string;
  defaultImgUrl?: string;
};

export function Image(props: ImageProps) {
  function addDefaultSource(e: Event & { currentTarget: HTMLImageElement; target: DOMElement }) {
    (e.target as any).src = props.defaultImgUrl || '/logos/bizmate.png'; // TODO: give a better default placeholder image here
  }

  // eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element
  return <img src={props.src} onError={addDefaultSource} class={props.class} />;
}

const avatarSizevariants = { small: 'h-6 w-6', medium: 'h-9 w-9', large: 'h-12 w-12' } as const;
export function Avatar(props: ImageProps & { size?: keyof typeof avatarSizevariants }) {
  // eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element
  return (
    <img
      {...props}
      class={twMerge('rounded-full', avatarSizevariants[props.size || 'medium'], props.class)}
    />
  );
}
