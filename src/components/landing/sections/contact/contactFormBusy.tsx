"use client";

import { Button } from "@/components/ui/shadcn/button";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { CalendarX, PhoneIcon } from "lucide-react";
import { ContactFormStatus } from "./contactFormStatus";

type ContactFormBusyProps = {
  title: string;
  description: string;
  callBtnMessage: string;
  otherDateBtnMessage: string;
  onOtherDate: () => void;
};

export function ContactFormBusy({
  title,
  description,
  callBtnMessage,
  otherDateBtnMessage,
  onOtherDate,
}: ContactFormBusyProps) {
  const { phone } = useSiteConfig();

  return (
    <ContactFormStatus
      icon={<CalendarX size={30} />}
      iconClassName="border-destructive/60 bg-destructive/3 text-destructive"
      title={title}
      description={description}
    >
      {phone && (
        <Button nativeButton={false} render={<a href={`tel:${phone}`} />}>
          <PhoneIcon />
          {callBtnMessage}
        </Button>
      )}
      <Button variant="outline" onClick={onOtherDate}>
        {otherDateBtnMessage}
      </Button>
    </ContactFormStatus>
  );
}
