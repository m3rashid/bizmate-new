import { createSignal, For, JSX } from "solid-js";
import { cn } from "@/utils/style";
import ChevronDown from "lucide-solid/icons/chevron-down";

type AccordionItemProps = {
  title: string;
  children: JSX.Element;
  isOpen: boolean;
  onClick: () => void;
  buttonClass?: string;
  containerClass?: string;
};

function AccordionItem(props: AccordionItemProps) {
  return (
    <div class={cn("border-b border-gray-200", props.containerClass)}>
      <button
        onClick={props.onClick}
        class={cn(
          "cursor-pointer flex w-full items-center justify-between px-4 py-3 text-left hover:bg-gray-50",
          props.isOpen ? "bg-gray-50" : "",
          props.buttonClass
        )}
      >
        <span class="text-sm font-medium text-gray-900">{props.title}</span>
        <ChevronDown class={cn("h-5 w-5 text-gray-500 transition-transform", props.isOpen ? "rotate-180" : "")} />
      </button>

      <div class={cn("overflow-hidden transition-all", props.isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0")}>
        {props.children}
      </div>
    </div>
  );
}

type SingleAccordionItem = {
  title: string;
  class?: string;
  content: JSX.Element;
  buttonClass?: string;
};

type AccordionProps = {
  items: SingleAccordionItem | Array<SingleAccordionItem>;
  defaultOpenIndex?: number;
  class?: string;
};

export function Accordion(props: AccordionProps) {
  const accordionItems = Array.isArray(props.items) ? props.items : [props.items];
  const [openIndex, setOpenIndex] = createSignal<number>(props.defaultOpenIndex ?? -1);

  const handleClick = (index: number) => {
    setOpenIndex(openIndex() === index ? -1 : index);
  };

  return (
    <div class={cn("divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white", props.class)}>
      <For each={accordionItems}>
        {(item, index) => (
          <AccordionItem
            title={item.title}
            containerClass={item.class}
            buttonClass={item.buttonClass}
            isOpen={openIndex() === index()}
            onClick={() => handleClick(index())}
          >
            {item.content}
          </AccordionItem>
        )}
      </For>
    </div>
  );
}
