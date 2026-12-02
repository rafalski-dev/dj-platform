"use client";

import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { Card, CardContent, CardFooter } from "@/components/ui/shadcn/card";
import { BanIcon, Music2Icon } from "lucide-react";
import { toast } from "@/components/ui/shadcn/toast";
import { SongsList } from "./songsList";
import { SongPicker } from "./songPicker";
import { createSongAction, deleteSongAction, updateSongDedicationAction } from "@/actions/playlist";
import { SongMoment, SongType } from "../../../../../../generated";
import { startTransition, useOptimistic } from "react";
import { listSongReducer } from "@/lib/reducers";
import { useTranslations } from "next-intl";

export type songDataType = {
  artist: string | null;
  title: string;
  deezerId: string | null;
  thumbnailURL: string | null;
  youtubeURL: string | null;
};

export type songListItemType = {
  id: string;
  artist: string | null;
  title: string;
  type: SongType;
  moment: SongMoment | null;
  deezerId: string | null;
  thumbnailURL: string | null;
  youtubeURL: string | null;
  dedication: string | null;
};

type PlaylistType = {
  variant: SongType;
  title: string;
  fetchedSongs: songListItemType[];
  playlistId: string;
};

export function SongsCard({ variant, title, fetchedSongs, playlistId }: PlaylistType) {
  const t = useTranslations("Admin.Playlists.Details.toasts");
  const [optimisticList, dispatch] = useOptimistic(fetchedSongs, listSongReducer);

  function deleteSong(id: string) {
    startTransition(async () => {
      dispatch({ type: "delete", data: { id } });
      const response = await deleteSongAction(id, playlistId);
      if (!response.success) {
        toast.add({ type: "error", title: t("songNotRemoved"), description: response.message });
        return;
      }
      toast.add({ type: "success", title: t("songRemoved") });
    });
  }

  function saveDedication(id: string, dedication: string) {
    startTransition(async () => {
      dispatch({ type: "dedication", data: { id, dedication: dedication.trim() || null } });
      const response = await updateSongDedicationAction(id, playlistId, dedication);
      if (!response.success) {
        toast.add({
          type: "error",
          title: t("dedicationNotSaved"),
          description: response.message,
        });
        return;
      }
      toast.add({ type: "success", title: t("dedicationSaved") });
    });
  }

  function addSong(songData: songDataType) {
    const fullData = {
      ...songData,
      type: variant,
      moment: null,
      playlistId: playlistId,
    };

    startTransition(async () => {
      dispatch({ type: "add", data: { id: crypto.randomUUID(), dedication: null, ...fullData } });
      const response = await createSongAction(fullData);
      if (!response.success) {
        toast.add({ type: "error", title: t("songNotAdded"), description: response.message });
        return;
      }
      toast.add({ type: "success", title: t("songAdded") });
    });
  }

  return (
    <Card className="min-h-85 overflow-visible md:flex-1" size="md">
      <GeneralCardHeader
        title={title}
        icon={variant === SongType.MustPlay ? <Music2Icon /> : <BanIcon />}
        count={optimisticList.length}
      />
      <CardContent>
        <SongPicker addSong={addSong} />
      </CardContent>
      <CardFooter className="mx-(--card-spacing) border-t px-0">
        <SongsList
          songsList={optimisticList}
          onDeleteClick={deleteSong}
          onDedicationSave={saveDedication}
        />
      </CardFooter>
    </Card>
  );
}
