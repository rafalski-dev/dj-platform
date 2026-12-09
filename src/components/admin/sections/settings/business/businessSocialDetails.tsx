"use client";

import { Card, CardContent } from "@/components/ui/shadcn/card";
import { ControlledInput } from "@/components/shared/form/inputFields";
import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { useFormContext } from "react-hook-form";
import { Share2Icon } from "lucide-react";
import { BusinessDetailsType } from "@/validation/settings";

// The links in the landing footer – an empty field hides its icon
export function BusinessSocialDetails() {
  const { control } = useFormContext<BusinessDetailsType>();

  return (
    <Card size="sm">
      <GeneralCardHeader title="Social media" icon={<Share2Icon />} />
      <CardContent className="flex flex-col gap-3">
        <ControlledInput
          control={control}
          name="instagramUrl"
          label="Instagram"
          placeholder="https://www.instagram.com/your-profile"
        />
        <ControlledInput
          control={control}
          name="facebookUrl"
          label="Facebook"
          placeholder="https://www.facebook.com/your-page"
        />
        <ControlledInput
          control={control}
          name="youtubeUrl"
          label="YouTube"
          placeholder="https://www.youtube.com/@your-channel"
        />
      </CardContent>
    </Card>
  );
}
