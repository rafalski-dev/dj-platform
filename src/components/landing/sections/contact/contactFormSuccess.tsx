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
      iconClassName="border-success-border bg-success-bg text-success-text"
      title={title}
      description={message}
    >
      <Button onClick={onReset}>{btnMessage}</Button>
    </ContactFormStatus>
  );
}
