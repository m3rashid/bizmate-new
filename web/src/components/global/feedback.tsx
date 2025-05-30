import { toast } from "solid-sonner";
import { createSignal } from "solid-js";
import MessageSquare from "lucide-solid/icons/message-square";
import { email, InferOutput, minLength, object, pipe, safeParse, string } from "valibot";

import { cn } from "@/utils/style";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover } from "@/components/ui/popover";
import { formatValidationIssues } from "@/utils/validator";
import { TextAreaInput } from "@/components/ui/textareaInput";

const feedbackSchema = object({
  email: pipe(string(), email("Invalid email address")),
  name: pipe(string(), minLength(3, "Please enter your name")),
  feedback: pipe(string(), minLength(3, "Please enter your feedback")),
});

type FeedbackData = InferOutput<typeof feedbackSchema>;

function FeedbackForm(props: Readonly<{ onSubmit: (data: FeedbackData) => void }>) {
  const [errors, setErrors] = createSignal<Partial<FeedbackData>>();

  const handleSubmit = (e: SubmitEvent) => {
    try {
      e.preventDefault();
      const formValues = Object.fromEntries(new FormData(e.target as HTMLFormElement).entries());

      const res = safeParse(feedbackSchema, formValues);
      if (!res.success) {
        const issues = formatValidationIssues(res.issues);
        if (issues) setErrors(issues as any);
        toast.warning("Invalid values", { description: "Please resolve the issues" });
        return;
      }

      props.onSubmit(res.output);
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} class="flex flex-col gap-4">
      <Input name="name" label="Name" placeholder="John Doe" errorText={errors()?.name} />

      <Input name="email" type="email" label="Email" placeholder="john@example.com" errorText={errors()?.email} />

      <TextAreaInput
        name="feedback"
        label="Feedback"
        errorText={errors()?.feedback}
        placeholder="Tell us what you think..."
      />

      <Button type="submit" size="small" class="w-full">
        Send Feedback
      </Button>
    </form>
  );
}

export default function Feedback() {
  let triggerRef: HTMLDivElement | undefined;

  function onSubmit(data: FeedbackData) {
    console.log("Feedback submitted:", data);
  }

  return (
    <div class="absolute bottom-6 right-6 z-50">
      <div
        ref={triggerRef}
        class={cn(
          "size-12 rounded-full bg-primary flex items-center justify-center cursor-pointer",
          "hover:bg-primaryLight transition-colors duration-200 shadow-lg"
        )}
      >
        <MessageSquare class="size-6 text-white" />
      </div>

      <Popover
        position="top"
        alignment="end"
        triggerRef={triggerRef!}
        class="p-4 w-80 bg-white rounded-lg shadow-lg border border-gray-200 max-h-[calc(100vh-6rem)] overflow-y-auto"
      >
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Send Feedback</h3>
        <FeedbackForm onSubmit={onSubmit} />
      </Popover>
    </div>
  );
}
