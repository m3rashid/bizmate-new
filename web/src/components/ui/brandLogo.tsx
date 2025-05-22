import { twMerge } from 'tailwind-merge';

export type BrandLogoProps = {
  class?: string;
  imgClass?: string;
};

export function BrandLogo(props: BrandLogoProps) {
  return (
    <div class={twMerge('flex items-center justify-center', props.class)}>
      <img
        src='/logos/bizmate.png'
        alt='Bizmate Logo'
        style={{ 'view-transition-name': 'brandLogoImage' }}
        class={twMerge('h-24 w-24 rounded-lg', props.imgClass)}
      />
    </div>
  );
}

export function AppLogo() {
  return (
    <a href='/' class='flex items-center gap-2'>
      <BrandLogo imgClass='h-7 w-7' />
      <div class='hidden sm:block text-lg font-semibold'>Bizmate</div>
    </a>
  );
}
