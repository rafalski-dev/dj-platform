import { Thumbnail, ThumbnailFallback } from "@/components/shared/thumbnail";
import { ExternalLinkIcon, MessageSquareTextIcon, XIcon } from "lucide-react";
import { songListItemType } from "./songsCard";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/shadcn/button";
import { Textarea } from "@/components/ui/shadcn/textarea";
import { useState } from "react";
import { useTranslations } from "next-intl";

type SongsListItemProps = {
  songDetails: songListItemType;
  onDeleteClick?: (id: string) => void;
  onDedicationSave?: (id: string, dedication: string) => void;
  variant?: "default" | "highlighted";
};

export function SongsListItem({
  songDetails,
  onDeleteClick,
  onDedicationSave,
  variant = "default",
}: SongsListItemProps) {
  const { id, artist, title, thumbnailURL, deezerId, youtubeURL, dedication } = songDetails;
  const t = useTranslations("Admin.Playlists.Details.list");
  const isHighlighted = variant === "highlighted";
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(dedication ?? "");

  function startEditing() {
    setDraft(dedication ?? "");
    setIsEditing(true);
  }

  function saveDedication() {
    onDedicationSave?.(id, draft);
    setIsEditing(false);
  }

  const sourceLink = deezerId
    ? { href: `https://www.deezer.com/track/${deezerId}`, label: t("openOnDeezer") }
    : youtubeURL
      ? { href: youtubeURL, label: t("watchOnYoutube") }
      : null;

  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-md px-2 py-2 transition-colors",
        isHighlighted ? "bg-accent-foreground/8 px-3" : "hover:bg-accent-foreground/5",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {thumbnailURL ? (
            <Thumbnail
              src={thumbnailURL}
              alt={t("albumThumbnail")}
              sizes={isHighlighted ? "48px" : "40px"}
              className={isHighlighted ? "w-12" : "w-10"}
            />
          ) : (
            <ThumbnailFallback text={artist ?? title} className={isHighlighted ? "w-12" : "w-10"} />
          )}

          <div className="flex min-w-0 flex-col">
            <span
              className={cn(
                "text-gold-light truncate font-semibold",
                isHighlighted && "text-[15px]",
              )}
            >
              {artist ?? "-"}
            </span>
            <span
              className={cn(
                "text-muted-foreground truncate",
                isHighlighted ? "text-[13.5px]" : "text-[13px]",
              )}
            >
              {title}
            </span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {onDedicationSave && (
            <Button
              variant="outline"
              size="icon"
              className="size-9"
              aria-label={dedication ? t("editDedication") : t("addDedication")}
              title={dedication ? t("editDedication") : t("addDedication")}
              aria-expanded={isEditing}
              onClick={() => (isEditing ? setIsEditing(false) : startEditing())}
            >
              <MessageSquareTextIcon
                className={cn("size-4", dedication ? "text-primary" : "text-accent-foreground")}
              />
            </Button>
          )}
          {sourceLink && (
            <a
              href={sourceLink.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={sourceLink.label}
              title={sourceLink.label}
              className={cn(buttonVariants({ variant: "outline", size: "icon" }), "size-9")}
            >
              <ExternalLinkIcon className="text-accent-foreground size-4" />
            </a>
          )}
          {onDeleteClick && (
            <Button
              variant="outline"
              size="icon"
              className="size-9"
              aria-label={t("removeSong")}
              onClick={() => onDeleteClick(id)}
            >
              <XIcon className="text-accent-foreground size-4" />
            </Button>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="flex flex-col gap-2">
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={300}
            placeholder={t("dedicationPlaceholder")}
            aria-label={t("dedication")}
            autoFocus
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="xs" onClick={() => setIsEditing(false)}>
              {t("cancel")}
            </Button>
            <Button size="xs" onClick={saveDedication}>
              {t("save")}
            </Button>
          </div>
        </div>
      ) : (
        dedication && (
          <p
            className={cn(
              "text-muted-foreground border-primary/40 border-l-2 pl-3 text-[13px] italic",
              isHighlighted ? "ml-15" : "ml-13",
            )}
          >
            {dedication}
          </p>
        )
      )}
    </div>
  );
}
