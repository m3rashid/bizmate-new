const changelogs = [
	{
		date: 'Oct 1, 2024',
		tldr: 'New features and improvements',
		changes: [
			'Calendar is now available, only to view (not functional)',
			'Improved workspace dashboard gives basic form-analytics',
			'Modules are segregated logically into HR and platform-settings',
		],
	},
	{
		date: 'Sep 23, 2024',
		tldr: "We're live! and open-source",
		changes: [
			"Open-source the app's codebase, checkout on github at m3rashid/bizMate",
			"We're live! 🚀 featured on producthunt",
		],
	},
	{
		date: 'Aug 25, 2024',
		tldr: 'Roles, permissions and access controls',
		changes: [
			'Add roles and permissions to the app 🛡️',
			'Admin can watch all workspace activities',
			'Admin can manage workspace members, workspace invites',
		],
	},
	{
		date: 'Aug 21, 2024',
		tldr: 'Form updates and improvements',
		changes: ['Feedback on form response submission', 'Create workspaces instant feedback'],
	},
	{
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
		date: 'May 2, 2024',
		tldr: 'Project started',
		changes: ['Add authentication and authorization to the app', 'Add workspaces support for users'],
	},
];

function singleChangelogItem(date, tldr, changes) {
	return `<li>
	<div class="relative pb-8">
		<div class='w-full min-w-[300px] sm:min-w-[500px] md:min-w-[700px]'>
      <div class='mb-1 flex items-center gap-2'>
        <div class='z-50 rounded-full bg-gray-200 p-2'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 text-yellow-500">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </div>

        <div class='flex-col'>
          <h3 class='font-semibold'>${tldr}</h3>
          <div class='-mt-0.5 text-sm text-gray-500'>${date}</div>
        </div>
      </div>

      <ul class='mt-2 list-disc'>
        ${changes.map((change) => `<li class='ml-16 text-gray-700'>${change}</li>`).join('')}
      </ul >
    </div >
  </div >
</li > `
}

function onDomContentLoaded() {
	const changelogContainer = document.getElementById("changelogContainer")
	changelogContainer.innerHTML = changelogs.map(log => singleChangelogItem(log.date, log.tldr, log.changes)).join("\n")
}

document.addEventListener("DOMContentLoaded", onDomContentLoaded)
