"use client";

import { useState, useTransition } from "react";
import { useLocale } from "next-intl";
import { PackageIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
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
import { PackageForm } from "@/components/admin/sections/settings/packages/packageForm";
import { createPackageAction, deletePackageAction, updatePackageAction } from "@/actions/settings";
import type { PackageItem } from "@/data/packages";
import { getPackageTexts } from "@/lib/packages";

type PackagesListProps = { packages: PackageItem[] };

export function PackagesList({ packages }: PackagesListProps) {
  // one form open at a time – adding a new package or editing one
  const [editing, setEditing] = useState<"new" | string | null>(null);
  const locale = useLocale();

  return (
    <Card size="sm" className="w-full md:max-w-2/3">
      <GeneralCardHeader
        title="Packages"
        icon={<PackageIcon />}
        count={packages.length}
        orientation="horizontal"
        action={
          editing === "new"
            ? undefined
            : { onActionBtnClick: () => setEditing("new"), btnLabel: "Add", btnIcon: <PlusIcon /> }
        }
      />
      <CardContent className="flex flex-col gap-3">
        {editing === "new" && (
          <PackageForm
            defaultValues={{
              namePl: "",
              nameEn: "",
              descriptionPl: "",
              descriptionEn: "",
              featuresPl: "",
              featuresEn: "",
              isFeatured: false,
            }}
            submitLabel="Add package"
            onSubmit={createPackageAction}
            onDone={() => setEditing(null)}
          />
        )}

        {packages.length === 0 && editing !== "new" && (
          <EmptyState
            icon={<PackageIcon />}
            title="No packages yet"
            description="Without packages the landing page has no Offer section. Add at least one to show it."
          />
        )}

        {packages.length > 0 && (
          <ul className="divide-border flex flex-col divide-y">
            {packages.map((item) =>
              editing === item.id ? (
                <li key={item.id} className="py-3">
                  <PackageForm
                    defaultValues={{
                      namePl: item.namePl,
                      nameEn: item.nameEn ?? "",
                      descriptionPl: item.descriptionPl ?? "",
                      descriptionEn: item.descriptionEn ?? "",
                      // the list is saved as rows – the form shows one per line
                      featuresPl: item.featuresPl.join("\n"),
                      featuresEn: item.featuresEn.join("\n"),
                      isFeatured: item.isFeatured,
                    }}
                    submitLabel="Save changes"
                    onSubmit={(data) => updatePackageAction(item.id, data)}
                    onDone={() => setEditing(null)}
                  />
                </li>
              ) : (
                <PackageRow
                  key={item.id}
                  item={item}
                  locale={locale}
                  onEdit={() => setEditing(item.id)}
                />
              ),
            )}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

type PackageRowProps = {
  item: PackageItem;
  locale: string;
  onEdit: () => void;
};

function PackageRow({ item, locale, onEdit }: PackageRowProps) {
  const { name, description, features } = getPackageTexts(item, locale);

  return (
    <li className="flex items-start justify-between gap-4 py-3">
      <div className="flex flex-col gap-0.5">
        <div className="flex flex-row items-center gap-2">
          <p className="text-foreground">{name}</p>
          {item.isFeatured && (
            <span className="text-gold-light border-gold-light/30 rounded-md border px-1.5 text-xs">
              Most popular
            </span>
          )}
        </div>
        {description && <p className="text-muted-foreground text-sm">{description}</p>}
        <p className="text-subtle-foreground text-sm">
          {features.length} {features.length === 1 ? "item" : "items"} included
        </p>
      </div>
      <div className="flex shrink-0 flex-row gap-1">
        <Button variant="ghost" size="icon-sm" aria-label="Edit package" onClick={onEdit}>
          <PencilIcon />
        </Button>
        <DeletePackageDialog packageId={item.id} name={name} />
      </div>
    </li>
  );
}

function DeletePackageDialog({ packageId, name }: { packageId: string; name: string }) {
  const [isPending, startTransition] = useTransition();

  async function onDelete() {
    const response = await deletePackageAction(packageId);
    toast.add({
      type: response.success ? "success" : "error",
      title: response.success ? response.message : "Package wasn't deleted",
      description: response.success ? undefined : response.message,
    });
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button variant="ghost" size="icon-sm" aria-label="Delete package">
            <Trash2Icon />
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogTitle>Delete “{name}”?</AlertDialogTitle>
        <AlertDialogDescription>
          It will disappear from your packages and from the landing page. This can&apos;t be undone.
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
