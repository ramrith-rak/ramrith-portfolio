import type { CaseStudyProject } from "@/lib/types";

export const project04: CaseStudyProject = {
  id: "04",
  tag: "UX/UI DESIGN",
  title: "NUAMO",
  description:
    "A self-initiated macOS menu bar utility and 5-locale launch website designed to hide private apps, notifications, and Desktop icons during screen sharing while keeping them visible to the presenter. Built through agentic engineering and tested in live daily calls.",
  type: "MACOS APP & WEB",
  featured: true,
  image: "/projects/04/hero.png",
  thumbnail: "/projects/04/web-hero.png",
  liveUrl: "https://nuamoapp.com",
  liveLabel: "Visit nuamoapp.com",
  role: "Sole UX/UI Designer & Product Builder",
  timeline: "Dec 2026 (v1.0-rc)",
  tools: ["Agentic Engineering", "SwiftUI / AppKit", "Astro", "Cloudflare Workers", "Figma"],
  sections: [
    {
      type: "text-group",
      heading: "Overview & Context",
      paragraphs: [
        "When presenting on macOS over Zoom, Google Meet, or LINE, I frequently share my entire screen so I can move freely between Figma, slides, browsers, and code. Doing that safely meant closing messaging apps, turning on Do Not Disturb, and hiding Desktop files before every call.",
        "I created Nuamo as a self-initiated macOS product to solve this workflow directly. As the sole UX/UI designer and product builder, I defined the interaction model, window states, bilingual Thai/English microcopy, and web conversion strategy, using agentic engineering to build and test working macOS and web builds.",
      ],
    },
    {
      type: "bullet-list",
      heading: "The Problem",
      items: [
        "Pre-call friction: Presenters have to manually quit LINE, Slack, and Messages before sharing, and forgetting one app leads to accidental leaks when switching windows.",
        "Single-window sharing breaks flow: Stopping and re-sharing each time you jump from slides to a browser slows down live demos.",
        "Existing privacy tools hide too much or too little: Do Not Disturb leaves open chat windows and Desktop files exposed, while screen-blur utilities block the presenter from reading or replying to urgent messages.",
        "Conference-room blind spot: One-way privacy works for remote calls, but plugging into a room projector or mirrored HDMI display exposes the presenter's own screen to people in the room.",
      ],
    },
    {
      type: "image",
      src: "/projects/04/competitor-analysis.svg",
      alt: "Competitive matrix comparing Nuamo against PliimPRO, Stealthly, Muzzle and macOS Focus, and Zoom/Meet Window Share",
      caption:
        "Competitive matrix synthesized from a 12-tool macOS audit (PliimPRO, Stealthly, Muzzle/Focus, Window Share, and adjacent presenter utilities).",
    },
    {
      type: "text-group",
      heading: "Target User & Journey Mapping",
      paragraphs: [
        "To keep the product focused on real meeting behavior rather than abstract features, I synthesized a proto-persona and mapped a five-stage screen-sharing journey (Before Call, Start Sharing, Mid-Call Interruption, Room Projector, and After Call).",
        "Mapping the emotional drop during mid-call interruptions clarified two core requirements: protection has to engage automatically without relying on memory, and the presenter still needs a way to read and reply to private messages during online calls.",
      ],
    },
    {
      type: "image",
      src: "/projects/04/persona.png",
      alt: "Persona of Beam, a senior product designer and frequent remote presenter on macOS",
      caption:
        "Persona synthesized from hybrid remote-presentation workflows on macOS.",
    },
    {
      type: "image",
      src: "/projects/04/user-journey.svg",
      alt: "Five-stage user journey map showing actions, emotional curve, pain points, and Nuamo solutions",
      caption:
        "Five-stage user journey map tracing where privacy breaks down during live demos and how each Nuamo capability responds.",
    },
    {
      type: "text-group",
      heading: "Information Architecture & User Flow",
      paragraphs: [
        "A menu bar utility should stay out of the way until needed. I organized the macOS app sitemap into four clear surfaces under the Menu Bar Status Item: a compact Popover for daily toggles, a 4-step Welcome Guide for first-launch permissions, a 4-tab Settings window, and the active Shield Overlay layer.",
        "I then mapped the end-to-end presenter user flow from first setup through live screen sharing, covering the user's decision between online calls (One-Way Mirror) and in-room projectors (Full Cover), as well as what happens after sharing ends.",
      ],
    },
    {
      type: "image",
      src: "/projects/04/information-architecture.svg",
      alt: "Information architecture of the Nuamo macOS app under the Menu Bar Status Item",
      caption:
        "macOS app information architecture separating daily menu bar controls from onboarding, settings, and live overlay surfaces.",
    },
    {
      type: "image",
      src: "/projects/04/user-flow.svg",
      alt: "Presenter user flow from first setup through live screen sharing and post-call return",
      caption:
        "Presenter user flow tracing user actions and decisions across online calls, in-room projectors, and post-call recovery.",
    },
    {
      type: "numbered-list",
      heading: "Key Design Decisions & Trade-offs",
      items: [
        {
          label: "One-Way Mirror vs. Full Cover with Hardware Mirror Guard",
          body: "Online calls use One-Way Mirror so viewers see an opaque cover while the presenter keeps working normally. For conference rooms, a one-click Full Cover mode hides both sides, with a hold-to-peek shortcut that automatically disables itself if hardware display mirroring is detected.",
        },
        {
          label: "Safe-Expiry 14-day trial",
          body: "Cutting off protection the second a trial expires could expose private windows mid-meeting. Nuamo keeps an active shield running until screen sharing ends, then asks for an offline Ed25519 license key before starting the next session.",
        },
        {
          label: "Trust-first onboarding and empty default app list",
          body: "Asking for macOS Screen Recording and Accessibility permissions without context causes drop-off. The Welcome Guide shows a side-by-side Full Cover vs. One-Way Mirror comparison, clarifies that processing stays 100% local, and starts with an empty Protected Apps list paired with installed-app suggestions instead of guessing on the user's behalf.",
        },
        {
          label: "Bilingual Thai/English copy and non-color-only states",
          body: "Every Menu Bar and Popover state uses distinct icon shapes alongside plain-language status copy in English and natural macOS-style Thai, avoiding color-only indicators and literal translations.",
        },
      ],
    },
    {
      type: "image-grid",
      heading: "Onboarding & Permission Trust Flow",
      images: [
        {
          src: "/projects/04/app-welcome.jpg",
          alt: "Nuamo Welcome Guide step 1 with TH/EN language switcher",
          caption:
            "Step 1: Introduces the Viewer vs. Presenter mental model with instant Thai/English switching.",
        },
        {
          src: "/projects/04/app-permissions.jpg",
          alt: "Nuamo permission onboarding comparing Full Cover and One-Way Mirror",
          caption:
            "Step 3: Explains why Screen Recording and Accessibility are requested and confirms 100% local processing.",
        },
      ],
    },
    {
      type: "image-grid",
      heading: "Daily Control & Configuration",
      images: [
        {
          src: "/projects/04/app-popover.jpg",
          alt: "Nuamo Menu Bar Popover in Armed state with mode switcher and protection toggles",
          caption:
            "Menu Bar Popover: Mode switcher, automatic detection toggle, and per-layer privacy controls.",
        },
        {
          src: "/projects/04/app-protected-apps.jpg",
          alt: "Nuamo Protected Apps settings with installed app suggestions and role presets",
          caption:
            "Protected Apps settings: Installed-app suggestions and role presets (Tech/Dev, PM/Design, Creator, Team).",
        },
      ],
    },
    {
      type: "image",
      src: "/projects/04/app-license.jpg",
      alt: "Nuamo offline Ed25519 license activation settings tab",
      caption:
        "License tab: 14-day full trial status and offline NUAMO-1 key activation verified locally with zero phone-home requests.",
    },
    {
      type: "numbered-list",
      heading: "Iterations from Live Dogfooding",
      items: [
        {
          label: "Detecting LINE's accessory call helper",
          body: "During real LINE screen-sharing calls, macOS reported capture activity under an accessory helper process (LineCall) rather than the main LINE app bundle. I updated the screen-share classifier and added unit tests so LINE calls trigger protection reliably without false positives.",
        },
        {
          label: "Accessibility permission hint legibility",
          body: "In early builds, the inline Accessibility warning inside the Menu Bar Popover used tiny secondary text that was easy to overlook. I increased the icon and text scale and added a direct action button to jump straight to System Settings.",
        },
        {
          label: "Visual brand consistency in Settings",
          body: "The About section initially displayed the monochrome menu bar template glyph on a colored square, which looked disconnected from the macOS app icon. Replacing it with the full mascot badge aligned Settings with the Welcome Guide and landing page.",
        },
      ],
    },
    {
      type: "divider",
    },
    {
      type: "text-group",
      heading: "Pre-Launch Web Strategy (nuamoapp.com)",
      paragraphs: [
        "While Apple Developer ID notarization was still pending, offering an unsigned .dmg download would trigger macOS Gatekeeper warnings ('Unidentified Developer') and hurt trust for a privacy utility.",
        "Instead, I built a Waitlist-first landing page in 5 locales (EN, TH, ZH, JA, KO) centered on an interactive Split-Screen One-Way Mirror Demo so visitors can test the dual-view concept directly in the browser before joining the waitlist.",
      ],
    },
    {
      type: "image",
      src: "/projects/04/web-hero.png",
      alt: "Nuamo landing page hero showing Your Screen vs Viewers See visual",
      caption:
        "nuamoapp.com hero: Side-by-side preview separating what the presenter sees from what viewers see.",
    },
    {
      type: "image-grid",
      heading: "Interactive Web Demo & Pricing",
      images: [
        {
          src: "/projects/04/web-demo.png",
          alt: "Interactive Split-Screen One-Way Mirror Demo on nuamoapp.com",
          caption:
            "Interactive Split-Screen Demo: Lets visitors trigger a simulated private chat alert and compare both screens.",
        },
        {
          src: "/projects/04/web-pricing.png",
          alt: "Nuamo Early Bird one-time pricing tiers on nuamoapp.com",
          caption:
            "One-time pricing tiers (Personal, Pro / Lifetime, Team Pack) with 14-day full trial and offline activation.",
        },
      ],
    },
    {
      type: "text-group",
      heading: "Status, Limitations & Next Steps",
      paragraphs: [
        "Nuamo is currently at v1.0-rc: the macOS app, offline Ed25519 licensing flow, Polar webhook issuance worker, and 5-locale waitlist website are built and verified locally. Public .dmg distribution and live checkout are intentionally held until Apple Developer ID signing and notarization are complete.",
        "Because the product has not launched publicly yet, this case study does not claim conversion or revenue numbers. Post-launch, the primary metrics I plan to track are onboarding permission completion rate, real-world screen-share detection accuracy across conferencing apps, and waitlist-to-trial conversion.",
      ],
    },
  ],
};
