import { createSignal } from 'solid-js';
import CheckIcon from 'lucide-solid/icons/check';
import PencilIcon from 'lucide-solid/icons/pencil';

import { cn } from '@/utils/style';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

type EditableTextProps = {
  text: string;
  onSubmit: (val: string) => void | Promise<void>;

  textContainerClass?: string;
  inputContainerClass?: string;
};

export function EditableText(props: Readonly<EditableTextProps>) {
  const [isEditing, setIsEditing] = createSignal();
  const [inputValue, setInputValue] = createSignal(props.text);

  return (
    <>
      {isEditing() ? (
        <div class={cn('flex items-center gap-2', props.inputContainerClass)}>
          <Input value={props.text} onChange={(e) => setInputValue(e.target.value)} />
          <Button
            size='small'
            onClick={() => {
              setIsEditing(false);
              props.onSubmit(inputValue());
            }}
          >
            <CheckIcon size={16} />
          </Button>
        </div>
      ) : (
        <div class={cn('flex items-center gap-2 group', props.textContainerClass)}>
          {props.text}
          <Button
            size='small'
            variant='simple'
            class='hidden group-hover:block'
            onClick={() => setIsEditing(true)}
          >
            <PencilIcon size={16} />
          </Button>
        </div>
      )}
    </>
  );
}
