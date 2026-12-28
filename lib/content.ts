export type Stage = "waiting" | "stand" | "ready";

export type Repair = {
  id: number;
  owner: string;
  bike: string;
  job: string;
  due: string;
  stage: Stage;
};

export const stages: { id: Stage; name: string; action?: string }[] = [
  { id: "waiting", name: "Waiting", action: "Put on the stand" },
  { id: "stand", name: "On the stand", action: "Mark as ready" },
  { id: "ready", name: "Ready for pickup" },
];

export const repairs: Repair[] = [
  { id: 412, owner: "Priya", bike: "Blue touring bike", job: "Replace chain and cassette", due: "Today, 4 pm", stage: "waiting" },
  { id: 413, owner: "Tomas", bike: "Kids' 20-inch", job: "Fix rear puncture", due: "Today, 5 pm", stage: "waiting" },
  { id: 409, owner: "Lena", bike: "Steel commuter", job: "True front wheel", due: "Today, 1 pm", stage: "stand" },
  { id: 407, owner: "Sam", bike: "Cargo bike", job: "New brake pads", due: "Today, noon", stage: "ready" },
];

export const plans = [
  {
    name: "One stand",
    monthly: 19,
    summary: "For a mechanic working alone.",
    features: ["1 staff login", "Unlimited repairs", "Email updates to customers"],
  },
  {
    name: "Full workshop",
    monthly: 49,
    summary: "For shops with a counter and a team.",
    features: ["Up to 10 staff logins", "Unlimited repairs", "Text and email updates", "Parts list on every repair"],
  },
];

export const faqs = [
  { q: "Can I bring in my existing customer list?", a: "Yes. Upload a spreadsheet with names and phone numbers, check the preview, then confirm the import." },
  { q: "Do my customers need an app?", a: "No. They get a normal text or email with a link to their repair." },
  { q: "What happens if the shop internet drops?", a: "The board stays open and keeps your changes. They sync when the connection returns." },
  { q: "Can I cancel at any time?", a: "Yes. You can export your repairs and customers before you leave." },
];
