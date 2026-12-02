import { getSession } from "@/lib/auth-helpers";
import { db } from "@/lib/db";
import { NextRequest } from "next/server";

// a quote inside a field is written twice, so commas, quotes and line breaks in a dedication stay in one cell
function csvField(value: string | null) {
  return `"${(value ?? "").replaceAll('"', '""')}"`;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ playlistId: string }> },
) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "You have no permission to run this call." }, { status: 401 });
  }
  const { playlistId } = await params;

  try {
    if (session.user.role !== "Admin") {
      const playlist = await db.playlist.findFirst({
        where: { id: playlistId, event: { client: { userId: session.user.id } } },
      });

      if (!playlist)
        return Response.json(
          { error: "You have no permission to run this call." },
          { status: 403 },
        );
    }

    const songs = await db.song.findMany({
      select: { artist: true, title: true, type: true, moment: true, dedication: true },
      where: { playlistId },
    });
    const csv = songs
      .map((el) => {
        return `${[el.artist, el.title, el.type, el.moment, el.dedication].map(csvField).join(",")}\n`;
      })
      .join("");

    const formatedCSV = `ARTIST,TITLE,TYPE,MOMENT,DEDICATION\n${csv}`;

    return new Response(formatedCSV, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": 'attachment; filename="playlist.csv"',
      },
    });
  } catch {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
