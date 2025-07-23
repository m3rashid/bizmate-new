import { toast } from "sonner";
import { memo, useState } from "react";
import { useForm } from "react-hook-form";
import { Loader2, MessageCircle } from "lucide-react";
import { valibotResolver } from "@hookform/resolvers/valibot";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { feedbackSchema, useCreateFeedbackMutation, type FeedbackData } from "@/api/feedback";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

function FeedbackComponent() {
  const [open, setOpen] = useState(false);
  const { mutate: createFeedback, isPending } = useCreateFeedbackMutation();
  const form = useForm<FeedbackData>({
    resolver: valibotResolver(feedbackSchema),
    defaultValues: { name: "", email: "", feedback: "" },
  });

  function onSubmit(data: FeedbackData) {
    createFeedback(data);
    setOpen(false);
    form.reset({ name: "", email: "", feedback: "" });
    toast.success("Feedback submitted", { description: "Thank you for your feedback" });
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <MessageCircle className="h-10 w-10 text-foreground bg-primary/80 hover:bg-primary cursor-pointer p-2 rounded-full shadow-md" />
      </PopoverTrigger>

      <PopoverContent className="w-80" align="end">
        <h3 className="font-semibold">Feedback</h3>
        <p className="text-sm text-muted-foreground mb-6">Your feedback is valuable to us</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
            <FormField
              name="name"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="email"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="johndoe@bizmate.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="feedback"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Feedback</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Your feedback here..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? <Loader2 className="size-4 animate-spin" /> : "Submit"}
            </Button>
          </form>
        </Form>
      </PopoverContent>
    </Popover>
  );
}

export const Feedback = memo(FeedbackComponent);
