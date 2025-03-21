import Link from 'next/link';
import { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { BrandLogo } from '@/components/brandLogo';
import { PageContainer } from '@/components/pageContainer';
import { HomeBackgroundWithSvg } from '@/components/homeBgSvg';
import ArrowRightIcon from '@heroicons/react/24/outline/ArrowRightIcon';

import BriefcaseIcon from '@heroicons/react/24/outline/BriefcaseIcon';
import ListBulletIcon from '@heroicons/react/24/outline/ListBulletIcon';
import BuildingStorefrontIcon from '@heroicons/react/24/outline/BuildingStorefrontIcon';

type Feature = {
  title: string;
  description: string;
  icon: typeof ListBulletIcon;
  details: Omit<Feature, 'details'>[];
};

const features: Feature[] = [
  {
    title: 'Forms',
    description: 'Create forms, take responses, view submissions and get useful insights',
    icon: ListBulletIcon,
    details: [
      {
        title: 'Form Builder',
        description: 'Create forms with various input types',
        icon: ListBulletIcon,
      },
      {
        title: 'Form Submissions',
        description: 'View form responses and export form data',
        icon: ListBulletIcon,
      },
    ],
  },
  {
    title: 'Workspaces',
    description: 'Create workspaces, invite team members and collaborate',
    icon: BriefcaseIcon,
    details: [],
  },
  {
    title: 'Permissions',
    description: 'Manage roles, permissions and overall platform access controls',
    icon: BuildingStorefrontIcon,
    details: [],
  },
];

function FeaturesShort() {
  return (
    <div className='relative isolate overflow-hidden py-24 sm:py-32'>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        loading='lazy'
        src='/hero.jpg'
        alt='Image showing people discussion'
        style={{ filter: 'brightness(0.3)' }}
        className='absolute inset-0 -z-10 h-full w-full object-cover object-right md:object-center'
      />
      <div className='mx-auto max-w-7xl px-6 lg:px-8'>
        <h2 className='mb-8 text-4xl font-bold tracking-tight text-white'>Features</h2>

        <div className='mx-auto grid max-w-2xl grid-cols-1 gap-6 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-8'>
          {features.map((feature) => (
            <div key={feature.title} className='flex gap-x-4 rounded-xl bg-white/5 p-6 ring-1 ring-inset ring-white/10'>
              <feature.icon aria-hidden='true' className='h-7 w-5 flex-none text-primary' />
              <div className='text-base leading-7'>
                <h3 className='text font-semibold text-white'>{feature.title}</h3>
                <p className='mt-2 text-gray-300'>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <HomeBackgroundWithSvg>
      <div className='mx-auto max-h-[160vh] min-h-[calc(100vh-48px)] max-w-7xl px-6 py-20 lg:flex lg:px-8'>
        <div className='mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8'>
          <BrandLogo className='w-fit' imgClassName='h-20 w-20' />

          <h1 className='mt-10 text-4xl font-bold tracking-tight sm:text-6xl'>
            Manage your organization with confidence
          </h1>
          <p className='mt-6 text-lg leading-8 text-gray-700'>
            Bizmate covers all your business needs, from project management, teams management, forms and surveys, to
            analytics, reporting and much more
          </p>
          <div className='mt-10 flex items-center gap-x-6'>
            <Link
              href='/auth/login'
              className='rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primarylight focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-primarylight'
            >
              Get started
            </Link>
            <Link href='/about' className='flex items-center justify-center gap-2 text-sm font-semibold leading-6'>
              <span>Learn more</span>
              <ArrowRightIcon className='h-4 animate-pulse' />
            </Link>
          </div>

          <div className='mt-4'>
            <a
              target='_blank'
              href='https://www.producthunt.com/posts/bizmate-2?embed=true&utm_source=badge-featured&utm_medium=badge&utm_souce=badge-bizmate&#0045;2'
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                width={250}
                height={54}
                style={{ width: '250px', height: '54px' }}
                alt='Bizmate - Streamline&#0032;your&#0032;organization&#0032;workflow | Product Hunt'
                src='https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=491314&theme=light'
              />
            </a>
          </div>
        </div>

        <div className='mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32'>
          <div className='max-w-3xl flex-none sm:max-w-5xl lg:max-w-none'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt='App screenshot'
              src='/formsScreenshot.png'
              className='w-[50rem] rounded-md bg-white/5 shadow-2xl ring-1 ring-white/10'
            />
          </div>
        </div>
      </div>
    </HomeBackgroundWithSvg>
  );
}

export default async function HomePage() {
  return (
    <PageContainer bodyClassName='p-0 sm:p-0 hide-scrollbar'>
      <Hero />
      <FeaturesShort />
      <Footer currentRoute='/' />
    </PageContainer>
  );
}

export const metadata: Metadata = {
  title: 'Bizmate',
  description: '', // TODO: add description
};
