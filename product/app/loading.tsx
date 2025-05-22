import Image from 'next/image';

export default function Loading() {
  return (
    <div className='flex h-full min-h-[800px] items-center justify-center'>
      <Image
        width={80}
        height={80}
        src='/logo.png'
        alt='Loading icon'
        className='h-20 w-20 animate-bounce'
      />
    </div>
  );
}
