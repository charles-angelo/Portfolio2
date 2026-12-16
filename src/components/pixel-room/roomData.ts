import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export const ROOM_WIDTH = 1344;
export const ROOM_HEIGHT = 756;

export type RoomSectionId =
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "contact"
  | "availability"
  | "bed";

export type RoomAmbiance = "sunset" | "rainy_night";

export interface Point2D {
  x: number;
  y: number;
}

export interface RoomHotspot {
  key: string;
  id: RoomSectionId;
  label: string;
  shortHint: string;
  badgeText: string;
  /** Optional external URL opened directly instead of a room modal */
  externalUrl?: string;
  /** Exact 1344x756 SVG polygon vertex string ("x1,y1 x2,y2 ...") */
  svgPoints: string;
  /** Anchor point for the floating SVG hover badge */
  badgeAnchor: Point2D;
}

export const ROOM_PALETTE = {
  outline: "#0d171c",
  sage: "#94a684",
  sageBright: "#b4c9a2",
  amber: "#f5b864",
  amberGlow: "#ffe29a",
  coral: "#e47b5d",
} as const;

/**
 * Exact traced silhouette of Charles seated in his ergonomic chair holding coffee.
 */
export const CHARLES_SVG_POINTS =
  "524,228 572,244 588,274 580,322 592,374 642,422 686,412 728,412 728,472 686,472 628,482 658,496 658,522 764,615 768,668 738,754 402,754 382,664 374,565 362,482 366,400 398,376 382,324 448,308 454,264 488,232";

export const CHARLES_SPEECH_ANCHOR: Point2D = { x: 524, y: 218 };

export const ROOM_HOTSPOTS: RoomHotspot[] = [
  {
    key: "bookshelf",
    id: "skills",
    label: "Retro Bookshelf & Console",
    shortHint: "Inspect Technical Skills",
    badgeText: "SKILLS",
    svgPoints: "0,98 138,108 138,482 118,488 86,496 66,522 36,526 20,552 0,576",
    badgeAnchor: { x: 74, y: 88 },
  },
  {
    key: "whiteboard",
    id: "experience",
    label: "Portfolio & Career Whiteboard",
    shortHint: "View Work Experience",
    badgeText: "CAREER",
    svgPoints: "162,126 424,145 424,362 162,366",
    badgeAnchor: { x: 293, y: 118 },
  },
  {
    key: "desk_phone",
    id: "contact",
    label: "Phone & Desk Dock",
    shortHint: "Email, GitHub & Socials",
    badgeText: "CONTACT",
    svgPoints:
      "152,502 195,485 195,442 214,390 250,390 264,435 280,448 318,446 364,454 356,566 356,704 216,752 152,716",
    badgeAnchor: { x: 256, y: 378 },
  },
  {
    key: "top_shelf",
    id: "about",
    label: "Handheld & Trophy Shelf",
    shortHint: "Read About & Summary",
    badgeText: "ABOUT",
    svgPoints:
      "464,114 510,114 518,126 546,126 548,116 602,116 606,148 668,148 668,184 688,186 688,198 675,206 450,206 450,186 468,178",
    badgeAnchor: { x: 568, y: 106 },
  },
  {
    key: "workstation",
    id: "projects",
    label: "Triple-Monitor Workstation",
    shortHint: "Explore Featured Projects",
    badgeText: "PROJECTS",
    svgPoints:
      "608,240 786,240 800,224 944,226 952,244 964,244 1106,262 1106,440 1072,430 1068,505 1035,548 1060,552 992,604 935,584 835,552 668,512 668,492 742,468 784,436 784,366 608,366",
    badgeAnchor: { x: 874, y: 212 },
  },
  {
    key: "window",
    id: "availability",
    label: "Sunset City Window",
    shortHint: "Availability & Ambiance",
    badgeText: "STATUS",
    svgPoints: "992,102 1234,74 1234,348 1108,348 1108,262 992,246",
    badgeAnchor: { x: 1114, y: 74 },
  },
  {
    key: "bed",
    id: "bed",
    label: "Cozy Bed & Beanbag",
    shortHint: "Quick Bio & Studio Mode",
    badgeText: "CHILL",
    svgPoints:
      "1242,312 1344,308 1344,754 1218,754 1218,668 1196,608 1094,615 1134,572 1184,512 1048,485 1052,448 1116,408 1182,386 1242,368",
    badgeAnchor: { x: 1235, y: 298 },
  },
  // Top pixel HUD icon buttons inside the workspace artwork
  {
    key: "hud_github",
    id: "contact",
    label: "GitHub Profile",
    shortHint: "Visit GitHub Profile",
    badgeText: "GITHUB",
    externalUrl: PORTFOLIO_PROFILE.githubUrl,
    svgPoints: "442,18 504,18 510,24 510,86 504,92 442,92 436,86 436,24",
    badgeAnchor: { x: 473, y: 122 },
  },
  {
    key: "hud_coffee",
    id: "about",
    label: "Coffee Break Bio",
    shortHint: "Read About Charles",
    badgeText: "ABOUT",
    svgPoints: "532,18 594,18 600,24 600,86 594,92 532,92 526,86 526,24",
    badgeAnchor: { x: 563, y: 122 },
  },
  {
    key: "hud_terminal",
    id: "skills",
    label: "Terminal Tech Stack",
    shortHint: "Inspect Technical Skills",
    badgeText: "STACK",
    svgPoints: "748,18 810,18 816,24 816,86 810,92 748,92 742,86 742,24",
    badgeAnchor: { x: 779, y: 122 },
  },
  {
    key: "hud_code",
    id: "projects",
    label: "Code Showcase",
    shortHint: "Explore Featured Projects",
    badgeText: "PROJECTS",
    svgPoints: "838,18 900,18 906,24 906,86 900,92 838,92 832,86 832,24",
    badgeAnchor: { x: 869, y: 122 },
  },
];
