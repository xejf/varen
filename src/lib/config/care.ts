export const CARE_TOPICS = ["shipping", "returns", "contact", "faq", "privacy", "terms"] as const;
export type CareTopic = (typeof CARE_TOPICS)[number];
