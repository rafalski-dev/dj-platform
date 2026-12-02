"use client";

import { Tabs } from "@/components/shared/tabs";
import { UrlMethod } from "./urlMethod";
import { KeyboardIcon, LinkIcon } from "lucide-react";
import { SearchMethod } from "./searchMethod";
import { useState } from "react";
import { songDataType } from "./songsCard";
import { useTranslations } from "next-intl";

export function SongPicker({ addSong }: { addSong: (songData: songDataType) => void }) {
  const t = useTranslations("Admin.Playlists.Details.picker");
  const tabsData = [
    { label: t("tabUrl"), value: "link", icon: <LinkIcon /> },
    { label: t("tabSearch"), value: "search", icon: <KeyboardIcon /> },
  ];
  const [searchMethod, setSearchMethod] = useState(tabsData[0].value);

  return (
    <>
      <Tabs
        items={tabsData}
        defaultItem={tabsData[0].value}
        onTabChange={(value) => setSearchMethod(value)}
      />
      {searchMethod === "link" ? (
        <UrlMethod addSong={addSong} />
      ) : (
        <SearchMethod addSong={addSong} />
      )}
    </>
  );
}
