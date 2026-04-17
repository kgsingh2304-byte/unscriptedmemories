export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  vision: string;
}

export interface ContactModalState {
  isOpen: boolean;
  formData: ContactFormData;
}

export type EventType =
  | "signature-surprise"
  | "curated-dining"
  | "atmospheric-event"
  | "choreography-entertainment"
  | "other";

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  "signature-surprise": "The Signature Surprise",
  "curated-dining": "Curated Dining Experience",
  "atmospheric-event": "Atmospheric Event",
  "choreography-entertainment": "Choreography & Entertainment",
  other: "Something Else Entirely",
};
