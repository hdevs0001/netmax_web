import { listPublished } from "@/lib/blog/queries";
import { publicQuery } from "@/lib/blog/schema";
import { handle, json } from "@/lib/server/http";

export const GET = (req: Request) =>
  handle(async () =>
    json(
      await listPublished(
        publicQuery.parse(Object.fromEntries(new URL(req.url).searchParams)),
      ),
    ),
  );
