"use client";

import { useState, useTransition } from "react";
import { useLocale } from "next-intl";
import { PencilIcon, PlusIcon, SparklesIcon, Trash2Icon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { Button } from "@/components/ui/shadcn/button";
import { Spinner } from "@/components/ui/shadcn/spinner";
import { toast } from "@/components/ui/shadcn/toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/shadcn/alert-dialog";
import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { EmptyState } from "@/components/admin/shared/emptyState";
import { AddonForm } from "@/components/admin/sections/settings/addons/addonForm";
import { createAddonAction, deleteAddonAction, updateAddonAction } from "@/actions/settings";
import type { AddonItem } from "@/data/addons";
import { getAddonName } from "@/lib/addons";

type AddonsListProps = { addons: AddonItem[] };

export function AddonsList({ addons }: AddonsListProps) {
  // one form open at a time – adding a new add-on or editing one
  const [editing, setEditing] = useState<"new" | string | null>(null);
  // the English texts are optional, so they fall back to the Polish ones
  const isEn = useLocale() === "en";

  return (
    <Card size="sm" className="w-full md:max-w-2/3">
      <GeneralCardHeader
        title="Add-ons"
        icon={<SparklesIcon />}
        count={addons.length}
        orientation="horizontal"
        action={
          editing === "new"
            ? undefined
            : { onActionBtnClick: () => setEditing("new"), btnLabel: "Add", btnIcon: <PlusIcon /> }
        }
      />
      <CardContent className="flex flex-col gap-3">
        {editing === "new" && (
          <AddonForm
            defaultValues={{
              namePl: "",
              nameEn: "",
              price: "",
              isFree: false,
              descriptionPl: "",
              descriptionEn: "",
            }}
            submitLabel="Add add-on"
            onSubmit={createAddonAction}
            onDone={() => setEditing(null)}
          />
        )}

        {addons.length === 0 && editing !== "new" && (
          <EmptyState
            icon={<SparklesIcon />}
            title="No add-ons yet"
            description="Add the extras you offer, like a photo booth or confetti, with their prices."
          />
        )}

        {addons.length > 0 && (
          <ul className="divide-border flex flex-col divide-y">
            {addons.map((addon) =>
              editing === addon.id ? (
                <li key={addon.id} className="py-3">
                  <AddonForm
                    defaultValues={{
                      namePl: addon.namePl,
                      nameEn: addon.nameEn ?? "",
                      // a free add-on is saved as 0 – the form shows it as the checkbox
                      price: addon.price === 0 ? "" : addon.price.toString(),
                      isFree: addon.price === 0,
                      descriptionPl: addon.descriptionPl ?? "",
                      descriptionEn: addon.descriptionEn ?? "",
                    }}
                    submitLabel="Save changes"
                    onSubmit={(data) => updateAddonAction(addon.id, data)}
                    onDone={() => setEditing(null)}
                  />
                </li>
              ) : (
                <AddonRow
                  key={addon.id}
                  addon={addon}
                  isEn={isEn}
                  onEdit={() => setEditing(addon.id)}
                />
              ),
            )}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function AddonRow({
  addon,
  isEn,
  onEdit,
}: {
  addon: AddonItem;
  isEn: boolean;
  onEdit: () => void;
}) {
  const name = getAddonName(addon, isEn ? "en" : "pl");
  const description = (isEn && addon.descriptionEn) || addon.descriptionPl;

  return (
    <li className="flex items-start justify-between gap-4 py-3">
      <div className="flex flex-col gap-0.5">
        <p className="text-foreground">{name}</p>
        {description && <p className="text-muted-foreground text-sm">{description}</p>}
      </div>
      <div className="flex shrink-0 flex-row items-center gap-3">
        <p className="text-gold-light">{addon.price === 0 ? "Free" : `${addon.price} zł`}</p>
        <div className="flex flex-row gap-1">
          <Button variant="ghost" size="icon-sm" aria-label="Edit add-on" onClick={onEdit}>
            <PencilIcon />
          </Button>
          <DeleteAddonDialog addonId={addon.id} name={name} />
        </div>
      </div>
    </li>
  );
}

function DeleteAddonDialog({ addonId, name }: { addonId: string; name: string }) {
  const [isPending, startTransition] = useTransition();

  async function onDelete() {
    const response = await deleteAddonAction(addonId);
    toast.add({
      type: response.success ? "success" : "error",
      title: response.success ? response.message : "Add-on wasn't deleted",
      description: response.success ? undefined : response.message,
    });
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button variant="ghost" size="icon-sm" aria-label="Delete add-on">
            <Trash2Icon />
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogTitle>Delete “{name}”?</AlertDialogTitle>
        <AlertDialogDescription>
          It will disappear from your add-ons list. This can&apos;t be undone.
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction disabled={isPending} onClick={() => startTransition(onDelete)}>
            {isPending ? <Spinner /> : <Trash2Icon />}
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
