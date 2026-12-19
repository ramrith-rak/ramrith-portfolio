import type { CaseStudyProject } from "@/lib/types";

export const project04: CaseStudyProject = {
  id: "04",
  tag: "UX/UI DESIGN",
  title: "NUAMO",
  description:
    "A self-initiated macOS menu bar utility and bilingual (TH/EN) launch storefront designed to hide private apps, notifications, and Desktop icons during screen sharing while keeping them visible to the presenter. Built through agentic engineering, shipped to production at v1.0.0, and available at nuamoapp.com.",
  type: "MACOS APP & WEB",
  featured: true,
  image: "/projects/04/hero.png",
  thumbnail: "/projects/04/web-hero.png",
  liveUrl: "https://nuamoapp.com",
  liveLabel: "Visit nuamoapp.com",
  role: "Sole UX/UI Designer & Product Builder",
  timeline: "Dec 2026 (v1.0.0 Launched)",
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
        "To keep the product focused on real meeting behavior rather than abstract features, I synthesized a proto-persona and mapped a four-stage online screen-sharing journey (Prepare, Start Sharing, Keep Presenting, and Wrap Up). I treat an in-room mirrored projector as a separate scenario, not a step in the online journey.",
        "Treating mid-call anxiety as a design hypothesis clarified two core requirements: protection has to engage automatically without relying on memory, and the presenter still needs a way to read and reply to private messages during online calls.",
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
      alt: "Four-stage online demo journey with actions, hypothesized thoughts, a qualitative emotion curve, and design opportunities",
      caption:
        "Beam’s online demo from prep to wrap-up. Thoughts and emotions are experience-based hypotheses, not interview findings.",
    },
    {
      type: "text-group",
      heading: "Information Architecture & User Flow",
      paragraphs: [
        "A menu bar utility should stay out of the way until needed. The menu bar opens a popover for daily controls and links to four Settings tabs. The five-step Welcome Guide runs at first launch, while Shield Overlay appears in response to protection being activated, not as a navigation destination.",
        "The flow separates one-time setup from the repeat presentation loop and distinguishes what the presenter does from what Nuamo does. One-Way Mirror separates presenter and viewer views on online calls; Full Cover is the alternative for a mirrored projector.",
      ],
    },
    {
      type: "image",
      src: "/projects/04/information-architecture.svg",
      alt: "Nuamo information architecture showing first launch, menu bar navigation, Settings, and system-triggered overlays",
      caption:
        "macOS app information architecture separating daily menu bar controls from onboarding, settings, and live overlay surfaces.",
    },
    {
      type: "image",
      src: "/projects/04/user-flow.svg",
      alt: "Flowchart branching into One-Way Mirror and Full Cover before rejoining at active protection and the end of the share",
      caption:
        "The flowchart separates first-time setup from the repeat presentation loop and shows where both modes rejoin.",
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
          src: "/projects/04/app-welcome.webp",
          alt: "Nuamo Welcome Guide step 1 with an English language dropdown",
          caption:
            "Step 1: Introduces what viewers see and what the presenter can still use, with a language menu at the top.",
        },
        {
          src: "/projects/04/app-permissions.webp",
          alt: "Nuamo permission onboarding comparing Full Cover and One-Way Mirror",
          caption:
            "Step 4: Explains why Screen Recording and Accessibility are requested, after the optional Shield preview.",
        },
      ],
    },
    {
      type: "image-grid",
      heading: "Daily Control & Configuration",
      images: [
        {
          src: "/projects/04/app-popover.webp",
          alt: "Nuamo menu bar popover in Ready state with a mode switcher and protection toggles",
          caption:
            "Menu Bar Popover in Ready state: switch modes, enable automatic detection, or start Shield manually.",
        },
        {
          src: "/projects/04/app-protected-apps.webp",
          alt: "Nuamo Protected Apps settings with installed app suggestions and role presets",
          caption:
            "Protected Apps settings: Installed-app suggestions and role presets (Tech/Dev, PM/Design, Creator, Team).",
        },
      ],
    },
    {
      type: "image",
      src: "/projects/04/app-license.webp",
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
      heading: "Launch Web Strategy (nuamoapp.com)",
      paragraphs: [
        "Before notarization was complete, I ran a waitlist-first landing page centered on an interactive Split-Screen One-Way Mirror Demo so visitors could test the dual-view concept in the browser instead of encountering Gatekeeper warnings from an unsigned build.",
        "For the v1.0.0 public launch, I streamlined the storefront from 5 languages down to TH/EN to prevent stale-pricing drift and focus support on core users, added a dedicated support page, and integrated Stripe Hosted Checkout with PromptPay and cards (THB) for Thailand and cards (USD) internationally — keeping the 100% offline Ed25519 license key delivery intact.",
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
            "One-time Early Bird pricing tiers (Personal, Pro / Lifetime for up to 3 Macs, Team Pack for up to 5 Macs) with Stripe checkout, PromptPay support in Thailand, and offline activation.",
        },
      ],
    },
    {
      type: "text-group",
      heading: "Launch Status & Next Steps",
      paragraphs: [
        "Nuamo v1.0.0 is now live at nuamoapp.com with signed, notarized macOS builds, R2-hosted .dmg downloads, Sparkle auto-updates, Stripe Hosted Checkout (THB PromptPay/cards and USD cards), offline Ed25519 license key issuance, and a dedicated support page.",
        "Because the launch is recent, this case study does not yet claim conversion or revenue numbers. Moving forward, I am tracking onboarding permission completion, real-world screen-share detection accuracy across conferencing apps, and trial-to-paid conversion.",
      ],
    },
  ],
};
