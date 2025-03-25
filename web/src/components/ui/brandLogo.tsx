import { twMerge } from 'tailwind-merge';

export type BrandLogoProps = {
  class?: string;
  imgClass?: string;
};

export function BrandLogo(props: BrandLogoProps) {
  return (
    <div class={twMerge('flex items-center justify-center', props.class)}>
      <img
        src='/logo.png'
        alt='Bizmate Logo'
        style={{ 'view-transition-name': 'brandLogoImage' }}
        class={twMerge('h-24 w-24 rounded-lg', props.imgClass)}
      />
    </div>
  );
}
