import type { APIRoute } from "astro"
import { allFilterIds, ogSlugByFilter, type FilterId } from "@/data/tools"
import { renderOgImagePng } from "@/lib/og-image"

export function getStaticPaths() {
  return allFilterIds.map((filter) => ({
    params: { slug: ogSlugByFilter[filter] },
    props: { filter },
  }))
}

export const GET: APIRoute = async ({ props }) => {
  const filter = (props as { filter?: FilterId }).filter ?? "all"
  const png = await renderOgImagePng(filter)

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  })
}
