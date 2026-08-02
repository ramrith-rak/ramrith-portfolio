import type { CaseStudyProject } from "@/lib/types";

export const project02: CaseStudyProject = {
  id: "02",
  tag: "UX/UI DESIGN",
  title: "HRM — From Paper to Prototype",
  description:
    "A self-initiated HRM concept and functional prototype inspired by paper-based workflows at my workplace. Built through agentic engineering and evaluated in a one-month shadow pilot with four coworkers.",
  type: "WEB APP",
  featured: true,
  image: "/projects/02/hero.png",
  role: "Sole UX/UI Designer & Product Builder",
  timeline: "1 Month (Feb 2026 – Mar 2026)",
  tools: ["Agentic Engineering", "Next.js 16", "React 19", "MUI v7", "TypeScript", "PostgreSQL", "Prisma"],
  sections: [
    {
      type: "text-group",
      heading: "Overview & Context",
      paragraphs: [
        "HR tasks at my workplace were handled primarily through paper: employees signed physical attendance sheets, carried leave forms for approval, and kept expense receipts until they could file a claim.",
        "I created this self-initiated concept to explore what a clearer, more responsive HR workflow could look like. The result is a functional prototype, not an official company system or production rollout.",
      ],
    },
    {
      type: "bullet-list",
      heading: "The Problem",
      items: [
        "Attendance: Field personnel could not reliably sign in at the office before travelling to a client site, leaving working hours unrecorded.",
        "Leave: Paper requests moved between employees, supervisors, and HR, making it difficult to know where a request was stalled.",
        "Expenses: Employees paid out of pocket and kept physical receipts, but could not always prepare a reimbursement claim immediately.",
      ],
    },
    {
      type: "text-group",
      heading: "Research & Design Goal",
      paragraphs: [
        "I interviewed four programmers from my team about the workflows they experienced, then used the same group for a one-month shadow pilot. Their feedback helped me separate the moments of capturing information, requesting approval, and completing an HR action.",
        "The design goal was to make everyday employee actions easy to complete on responsive screens while making the status of each request visible. HR, Finance, and management workflows were treated as design hypotheses because those role owners did not participate in the trial.",
      ],
    },
    {
      type: "bullet-list",
      heading: "Design Response",
      items: [
        "Role-based progressive disclosure: Employee, approver, HR, Finance, and IT views expose the actions and information relevant to each role without putting every module on one dashboard.",
        "Flexible attendance: Employees can choose Office, WFH, or Offsite check-ins. Office check-ins use registered-location geofencing, while all server interactions normalize to Bangkok time to prevent date and shift errors.",
        "Draft-first expenses: Employees can capture a receipt and save it as a draft before deciding when they are ready to submit the reimbursement request.",
        "Thai-first responsive design: The interface accounts for Thai business terminology, Buddhist calendar dates, local currency formatting, and touch-friendly mobile interactions.",
      ],
    },
    {
      type: "text-group",
      heading: "Agentic Engineering Process",
      paragraphs: [
        "Rather than stopping at static mockups, I used agentic engineering to turn the defined flows into a functional prototype. I specified the user journeys, data relationships, interface states, permissions, and edge cases; the agent generated implementation changes that I reviewed and tested.",
        "This direct loop let me test interaction decisions against working records while the structure was still easy to change. The focus stayed on whether the workflow behaved correctly, not on how much code was generated.",
      ],
    },
    {
      type: "text-group",
      heading: "One-Month Shadow Pilot",
      paragraphs: [
        "Four programmers from my team used the prototype for real attendance, leave, and expense events over one month. They continued the official paper process in parallel, while I operated the prototype's approver role and collected feedback.",
        "This was a shadow pilot: it made the prototype realistic enough to evaluate employee workflows, but it did not replace the company's process or establish organization-wide adoption.",
      ],
    },
    {
      type: "numbered-list",
      heading: "Iterations from Feedback",
      items: [
        {
          label: "Expense drafts",
          body: "The first version assumed that recording an expense meant the employee was ready to submit it. Participants explained that they sometimes needed to save the receipt and return later, so I added a draft state that separates capture from submission. Follow-up feedback indicated that the revised flow fit their real behavior better.",
        },
        {
          label: "Automatic checkout",
          body: "To recover gracefully when someone forgot to check out, the system closes an open attendance session after 23:59. This is a safe default for correcting an incomplete record, not a penalty or a claim about employee behavior.",
        },
      ],
    },
    {
      type: "image-grid",
      heading: "Screenshots",
      images: [
        {
          src: "/projects/02/hero.png",
          alt: "HRM dashboard with role-adaptive views",
          caption: "Role-adaptive dashboard for employee attendance, requests, and events",
        },
        {
          src: "/projects/02/detail-1.png",
          alt: "HRM approvals and leave management screens",
          caption: "Approvals and leave workflows brought together in one digital flow",
        },
        {
          src: "/projects/02/expense-workflow.png",
          alt: "HRM expense entry and saved draft expenses",
          caption: "Expense workflow: capture a claim, save it as a draft, and review multiple entries before submission",
        },
        {
          src: "/projects/02/leave-workflow.png",
          alt: "HRM leave request form and leave history",
          caption: "Leave request flow: select a leave type, review available days, and track request history",
        },
      ],
    },
    {
      type: "text-group",
      heading: "Outcomes, Limitations & Next Steps",
      paragraphs: [
        "The shadow pilot produced qualitative feedback and helped validate the employee-facing flows, especially the separation between saving an expense and submitting it. It did not measure organization-wide time savings, reimbursement speed, or policy compliance.",
        "The next validation round should include HR, Finance, and managers as role owners. I would also measure approval turnaround, exception handling, and the accuracy of attendance and reimbursement records before considering a production rollout.",
      ],
    },
  ],
};
