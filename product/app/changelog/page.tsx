import { memo } from 'react';
import { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { PageContainer } from '@/components/pageContainer';
import ClockIcon from '@heroicons/react/24/outline/ClockIcon';

type ChangeLog = {
  id: string | number;
  date: string;
  tldr: string;
  changes: string[];
};

const changelogs: ChangeLog[] = [
  {
    id: 6,
    date: 'Oct 1, 2024',
    tldr: 'New features and improvements',
    changes: [
      'Calendar is now available, only to view (not functional)',
      'Improved workspace dashboard gives basic form-analytics',
      'Modules are segregated logically into HR and platform-settings',
    ],
  },
  {
    id: 5,
    date: 'Sep 23, 2024',
    tldr: "We're live! and open-source",
    changes: [
      "Open-source the app's codebase, checkout on github at m3rashid/bizMate",
      "We're live! 🚀 featured on producthunt",
    ],
  },
  {
    id: 4,
    date: 'Aug 25, 2024',
    tldr: 'Roles, permissions and access controls',
    changes: [
      'Add roles and permissions to the app 🛡️',
      'Admin can watch all workspace activities',
      'Admin can manage workspace members, workspace invites',
    ],
  },
  {
    id: 3,
    date: 'Aug 21, 2024',
    tldr: 'Form updates and improvements',
    changes: ['Feedback on form response submission', 'Create workspaces instant feedback'],
  },
  {
    id: 2,
    date: 'June 8, 2024',
    tldr: 'Initial release: Forms and submissions',
    changes: [
      'Create form builder and submission system',
      'View form responses, form analytics, and export form data',
      'Form components include input, radio, select, phone number, text-area, rich-text, switch-toggle',
      'Form analytics include pie and graph charts',
    ],
  },
  {
    id: 1,
    date: 'May 2, 2024',
    tldr: 'Project started',
    changes: ['Add authentication and authorization to the app', 'Add workspaces support for users'],
  },
];

const ChangelogItem = memo(function ChangelogItem(props: { item: ChangeLog; itemIndex: number }) {
  return (
    <div className='w-full min-w-[300px] sm:min-w-[500px] md:min-w-[700px]'>
      <div className='mb-1 flex items-center gap-2'>
        <div className='z-50 rounded-full bg-gray-200 p-2'>
          <ClockIcon className='h-6 w-6 text-yellow-500' />
        </div>

        <div className='flex-col'>
          <h3 className='font-semibold'>{props.item.tldr}</h3>
          <div className='-mt-0.5 text-sm text-gray-500'>{props.item.date}</div>
        </div>
      </div>

      <ul className='mt-2 list-disc'>
        {props.item.changes.map((change, index) => (
          <li className='ml-16 text-gray-700' key={props.item.date + index}>
            {change}
          </li>
        ))}
      </ul>
    </div>
  );
});

export default function ChangelogsPage() {
  return (
    <PageContainer bodyClassName='flex items-center flex-col'>
      <div className='flow-root'>
        <h1 className='mb-8 text-2xl font-semibold'>Changelog</h1>

        <ul role='list' className='-mb-8'>
          {changelogs.map((activityItem, activityItemIdx) => (
            <li key={activityItem.id}>
              <div className='relative pb-8'>
                <ChangelogItem item={activityItem} itemIndex={activityItemIdx} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Footer currentRoute='/changelog' />
    </PageContainer>
  );
}

export const metadata: Metadata = {
  title: 'Changelogs - Bizmate',
  description: 'Changelogs for the bizmate product.',
  robots: 'index, follow',
};
