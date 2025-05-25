import { EditableText } from '../ui/editableText';

export function UpdateWorkspace() {
  return (
    <div>
      <EditableText onSubmit={console.log} text='Value' textContainerClass='py-2' />
    </div>
  );
}
