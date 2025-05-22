import { Link } from 'next-view-transitions';
import { BrandLogo } from './brandLogo';

export async function Header() {
  return (
    <div className='flex h-12 items-center justify-between border-b-2 border-bordercolor px-2 print:hidden'>
      <div className='flex gap-1'>
        <Link
          href='/'
          className='flex cursor-pointer select-none items-center gap-1 hover:text-primary'
        >
          <BrandLogo imgClassName='h-7 w-7' />
          <h2 className='m-0 hidden p-0 text-xl font-bold sm:block'>Bizmate</h2>
        </Link>
      </div>

      <div className='flex gap-2'>
        <Link href='/app'>Goto App</Link>
      </div>
    </div>
  );
}
