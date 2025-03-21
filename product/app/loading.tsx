import Image from 'next/image';

export default function Loading() {
  return (
    <div className='flex h-full min-h-[800px] items-center justify-center'>
      <Image height={80} width={80} alt='Loading icon' src='/logo.png' className='h-20 w-20 animate-bounce' />
    </div>
  );
}
