import { createSignal, JSX, splitProps } from 'solid-js';
import { twMerge } from 'tailwind-merge';

export interface InputProps extends JSX.InputHTMLAttributes<any> {
  label?: string;
  errorText?: string;
  labelClass?: string;
  descriptionText?: string;
}

export function Input(props: InputProps) {
  const [local, inputProps] = splitProps(props, ['label', 'errorText', 'labelClass', 'descriptionText']);

  const [inputType, setInputType] = createSignal(props.type);

  return (
    <div class={twMerge('w-full')}>
      {local.label ? (
        <label
          for={props.id ?? props.name}
          class={twMerge('block text-sm font-medium leading-6 text-gray-900 mb-0.5', local.labelClass)}
        >
          {local.label}&nbsp;
          <span class='text-danger'>{props.required ? '*' : ''}</span>
        </label>
      ) : null}

      {local.errorText ? <p class='my-1 text-sm text-red-500'>{local.errorText}</p> : null}

      <div class='relative rounded-md shadow-sm'>
        {/* TODO: handle show icon */}

        <input
          {...inputProps}
          id={props.id ?? props.name}
          type={props.type === 'password' ? inputType() : props.type}
          class={twMerge(
            'block w-full rounded-md border-0 px-3 py-1.5 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-disabled sm:text-sm sm:leading-6',
            props.type === 'password' ? 'pr-10' : '',
            local.errorText ? 'text-red-500 ring-1 ring-inset ring-red-300 placeholder:text-red-300' : '',
            props.class
          )}
        />
      </div>

      {local.descriptionText ? <p class='mt-1 text-sm text-gray-500'>{local.descriptionText}</p> : null}
    </div>
  );
}
