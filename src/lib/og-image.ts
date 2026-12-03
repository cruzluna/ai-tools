import { Buffer } from "node:buffer"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import satori, { type SatoriOptions } from "satori"
import sharp from "sharp"
import {
  filterOptions,
  getRouteMeta,
  isVisibleForFilter,
  ogSampleNamesByFilter,
  tools,
  type FilterId,
} from "@/data/tools"

const OG_WIDTH = 1200
const OG_HEIGHT = 630
const FRAME_INSET = 44
const FRAME_WIDTH = OG_WIDTH - FRAME_INSET * 2
const FRAME_HEIGHT = OG_HEIGHT - FRAME_INSET * 2
const HEADER_HEIGHT = 68
const BODY_HEIGHT = FRAME_HEIGHT - HEADER_HEIGHT

const require = createRequire(import.meta.url)

let cachedFonts: SatoriOptions["fonts"] | null = null

function loadFonts(): SatoriOptions["fonts"] {
  if (cachedFonts) return cachedFonts

  const regularPath = require.resolve(
    "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff"
  )
  const mediumPath = require.resolve(
    "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff"
  )
  const semiboldPath = require.resolve(
    "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff"
  )

  cachedFonts = [
    {
      name: "IBM Plex Sans",
      data: readFileSync(regularPath),
      weight: 400,
      style: "normal",
    },
    {
      name: "IBM Plex Sans",
      data: readFileSync(mediumPath),
      weight: 500,
      style: "normal",
    },
    {
      name: "IBM Plex Sans",
      data: readFileSync(semiboldPath),
      weight: 600,
      style: "normal",
    },
  ]

  return cachedFonts
}

type SatoriElement = {
  type: string
  props: Record<string, unknown>
}

const el = (
  type: string,
  props: Record<string, unknown>,
  ...children: Array<SatoriElement | string | number | null | undefined | false>
): SatoriElement => {
  const flatChildren = children.filter(
    (child): child is SatoriElement | string | number =>
      child !== null && child !== undefined && child !== false
  )
  return {
    type,
    props: {
      ...props,
      ...(flatChildren.length === 1
        ? { children: flatChildren[0] }
        : flatChildren.length > 1
          ? { children: flatChildren }
          : {}),
    },
  }
}

const BONE_PATH =
  "M -29.1 -5.5 L 29.1 -5.5 A 7 7 0 1 1 38.6 0 A 7 7 0 1 1 29.1 5.5 L -29.1 5.5 A 7 7 0 1 1 -38.6 0 A 7 7 0 1 1 -29.1 -5.5 Z"

function buildCategoryGraphic(filter: Exclude<FilterId, "all">): SatoriElement {
  const svgProps = {
    width: 176,
    height: 176,
    viewBox: "0 0 120 120",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  }

  let graphic: SatoriElement

  switch (filter) {
    case "graveyard":
      graphic = el(
        "svg",
        svgProps,
        el("line", {
          x1: "60",
          y1: "8",
          x2: "60",
          y2: "18",
          stroke: "#27272a",
          strokeWidth: "1.5",
        }),
        el("line", {
          x1: "60",
          y1: "102",
          x2: "60",
          y2: "112",
          stroke: "#27272a",
          strokeWidth: "1.5",
        }),
        el("line", {
          x1: "8",
          y1: "60",
          x2: "18",
          y2: "60",
          stroke: "#27272a",
          strokeWidth: "1.5",
        }),
        el("line", {
          x1: "102",
          y1: "60",
          x2: "112",
          y2: "60",
          stroke: "#27272a",
          strokeWidth: "1.5",
        }),
        el(
          "g",
          { transform: "translate(60 60) rotate(45)" },
          el("path", {
            d: BONE_PATH,
            fill: "#09090b",
            stroke: "#e4e4e7",
            strokeWidth: "2.5",
            strokeLinejoin: "round",
          })
        ),
        el(
          "g",
          { transform: "translate(60 60) rotate(-45)" },
          el("path", {
            d: BONE_PATH,
            fill: "#09090b",
            stroke: "#fafafa",
            strokeWidth: "2.6",
            strokeLinejoin: "round",
          })
        )
      )
      break

    case "environment":
      graphic = el(
        "svg",
        svgProps,
        el("rect", {
          x: "16",
          y: "16",
          width: "88",
          height: "88",
          stroke: "#52525b",
          strokeWidth: "2",
        }),
        el("line", {
          x1: "60",
          y1: "16",
          x2: "60",
          y2: "104",
          stroke: "#3f3f46",
          strokeWidth: "2",
        }),
        el("line", {
          x1: "16",
          y1: "60",
          x2: "104",
          y2: "60",
          stroke: "#3f3f46",
          strokeWidth: "2",
        }),
        el("circle", { cx: "38", cy: "38", r: "6.5", fill: "#fafafa" }),
        el("circle", { cx: "82", cy: "38", r: "6.5", stroke: "#fafafa", strokeWidth: "2.2" }),
        el("circle", { cx: "82", cy: "82", r: "6.5", fill: "#fafafa" }),
        el("circle", { cx: "38", cy: "82", r: "4", fill: "#52525b" })
      )
      break

    case "sandboxes":
      graphic = el(
        "svg",
        svgProps,
        el("polygon", {
          points: "60,14 100,37 100,83 60,106 20,83 20,37",
          stroke: "#fafafa",
          strokeWidth: "2.4",
          strokeLinejoin: "miter",
        }),
        el("line", {
          x1: "60",
          y1: "60",
          x2: "60",
          y2: "106",
          stroke: "#52525b",
          strokeWidth: "2",
        }),
        el("line", {
          x1: "60",
          y1: "60",
          x2: "100",
          y2: "37",
          stroke: "#52525b",
          strokeWidth: "2",
        }),
        el("line", {
          x1: "60",
          y1: "60",
          x2: "20",
          y2: "37",
          stroke: "#52525b",
          strokeWidth: "2",
        }),
        el("polygon", {
          points: "60,40 77,50 77,70 60,80 43,70 43,50",
          stroke: "#a1a1aa",
          strokeWidth: "2",
          fill: "#09090b",
        }),
        el("circle", { cx: "60", cy: "60", r: "4", fill: "#fafafa" })
      )
      break

    case "cli-tui":
      graphic = el(
        "svg",
        svgProps,
        el("rect", {
          x: "14",
          y: "22",
          width: "92",
          height: "76",
          stroke: "#fafafa",
          strokeWidth: "2.4",
        }),
        el("line", {
          x1: "14",
          y1: "40",
          x2: "106",
          y2: "40",
          stroke: "#3f3f46",
          strokeWidth: "2",
        }),
        el("circle", { cx: "25", cy: "31", r: "2.2", fill: "#71717a" }),
        el("circle", { cx: "34", cy: "31", r: "2.2", fill: "#71717a" }),
        el("circle", { cx: "43", cy: "31", r: "2.2", fill: "#71717a" }),
        el("path", {
          d: "M 32 58 L 48 69 L 32 80",
          stroke: "#fafafa",
          strokeWidth: "3.2",
          strokeLinecap: "square",
          strokeLinejoin: "miter",
        }),
        el("line", {
          x1: "58",
          y1: "80",
          x2: "86",
          y2: "80",
          stroke: "#fafafa",
          strokeWidth: "3.2",
          strokeLinecap: "square",
        })
      )
      break

    case "agents-sdk":
      graphic = el(
        "svg",
        svgProps,
        el("line", {
          x1: "60",
          y1: "30",
          x2: "60",
          y2: "90",
          stroke: "#52525b",
          strokeWidth: "2",
        }),
        el("line", {
          x1: "30",
          y1: "60",
          x2: "90",
          y2: "60",
          stroke: "#52525b",
          strokeWidth: "2",
        }),
        el("rect", {
          x: "48",
          y: "48",
          width: "24",
          height: "24",
          fill: "#fafafa",
        }),
        el("rect", {
          x: "50",
          y: "14",
          width: "20",
          height: "20",
          fill: "#09090b",
          stroke: "#fafafa",
          strokeWidth: "2.2",
        }),
        el("rect", {
          x: "50",
          y: "86",
          width: "20",
          height: "20",
          fill: "#09090b",
          stroke: "#fafafa",
          strokeWidth: "2.2",
        }),
        el("rect", {
          x: "14",
          y: "50",
          width: "20",
          height: "20",
          fill: "#09090b",
          stroke: "#fafafa",
          strokeWidth: "2.2",
        }),
        el("rect", {
          x: "86",
          y: "50",
          width: "20",
          height: "20",
          fill: "#09090b",
          stroke: "#fafafa",
          strokeWidth: "2.2",
        })
      )
      break

    case "autonomous-agents":
      graphic = el(
        "svg",
        svgProps,
        el("circle", {
          cx: "60",
          cy: "60",
          r: "42",
          stroke: "#3f3f46",
          strokeWidth: "2",
          strokeDasharray: "6 6",
        }),
        el("circle", {
          cx: "60",
          cy: "60",
          r: "24",
          stroke: "#fafafa",
          strokeWidth: "2.2",
        }),
        el("circle", { cx: "60", cy: "60", r: "8", fill: "#fafafa" }),
        el("circle", { cx: "60", cy: "18", r: "5.5", fill: "#fafafa" }),
        el("circle", { cx: "96.4", cy: "81", r: "5.5", fill: "#09090b", stroke: "#fafafa", strokeWidth: "2.2" }),
        el("circle", { cx: "23.6", cy: "81", r: "5.5", fill: "#09090b", stroke: "#fafafa", strokeWidth: "2.2" })
      )
      break
  }

  return el(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "268px",
        height: "268px",
        backgroundColor: "#09090b",
        border: "1.5px solid #27272a",
      },
    },
    graphic
  )
}

function buildDefaultIndexPanel(): SatoriElement {
  const activeRows = filterOptions.filter(
    (option) => option.id !== "all" && option.id !== "graveyard"
  )
  const graveyardOption = filterOptions.find(
    (option) => option.id === "graveyard"
  )

  return el(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        width: "100%",
        border: "1.5px solid #27272a",
        backgroundColor: "#09090b",
      },
    },
    el(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "13px 20px",
          borderBottom: "1.5px solid #27272a",
          fontSize: "12px",
          fontWeight: 500,
          letterSpacing: "0.2em",
          color: "#71717a",
        },
      },
      el("span", {}, "CATEGORY"),
      el("span", {}, "LISTED")
    ),
    ...activeRows.map((row) =>
      el(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "14px 20px",
            borderBottom: "1px solid #18181b",
          },
        },
        el(
          "span",
          {
            style: {
              fontSize: "14px",
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: "#e4e4e7",
            },
          },
          row.label.toUpperCase()
        ),
        el(
          "span",
          {
            style: {
              fontSize: "15px",
              fontWeight: 600,
              color: "#fafafa",
            },
          },
          String(row.count).padStart(2, "0")
        )
      )
    ),
    graveyardOption
      ? el(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 20px",
              borderTop: "1.5px solid #27272a",
            },
          },
          el(
            "span",
            {
              style: {
                fontSize: "14px",
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: "#71717a",
              },
            },
            graveyardOption.label.toUpperCase()
          ),
          el(
            "span",
            {
              style: {
                fontSize: "15px",
                fontWeight: 500,
                color: "#71717a",
              },
            },
            String(graveyardOption.count).padStart(2, "0")
          )
        )
      : null
  )
}

function getSampleToolsLine(filter: Exclude<FilterId, "all">): string {
  const categoryTools = tools.filter((tool) => isVisibleForFilter(tool, filter))
  const totalCount = categoryTools.length
  const toolNameSet = new Set(categoryTools.map((tool) => tool.name))
  const preferred = (ogSampleNamesByFilter[filter] ?? []).filter((name) =>
    toolNameSet.has(name)
  )

  const selected =
    preferred.length > 0
      ? preferred.slice(0, 4)
      : categoryTools.slice(0, 4).map((tool) => tool.name)

  const remaining = totalCount - selected.length
  const suffix = remaining > 0 ? ` · +${remaining} more` : ""
  return `${selected.join(" · ")}${suffix}`
}

function buildOgTree(filter: FilterId): SatoriElement {
  const meta = getRouteMeta(filter)
  const isDefault = filter === "all"
  const rightColumnWidth = isDefault ? 388 : 356
  const leftColumnWidth = FRAME_WIDTH - rightColumnWidth
  const headlineSize = meta.ogTitle.length > 24 ? "50px" : "58px"

  const footerCaption = isDefault ? "cruzluna.dev" : getSampleToolsLine(filter)

  const footerLabel = isDefault
    ? "CURATED BY"
    : filter === "graveyard"
      ? "ARCHIVED"
      : "INCLUDES"

  return el(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: `${OG_WIDTH}px`,
        height: `${OG_HEIGHT}px`,
        backgroundColor: "#000000",
        fontFamily: "IBM Plex Sans",
        color: "#fafafa",
      },
    },
    el(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          width: `${FRAME_WIDTH}px`,
          height: `${FRAME_HEIGHT}px`,
          border: "1.5px solid #27272a",
        },
      },
      // Top header bar
      el(
        "div",
        {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: `${FRAME_WIDTH - 3}px`,
            height: `${HEADER_HEIGHT}px`,
            borderBottom: "1.5px solid #27272a",
          },
        },
        el(
          "span",
          {
            style: {
              marginLeft: "36px",
              fontSize: "15px",
              fontWeight: 500,
              letterSpacing: "0.24em",
              color: "#a1a1aa",
            },
          },
          meta.ogEyebrow
        ),
        el(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              marginRight: "36px",
              border: "1px solid #3f3f46",
              padding: "6px 14px",
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "0.18em",
              color: "#e4e4e7",
            },
          },
          meta.ogBadge
        )
      ),
      // Main two-column split
      el(
        "div",
        {
          style: {
            display: "flex",
            width: `${FRAME_WIDTH - 3}px`,
            height: `${BODY_HEIGHT - 3}px`,
          },
        },
        // Left copy column
        el(
          "div",
          {
            style: {
              display: "flex",
              width: `${leftColumnWidth - 2}px`,
              height: `${BODY_HEIGHT - 3}px`,
              borderRight: "1.5px solid #27272a",
            },
          },
          el(
            "div",
            {
              style: {
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                flex: 1,
                marginTop: "42px",
                marginBottom: "40px",
                marginLeft: "36px",
                marginRight: "40px",
              },
            },
            el(
              "div",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                },
              },
              el(
                "div",
                {
                  style: {
                    display: "flex",
                    fontSize: headlineSize,
                    fontWeight: 600,
                    lineHeight: 1.06,
                    letterSpacing: "-0.03em",
                    color: "#fafafa",
                  },
                },
                meta.ogTitle
              ),
              el(
                "div",
                {
                  style: {
                    display: "flex",
                    fontSize: "22px",
                    fontWeight: 400,
                    lineHeight: 1.45,
                    color: "#a1a1aa",
                    maxWidth: "460px",
                  },
                },
                meta.ogSubtitle
              )
            ),
            el(
              "div",
              {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  paddingTop: "18px",
                  borderTop: "1px solid #27272a",
                },
              },
              el(
                "span",
                {
                  style: {
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.22em",
                    color: "#71717a",
                  },
                },
                footerLabel
              ),
              el(
                "span",
                {
                  style: {
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "#d4d4d8",
                  },
                },
                footerCaption
              )
            )
          )
        ),
        // Right visual column
        el(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: `${rightColumnWidth - 1}px`,
              height: `${BODY_HEIGHT - 3}px`,
            },
          },
          el(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: isDefault ? "328px" : "268px",
              },
            },
            isDefault ? buildDefaultIndexPanel() : buildCategoryGraphic(filter)
          )
        )
      )
    )
  )
}

export async function renderOgImagePng(filter: FilterId): Promise<Uint8Array> {
  const tree = buildOgTree(filter)
  const svg = await satori(tree as never, {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: loadFonts(),
  })

  const pngBuffer = await sharp(Buffer.from(svg))
    .resize(OG_WIDTH, OG_HEIGHT)
    .png()
    .toBuffer()

  return new Uint8Array(pngBuffer)
}
