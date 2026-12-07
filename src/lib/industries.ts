import type { DetailContent } from "@/components/detail/DetailPage";

// Industry pages. Features named here are ones Lion Switch lists on /features or
// the service pages, plus appointment reminder texts and the HIPAA/BAA program
// the owner confirmed. No statistics, no testimonials.

export type Industry = DetailContent & { slug: string; name: string; card: string };

const holidaysFaq = {
  question: "How do we set up holiday and after-hours greetings?",
  answer:
    "Tell us your dates on our holiday preferences form, or upload the schedule you already send out, and the Lion Switch team sets up your auto attendant for those days.",
};

const hipaaBadge = { label: "HIPAA-ready · We sign a BAA", href: "/hipaa" };

const related = {
  voice: { label: "Business Phone & Cloud PBX", href: "/services/voice", body: "Auto attendant, call routing, queues and number porting." },
  ucaas: { label: "Unified Communications", href: "/services/ucaas", body: "The ConnectUC app for calls, texts, chat and video on any device." },
  messaging: { label: "Business Messaging", href: "/services/messaging", body: "Business SMS and MMS, reminders, shared inboxes and virtual fax." },
  contactCenter: { label: "Contact Center", href: "/services/contact-center", body: "Queues, ring groups and real-time dashboards." },
  ai: { label: "AI & Analytics", href: "/services/ai-analytics", body: "Call summaries and sentiment, after every call ends." },
  integrations: { label: "Integrations", href: "/services/integrations", body: "Salesforce, HubSpot, Microsoft Teams, Zapier and an open API." },
  dashboard: { label: "Live Dashboard", href: "/live-dashboard", body: "See every call live, plus missed-call follow-ups." },
  switching: { label: "How Switching Works", href: "/switching", body: "What moving to Lion Switch looks like, step by step." },
  hipaa: { label: "HIPAA for Healthcare", href: "/hipaa", body: "We sign a BAA and run a documented HIPAA compliance program." },
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "medical",
    name: "Medical Practices",
    card: "Keep the front desk answering, route calls to the right team, and never lose track of a patient's callback.",
    eyebrow: "Industries · Medical",
    title: "Phone systems for medical practices",
    description:
      "Help patients reach the right person the first time, keep your front desk from getting buried, and follow up on every missed call.",
    badge: hipaaBadge,
    whoFor: ["Primary care", "Specialty practices", "Multi-location groups", "Urgent care", "Front desk teams", "Practice managers"],
    problems: [
      {
        problem: "Every patient lands on one ringing line, and the front desk can't keep up.",
        fix: "An auto attendant sends them to scheduling, billing, prescriptions or the nurse line.",
      },
      {
        problem: "A patient calls after hours with an urgent question and reaches nobody.",
        fix: "After-hours calls forward to your answering service or on-call provider.",
      },
      {
        problem: "A missed call turns into a patient who never gets called back.",
        fix: "Missed calls land on a callback list in the Live Dashboard, so someone follows up.",
      },
    ],
    callTree: {
      title: "How patients reach the right person",
      options: [
        { key: "1", label: "Appointments" },
        { key: "2", label: "Prescriptions" },
        { key: "3", label: "Billing" },
        { key: "4", label: "Nurse line" },
      ],
    },
    benefits: [
      { title: "Calls reach the right desk", body: "An auto attendant and call queues send patients to scheduling, billing or a nurse line instead of one ringing phone." },
      { title: "Fewer missed appointments", body: "Patients get a text reminder from your practice number before their visit. Reminders include only the date, time and office name — no medical details." },
      { title: "No missed callbacks", body: "The live dashboard shows missed calls and a follow-up list, so returning a patient's call doesn't depend on a sticky note." },
      { title: "Holiday and after-hours handled", body: "Send us your closing dates and the Lion Switch team sets your greetings, so patients always hear the right message." },
    ],
    features: [
      "Auto attendant and call routing",
      "Call queues and ring groups for the front desk",
      "Appointment reminder texts",
      "After-hours forwarding to an answering service or on-call provider",
      "Virtual fax for referrals and pharmacies",
      "Business SMS and MMS from your practice number",
      "Visual voicemail with transcription",
      "ConnectUC app for staff on the go",
      "Live dashboard with missed-call follow-ups",
      "Call recording",
      "We sign a Business Associate Agreement (BAA)",
    ],
    faq: [
      { question: "Can we keep our current phone numbers?", answer: "Yes. Lion Switch handles number porting for you, so your patients keep calling the number they already know." },
      { question: "Are reminder texts HIPAA-safe?", answer: "Reminders only include the date, time and your practice name — never a diagnosis or treatment details." },
      { question: "Do you sign a BAA?", answer: "Yes. Lion Switch signs a Business Associate Agreement (BAA) with healthcare customers. See our HIPAA page for details." },
      { question: "Can we still send and receive faxes?", answer: "Yes. Virtual fax lets you send and receive referrals and pharmacy faxes without a fax machine." },
      holidaysFaq,
    ],
    related: [related.hipaa, related.voice, related.messaging, related.dashboard, related.switching, related.contactCenter],
  },
  {
    slug: "dental",
    name: "Dental Practices",
    card: "Answer every new-patient call, text patients from your office number, and see missed calls before they become missed appointments.",
    eyebrow: "Industries · Dental",
    title: "Phone systems for dental practices",
    description:
      "Every unanswered call can be a lost appointment. Route calls cleanly, text patients from your office number, and see who still needs a call back.",
    badge: hipaaBadge,
    whoFor: ["General dentistry", "Orthodontics", "Pediatric dentistry", "Oral surgery", "Multi-location groups", "Front desk teams"],
    problems: [
      {
        problem: "The front desk is on another call, so a new patient hangs up and books somewhere else.",
        fix: "Calls roll to the next free person, and missed calls land on a callback list.",
      },
      {
        problem: "Patients forget their appointments and chairs sit empty.",
        fix: "Appointment reminder texts go out from your office number before every visit.",
      },
      {
        problem: "Patients fall behind on cleanings and checkups.",
        fix: "Recall and re-care texts remind them when it's time to book again.",
      },
    ],
    callTree: {
      title: "How patients reach the right person",
      options: [
        { key: "1", label: "New patients" },
        { key: "2", label: "Existing patients" },
        { key: "3", label: "Billing" },
      ],
    },
    benefits: [
      { title: "Fewer no-shows", body: "Patients get a text reminder from your office number before every visit, so fewer chairs sit empty." },
      { title: "Never lose a new patient", body: "Queues and ring groups make sure calls ring the right people, and missed calls land on a follow-up list." },
      { title: "Text from your office number", body: "Two-way texting from your practice number instead of staff cell phones." },
      { title: "A clear view of the day", body: "The live dashboard shows calls in progress, answered and missed calls, and who needs a callback." },
    ],
    features: [
      "Appointment reminder texts from your office number",
      "Recall and re-care reminder texts",
      "Two-way patient texting",
      "Auto attendant and call routing",
      "Call queues and ring groups",
      "Shared inboxes for patient texts",
      "Virtual fax",
      "After-hours and holiday greetings",
      "Visual voicemail with transcription",
      "Live dashboard with missed-call follow-ups",
      "Zero-touch provisioned desk phones",
      "We sign a Business Associate Agreement (BAA)",
    ],
    faq: [
      { question: "Can we keep our current phone numbers?", answer: "Yes. Lion Switch handles number porting for you, so your patients keep calling the number they already know." },
      { question: "Can you send appointment reminders?", answer: "Yes. Lion Switch sends reminder texts to your patients from your office number before their appointments. We'll set it up with you on your demo call." },
      { question: "Can our front desk text patients?", answer: "Yes. Two-way texting lets your team text patients from your practice number, and shared inboxes let several people handle the same conversations." },
      { question: "Do you sign a BAA?", answer: "Yes. Lion Switch signs a Business Associate Agreement (BAA) with healthcare customers. See our HIPAA page for details." },
      holidaysFaq,
    ],
    related: [related.hipaa, related.messaging, related.voice, related.dashboard, related.switching, related.integrations],
  },
  {
    slug: "skilled-nursing",
    name: "Skilled Nursing & Long-Term Care",
    card: "Reach the right unit, route families and admissions cleanly, and keep emergency calls tied to the right location.",
    eyebrow: "Industries · Skilled Nursing & Long-Term Care",
    title: "Phone systems for skilled nursing and long-term care",
    description:
      "Connect families, staff and admissions to the right unit or nurse station, with emergency calls tied to each phone's exact location.",
    badge: hipaaBadge,
    whoFor: ["Skilled nursing facilities", "Long-term care", "Assisted living", "Rehabilitation centers", "Nurse stations", "Administrators"],
    problems: [
      {
        problem: "Families can't reach the right unit and end up calling the front desk over and over.",
        fix: "Separate routing for families, admissions and each unit or nurse station.",
      },
      {
        problem: "Admissions calls get lost among everyday family and vendor calls.",
        fix: "A dedicated admissions line and queue, so referrals and new families reach the right person.",
      },
      {
        problem: "A 911 call from a large building needs to bring help to the right room.",
        fix: "E911 sends each phone's exact location with the call.",
      },
    ],
    callTree: {
      title: "How callers reach the right place",
      options: [
        { key: "1", label: "Admissions" },
        { key: "2", label: "Families / residents" },
        { key: "3", label: "Nursing units" },
        { key: "4", label: "Business office" },
      ],
    },
    benefits: [
      { title: "Calls reach the right unit", body: "An auto attendant, queues and ring groups route families and staff to the right floor, unit or department." },
      { title: "Emergency calls go to the right place", body: "E911 sends each phone's exact location in your building with the call." },
      { title: "See what's happening", body: "The live dashboard shows calls waiting, queues and missed calls across the facility." },
    ],
    features: [
      "Separate lines for families and admissions",
      "Call queues and ring groups for units and nurse stations",
      "E911 with each phone's exact location",
      "Text reminders for family visits, care conferences and appointments",
      "Auto attendant and call routing",
      "After-hours and holiday routing",
      "Conference room systems",
      "ConnectUC app for staff on the go",
      "Live dashboard with queues and missed calls",
      "We sign a Business Associate Agreement (BAA)",
    ],
    notes: [
      "We can also help you lower your internet and TV costs. We coordinate it with the providers for you; Lion Switch doesn't provide internet or TV service itself.",
    ],
    faq: [
      { question: "Can we keep our current phone numbers?", answer: "Yes. Lion Switch handles number porting for you, so residents' families keep calling the numbers they already know." },
      { question: "How are 911 calls handled in a large building?", answer: "E911 sends each phone's exact location with the call. Keep us updated when phones move so each phone's registered location stays correct." },
      { question: "Can we set up separate lines for admissions and families?", answer: "Yes. The auto attendant, queues and ring groups can send each type of caller to the right team." },
      { question: "Do you sign a BAA?", answer: "Yes. Lion Switch signs a Business Associate Agreement (BAA) with healthcare customers. See our HIPAA page for details." },
      holidaysFaq,
    ],
    related: [related.hipaa, related.voice, related.contactCenter, related.dashboard, related.switching, related.messaging],
  },
  {
    slug: "law",
    name: "Law Firms",
    card: "Answer every client call, reach attorneys wherever they are, and connect calls to the tools your firm runs on.",
    eyebrow: "Industries · Law Firms",
    title: "Phone systems for law firms",
    description:
      "Make sure every client and prospective client reaches the right person, whether your attorneys are in the office, in court or working from home.",
    whoFor: ["Solo practitioners", "Small and mid-size firms", "Intake teams", "Receptionists", "Attorneys on the go", "Office managers"],
    problems: [
      {
        problem: "A prospective client calls after hours, nobody answers, and they call the next firm.",
        fix: "After-hours intake routing and missed-call follow-up, so new matters don't slip away.",
      },
      {
        problem: "An attorney is in court and a client can't reach them.",
        fix: "The ConnectUC app rings attorneys on their cell phones, showing the firm's number, not their personal one.",
      },
      {
        problem: "New-client calls get mixed in with existing clients and billing questions.",
        fix: "A call tree and intake queue send each caller to the right person.",
      },
    ],
    callTree: {
      title: "How callers reach the right person",
      options: [
        { key: "1", label: "New clients" },
        { key: "2", label: "Existing clients" },
        { key: "3", label: "Billing" },
      ],
    },
    benefits: [
      { title: "Reach attorneys anywhere", body: "The ConnectUC app puts your office extension on a laptop or cell phone, with presence so staff know who's available." },
      { title: "Never miss an intake call", body: "Queues route new-client calls to your intake team, and missed calls land on a follow-up list in the live dashboard." },
      { title: "Calls connected to your tools", body: "Integrations with Salesforce, HubSpot, Microsoft Teams and Zapier, plus an open REST API." },
    ],
    features: [
      "Auto attendant and call routing",
      "Call queues for intake",
      "After-hours intake routing",
      "Consultation reminder texts",
      "ConnectUC app with presence and team messaging",
      "Microsoft Teams connector for external calls",
      "Video meetings and screen sharing",
      "Visual voicemail with transcription",
      "Call recording",
      "Virtual fax",
      "Optional AI call summaries after each call ends",
    ],
    notes: [
      "Call recording is available. If you record calls, you need to follow the consent laws that apply to you, such as telling callers the call is recorded or getting their consent.",
    ],
    faq: [
      { question: "Can we keep our current phone numbers?", answer: "Yes. Lion Switch handles number porting for you, so your clients keep calling the numbers they already know." },
      { question: "Can attorneys take calls from their cell phones?", answer: "Yes. The ConnectUC app lets attorneys make and take calls on the firm's lines from a cell phone or computer, so clients see the firm's number." },
      { question: "Does it work with Microsoft Teams?", answer: "Yes. The Microsoft Teams connector lets you make and receive external calls right inside Teams." },
      { question: "Can we record calls?", answer: "Yes. Call recording is available. You're responsible for following the recording consent laws that apply to your calls." },
      { question: "Are calls transcribed live?", answer: "No. If you add AI transcription, calls are transcribed and summarized after they end, never live." },
    ],
    related: [related.ucaas, related.integrations, related.ai, related.voice, related.switching, related.dashboard],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    card: "Agents on the go, texts from your business number, and calls connected to your CRM.",
    eyebrow: "Industries · Real Estate & Property Management",
    title: "Phone systems for real estate and property management",
    description:
      "Your agents and property managers live on their phones. Give them your business number on any device, text clients from it, route tenant emergencies after hours, and connect calls to your CRM.",
    whoFor: ["Brokerages", "Agent teams", "Property management", "Leasing offices", "Commercial real estate", "Mortgage and title"],
    problems: [
      {
        problem: "A tenant has an emergency at night and can't reach anyone.",
        fix: "An after-hours emergency maintenance line routed to whoever is on call.",
      },
      {
        problem: "A lead calls while the agent is at a showing.",
        fix: "Calls ring the agent's cell through the ConnectUC app, and missed calls land on a follow-up list.",
      },
      {
        problem: "Agents text clients from their personal cell phones.",
        fix: "Texts go out from your business number, so conversations stay with your company.",
      },
    ],
    callTree: {
      title: "How callers reach the right person",
      options: [
        { key: "1", label: "Leasing" },
        { key: "2", label: "Maintenance (after-hours emergencies)" },
        { key: "3", label: "Accounting" },
      ],
    },
    benefits: [
      { title: "One business number, any device", body: "Agents make and take calls and texts from your business number on their cell phones with the ConnectUC app." },
      { title: "Tenant emergencies handled", body: "A tenant line with after-hours emergency maintenance routing to whoever is on call." },
      { title: "Every lead followed up", body: "Missed calls land on a follow-up list in the live dashboard, so no lead slips through." },
      { title: "Connected to your CRM", body: "Integrations with Salesforce, HubSpot and Zapier keep calls and contacts in the tools you already use." },
    ],
    features: [
      "Tenant line with after-hours emergency maintenance routing",
      "Showing and appointment reminder texts",
      "ConnectUC app on iOS, Android, Windows, Mac and web",
      "Business SMS and MMS from your business number",
      "Shared inboxes for team texting",
      "Auto attendant and call routing",
      "Ring groups for agent teams",
      "Salesforce, HubSpot and Zapier integrations",
      "Visual voicemail with transcription",
      "Live dashboard with missed-call follow-ups",
    ],
    faq: [
      { question: "Can we keep our current phone numbers?", answer: "Yes. Lion Switch handles number porting for you, so your clients and tenants keep calling the numbers they already know." },
      { question: "Can tenants reach someone after hours for emergencies?", answer: "Yes. We set up an after-hours emergency maintenance option that rings whoever is on call." },
      { question: "Can agents text clients from the business number?", answer: "Yes. Business SMS and MMS let agents text from your business number instead of their personal cell numbers." },
      { question: "Does it connect to our CRM?", answer: "Lion Switch integrates with Salesforce, HubSpot and Zapier, and offers an open REST API for other tools." },
    ],
    related: [related.ucaas, related.messaging, related.integrations, related.dashboard, related.switching, related.voice],
  },
];

export function getIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}
