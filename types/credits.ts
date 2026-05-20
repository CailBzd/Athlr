export type CreditTransactionType =
  | "earned_activity"
  | "earned_challenge"
  | "earned_event"
  | "spent_event_creation"
  | "spent_event_join"
  | "purchased"
  | "refund"
  | "bonus";

export interface CreditTransaction {
  id: string;
  userId: string;
  type: CreditTransactionType;
  amount: number; // positive = earned, negative = spent
  balance: number; // balance after transaction
  description: string;
  referenceId?: string; // eventId, challengeId, etc.
  createdAt: Date;
}

export interface CreditPack {
  id: string;
  credits: number;
  price: number; // euros
  bonus?: number; // bonus credits
  popular?: boolean;
  stripePriceId: string;
}

export const CREDIT_PACKS: CreditPack[] = [
  { id: "pack_5", credits: 5, price: 2.99, stripePriceId: "price_5credits" },
  { id: "pack_15", credits: 15, price: 7.99, bonus: 2, popular: true, stripePriceId: "price_15credits" },
  { id: "pack_40", credits: 40, price: 17.99, bonus: 8, stripePriceId: "price_40credits" },
];
