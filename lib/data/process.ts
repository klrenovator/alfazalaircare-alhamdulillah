export interface ProcessStep {
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Tell us what's happening",
    description:
      "Send a WhatsApp message or submit the quote form with your area, unit count and a short description. Photos help us prepare.",
  },
  {
    title: "Get a clear quotation",
    description:
      "We confirm the scope and a fixed price in writing before any work starts — or arrange a free site inspection for installations and bigger jobs.",
  },
  {
    title: "Pick a slot that suits you",
    description:
      "Same-day and next-day slots are usually available. We confirm the technician's arrival window and update you if traffic changes it.",
  },
  {
    title: "Work done, tested, and documented",
    description:
      "We test the unit with you, show you the readings, clean up and leave a service note. Our 12-month workmanship warranty applies.",
  },
];
