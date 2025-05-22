import { twMerge } from 'tailwind-merge';
import { createSignal, JSX, splitProps } from 'solid-js';

export interface InputProps extends JSX.InputHTMLAttributes<any> {
  label?: string;
  errorText?: string;
  labelClass?: string;
  descriptionText?: string;
  iconBefore?: JSX.Element;
  iconAfter?: JSX.Element;
}

export function Input(props: InputProps) {
  const [local, inputProps] = splitProps(props, [
    'label',
    'errorText',
    'labelClass',
    'descriptionText',
    'iconBefore',
    'iconAfter',
  ]);

  const [inputType, _] = createSignal(props.type);

  return (
    <div class={twMerge('w-full')}>
      {local.label ? (
        <label
          for={props.id ?? props.name}
          class={twMerge(
            'block text-sm font-medium leading-6 text-gray-900 mb-0.5',
            local.labelClass
          )}
        >
          {local.label}&nbsp;
          <span class='text-danger'>{props.required ? '*' : ''}</span>
        </label>
      ) : null}

      {local.errorText ? <p class='my-1 text-sm text-red-500'>{local.errorText}</p> : null}

      <div
        class={twMerge(
          'rounded-md shadow-sm flex items-center justify-center gap-1 ring-1 ring-inset ring-gray-300 px-3 py-1.5 focus-within:outline-1',
          local.errorText
            ? 'text-red-500 ring-1 ring-inset ring-red-300 placeholder:text-red-300'
            : '',
          props.class
        )}
      >
        {local.iconBefore}
        <input
          {...inputProps}
          id={props.id ?? props.name}
          type={props.type === 'password' ? inputType() : props.type}
          class='block flex-1 w-full border-0 text-gray-900 placeholder:text-disabled sm:text-sm sm:leading-6 ring-0 outline-0'
        />
        {local.iconAfter}
      </div>

      {local.descriptionText ? (
        <p class='mt-1 text-sm text-gray-500'>{local.descriptionText}</p>
      ) : null}
    </div>
  );
}
