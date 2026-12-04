"use client";

import { Button } from "@/components/ui/shadcn/button";
import { Check } from "lucide-react";
import { ContactFormStatus } from "./contactFormStatus";

type ContactFormSuccessProps = {
  message: string | null;
  title: string;
  ref?: React.Ref<HTMLDivElement>;
  btnMessage: string;
  onReset: () => void;
};

export function ContactFormSuccess({
  message,
  title,
  ref,
  onReset,
  btnMessage,
}: ContactFormSuccessProps) {
  return (
    <ContactFormStatus
      ref={ref}
      icon={<Check size={30} />}
      iconClassName="border-success/15 bg-success/5 text-success/80"
      title={title}
      description={message}
    >
      <Button onClick={onReset}>{btnMessage}</Button>
    </ContactFormStatus>
  );
}
