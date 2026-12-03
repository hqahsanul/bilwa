export type ConfidenceDetailId = "know" | "total" | "records";

export type ConfidenceDetail = {
  id: ConfidenceDetailId;
  num: string;
  title: string;
  body: string;
};

export type ConfidenceReview = {
  quote: string;
  who: string;
};

export const CONFIDENCE_DETAILS: readonly ConfidenceDetail[] = [
  {
    id: "know",
    num: "01",
    title: "Know your piece",
    body: "Purity and weight are clearly shown for every coin, bar, gemstone or rudraksh.",
  },
  {
    id: "total",
    num: "02",
    title: "Understand your total",
    body: "See a clear price breakdown, with the final amount and any applicable charges, before you place your order.",
  },
  {
    id: "records",
    num: "03",
    title: "Keep your records",
    body: "Your order details and relevant documents are available in your account, whenever you need them.",
  },
];

/** Customer stories copy from Sri Bilwa-eComm brand pack. */
export const CONFIDENCE_REVIEWS: readonly ConfidenceReview[] = [
  {
    quote:
      "The piece felt exactly as promised — elegant, genuine and beautifully presented.",
    who: "Ananya R. · Collector",
  },
  {
    quote:
      "Pricing was clear, and the experience felt dependable from enquiry to delivery.",
    who: "Karthik M. · Family Purchase",
  },
  {
    quote: "A meaningful gift, presented with care and backed by trust.",
    who: "Meera S. · Gift Buyer",
  },
];
