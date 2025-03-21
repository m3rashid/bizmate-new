import Link from 'next/link';
import ArrowRightIcon from '@heroicons/react/24/outline/ArrowRightIcon';

export default function NotFoundPage() {
  return (
    <div className='flex h-full min-h-96 items-center justify-center'>
      <main className='grid min-h-full place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8'>
        <div className='text-center'>
          <h1 className='mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl'>Page not found</h1>
          <p className='mt-6 text-base leading-7 text-gray-600'>Sorry, we couldn’t find the page you’re looking for</p>

          <div className='mt-10 flex items-center justify-center gap-x-6'>
            <Link
              href='/'
              className='rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primarylight focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-primarylight'
            >
              Go back home
            </Link>

            <Link href='/support' className='flex items-center justify-center gap-2 text-sm font-semibold leading-6'>
              <span>Contact support</span>
              <ArrowRightIcon className='h-4 animate-pulse' />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
