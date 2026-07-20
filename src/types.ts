export type WeddingTheme = "burgundy" | "emerald" | "minimalist";

export interface RSVPResponse {
  id: string;
  name: string;
  attendance: "yes" | "no" | "maybe";
  guestsCount: number;
  companionsName?: string;
  preferredDrinks: string[];
  dietaryRestrictions?: string;
  timestamp: string;
}

export interface GuestWish {
  id: string;
  author: string;
  message: string;
  timestamp: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  icon: string;
}
