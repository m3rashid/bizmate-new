import { toast } from "sonner";
import { safeParse } from "valibot";
import { MessageCircle } from "lucide-react";
import { memo, useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { feedbackSchema, useCreateFeedbackMutation } from "@/api/feedback";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function FeedbackComponent() {
  const [open, setOpen] = useState(false);
  const { mutate: createFeedback, isPending } = useCreateFeedbackMutation();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.stopPropagation();

    try {
      const rawData = Object.fromEntries(new FormData(e.target as HTMLFormElement).entries());
      const data = safeParse(feedbackSchema, rawData);
      if (!data.success) {
        toast.error("Invalid values", { description: "Please resolve the issues" });
        return;
      }

      createFeedback(data.output);
      setOpen(false);
      toast.success("Feedback submitted", { description: "Thank you for your feedback" });
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <MessageCircle className="h-10 w-10 text-foreground bg-primary/80 hover:bg-primary cursor-pointer p-2 rounded-full shadow-md" />
      </PopoverTrigger>

      <PopoverContent className="w-80">
        <h3 className="font-semibold">Feedback</h3>
        <p className="text-sm text-muted-foreground mb-6">Your feedback is valuable to us</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input type="text" name="name" placeholder="John Doe" />
          <Input type="email" name="email" placeholder="johndoe@bizmate.com" />
          <Textarea name="feedback" placeholder="Your feedback here..." />

          <Button type="submit" className="w-full" disabled={isPending}>
            Submit
          </Button>
        </form>
      </PopoverContent>
    </Popover>
  );
}

export const Feedback = memo(FeedbackComponent);
