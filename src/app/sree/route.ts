import { NextRequest } from "next/server";
import { vedimages, vedimage } from "../dashboard/photos.";
import { notFound } from "next/navigation";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("query");
  const filtercomments = query
    ? vedimages.filter((res) => res.photographer === query)!
    : vedimages.map((v) => v.photographer);
  return Response.json(filtercomments);
}
