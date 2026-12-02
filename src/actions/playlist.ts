"use server";

import { adminCheck, getSession } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { CreateSongSchema, createSongSchema, songDedicationSchema } from "@/validation/playlists";
import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import { PlaylistStatus } from "../../generated";

export async function createSongAction(songData: CreateSongSchema) {
  const t = await getTranslations("Admin.Playlists.Details.serverMessage");
  const session = await getSession();
  if (!session)
    return {
      success: false,
      status: "invalidAuth",
      message: t("noPermission"),
    };

  const schema = createSongSchema();
  const result = schema.safeParse(songData);

  if (!result.success) {
    return {
      success: false,
      status: "invalid",
      message: t("invalidSong"),
    };
  }

  try {
    if (session.user.role !== "Admin") {
      const playlist = await db.playlist.findFirst({
        where: {
          id: result.data.playlistId,
          event: { client: { userId: session.user.id } },
        },
        select: { id: true },
      });

      if (!playlist)
        return {
          success: false,
          status: "invalidAuth",
          message: t("noPermission"),
        };
    }

    const playlistStatus = await db.playlist.findFirst({
      where: { id: result.data.playlistId },
      select: { status: true },
    });

    if (playlistStatus?.status === PlaylistStatus.Locked) {
      return { success: false, status: "invalid", message: t("locked") };
    }

    await db.song.create({
      data: result.data,
    });
    revalidatePath("/[locale]/admin/playlists/[playlistId]", "page");
    revalidatePath("/[locale]/dashboard/playlists", "page");
    return { success: true, status: "success", message: t("songAdded") };
  } catch (error) {
    console.error(error);
    return { success: false, status: "error", message: t("unknown") };
  }
}

export async function deleteSongAction(songId: string, playlistId: string) {
  const t = await getTranslations("Admin.Playlists.Details.serverMessage");
  const session = await getSession();
  if (!session)
    return {
      success: false,
      status: "invalidAuth",
      message: t("noPermission"),
    };

  try {
    if (session.user.role !== "Admin") {
      const playlist = await db.playlist.findFirst({
        where: {
          id: playlistId,
          event: { client: { userId: session.user.id } },
        },
        select: { id: true },
      });

      if (!playlist)
        return {
          success: false,
          status: "invalidAuth",
          message: t("noPermission"),
        };
    }

    const playlistStatus = await db.playlist.findFirst({
      where: { id: playlistId },
      select: { status: true },
    });

    if (playlistStatus?.status === PlaylistStatus.Locked) {
      return { success: false, status: "invalid", message: t("locked") };
    }

    const song = await db.song.findFirst({ where: { id: songId, playlistId } });
    if (!song) {
      return { success: false, status: "error", message: t("songMissing") };
    }

    await db.song.delete({ where: { id: songId } });
    revalidatePath("/[locale]/admin/playlists/[playlistId]", "page");
    revalidatePath("/[locale]/dashboard/playlists", "page");
    return { success: true, status: "success", message: t("songRemoved") };
  } catch (error) {
    console.error(error);
    return { success: false, status: "error", message: t("unknown") };
  }
}

export async function updateSongDedicationAction(
  songId: string,
  playlistId: string,
  dedication: string,
) {
  const t = await getTranslations("Admin.Playlists.Details.serverMessage");
  const session = await getSession();
  if (!session)
    return {
      success: false,
      status: "invalidAuth",
      message: t("noPermission"),
    };

  const result = songDedicationSchema().safeParse(dedication);
  if (!result.success) {
    return {
      success: false,
      status: "invalid",
      message: t("dedicationTooLong"),
    };
  }

  try {
    if (session.user.role !== "Admin") {
      const playlist = await db.playlist.findFirst({
        where: {
          id: playlistId,
          event: { client: { userId: session.user.id } },
        },
        select: { id: true },
      });

      if (!playlist)
        return {
          success: false,
          status: "invalidAuth",
          message: t("noPermission"),
        };
    }

    const playlistStatus = await db.playlist.findFirst({
      where: { id: playlistId },
      select: { status: true },
    });

    if (playlistStatus?.status === PlaylistStatus.Locked) {
      return { success: false, status: "invalid", message: t("locked") };
    }

    const song = await db.song.findFirst({ where: { id: songId, playlistId } });
    if (!song) {
      return { success: false, status: "error", message: t("songMissing") };
    }

    await db.song.update({ where: { id: songId }, data: { dedication: result.data } });
    revalidatePath("/[locale]/admin/playlists/[playlistId]", "page");
    revalidatePath("/[locale]/dashboard/playlists", "page");
    return { success: true, status: "success", message: t("dedicationSaved") };
  } catch (error) {
    console.error(error);
    return { success: false, status: "error", message: t("unknown") };
  }
}

export async function togglePlaylistAction(playlistId: string) {
  const t = await getTranslations("Admin.Playlists.Details.serverMessage");
  await adminCheck();

  const playlistStatus = await db.playlist.findFirst({
    select: { status: true },
    where: { id: playlistId },
  });

  if (!playlistStatus) {
    return { success: false, status: "invalid", message: t("playlistMissing") };
  }

  try {
    if (playlistStatus.status === PlaylistStatus.Open) {
      await db.playlist.update({
        data: { status: PlaylistStatus.Locked },
        where: { id: playlistId },
      });
      revalidatePath("/[locale]/admin/playlists/[playlistId]", "page");
      revalidatePath("/[locale]/dashboard/playlists", "page");

      return { success: true, status: "success", message: t("switchedLocked") };
    }

    await db.playlist.update({
      data: { status: PlaylistStatus.Open },
      where: { id: playlistId },
    });
    revalidatePath("/[locale]/admin/playlists/[playlistId]", "page");
    revalidatePath("/[locale]/dashboard/playlists", "page");
    return { success: true, status: "success", message: t("switchedOpen") };
  } catch {
    return {
      success: false,
      status: "error",
      message: t("unknown"),
    };
  }
}
