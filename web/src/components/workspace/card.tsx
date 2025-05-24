import { useNavigate } from '@solidjs/router';

import { Workspace } from '@/types/workspace';

function WorkspaceCardBg(props: { color: string }) {
  if (!props.color || !props.color.startsWith('#')) return null;
  return (
    <svg width='100%' height='100%' viewBox='0 0 400 400' class='absolute rounded-lg'>
      <rect fill='#fff' width='400' height='400' />
      <g fill-opacity={1}>
        <circle fill={props.color} opacity={0.1} cx='0' cy='400' r='400' />
        <circle fill={props.color} opacity={0.2} cx='0' cy='400' r='300' />
        <circle fill={props.color} opacity={0.3} cx='0' cy='400' r='200' />
        <circle fill={props.color} opacity={0.4} cx='0' cy='400' r='100' />
      </g>
    </svg>
  );
}

export function WorkspaceCard(props: Readonly<{ workspace: Workspace }>) {
  const navigate = useNavigate();

  function handleSelectWorkspace() {
    navigate(`/workspace/${props.workspace.id}`);
  }

  return (
    <div
      onClick={handleSelectWorkspace}
      class='relative flex h-52 w-52 cursor-pointer select-none items-center justify-center overflow-hidden rounded-lg bg-white p-2.5 shadow-lg ring-2 ring-gray-100 hover:ring-primary'
    >
      <WorkspaceCardBg color={props.workspace.color} />
      <h3 class='z-50 text-center font-semibold'>{props.workspace.name}</h3>
    </div>
  );
}
