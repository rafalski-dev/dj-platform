"use client";

import { GeneralCardHeader } from "@/components/admin/shared/generalCardHeader";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { CakeIcon, HandHeartIcon, HeartIcon, PartyPopperIcon } from "lucide-react";
import { SongMoment, SongType } from "../../../../../../generated";
import { SongPicker } from "./songPicker";
import { SongsListItem } from "./songsListItem";
import { toast } from "@/components/ui/shadcn/toast";
import { createSongAction, deleteSongAction, updateSongDedicationAction } from "@/actions/playlist";
import { songDataType, songListItemType } from "./songsCard";
import { startTransition, useOptimistic } from "react";
import { listSongReducer } from "@/lib/reducers";
import { useTranslations } from "next-intl";

const highlightedMoments = [
  { moment: SongMoment.Welcoming, icon: <PartyPopperIcon /> },
  { moment: SongMoment.FirstDance, icon: <HeartIcon /> },
  { moment: SongMoment.CakePresentation, icon: <CakeIcon /> },
  { moment: SongMoment.ParentsDedication, icon: <HandHeartIcon /> },
];

type HighlightedMomentsProps = {
  songsList: songListItemType[];
  playlistId: string;
};

export function HighlightedMoments({ songsList, playlistId }: HighlightedMomentsProps) {
  const t = useTranslations("Admin.Playlists.Details.toasts");
  const tMoments = useTranslations("Admin.Playlists.Details.moments");
  const [optimisticList, dispatch] = useOptimistic(songsList, listSongReducer);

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

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {highlightedMoments.map(({ icon, moment }) => {
        const title = tMoments(moment);
        const song = optimisticList.find((el) => el.moment === moment);

        function addSong(songData: songDataType) {
          const fullData = {
            ...songData,
            type: SongType.HighlightedMoment,
            moment: moment,
            playlistId: playlistId,
          };

          startTransition(async () => {
            dispatch({
              type: "add",
              data: { id: crypto.randomUUID(), dedication: null, ...fullData },
            });

            const response = await createSongAction(fullData);
            if (!response.success) {
              toast.add({
                type: "error",
                title: t("songNotAdded"),
                description: response.message,
              });
              return;
            }
            toast.add({ type: "success", title: t("songAdded") });
          });
        }

        return (
          <Card key={title} className="overflow-visible">
            <GeneralCardHeader title={title} icon={icon} />
            <CardContent>
              {song ? (
                <SongsListItem
                  songDetails={song}
                  variant="highlighted"
                  onDeleteClick={deleteSong}
                  onDedicationSave={saveDedication}
                />
              ) : (
                <SongPicker addSong={addSong} />
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
