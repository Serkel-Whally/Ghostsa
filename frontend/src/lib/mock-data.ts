/**
 * Fictional frontend fixtures for local UI testing.
 * Enable with NEXT_PUBLIC_USE_MOCK_DATA=true in frontend/.env.local.
 * These records never touch the backend or represent real providers, tips or outcomes.
 */
export type MockListing = {
  _id: string;
  slug: string;
  title: string;
  description: string;
  sport: string;
  eventName: string;
  eventAt?: string;
  type: "free" | "paid";
  priceMinor: number;
  currency: "GHS";
  providerId: { name: string };
  createdAt: string;
  status: "published" | "pending_review" | "draft";
};

export const MOCK_LISTINGS_STORAGE_KEY = "simple.mock.provider-listings";

export const mockListings: MockListing[] = [
  {
    _id: "mock-listing-001", slug: "weekend-football-preview", title: "Weekend football preview",
    description: "A sample football listing for checking cards, descriptions and the detail page. Includes a fictional match overview and editorial notes only. This is test content, not a prediction or a promise of a result.",
    sport: "Football", eventName: "Weekend league fixtures", eventAt: "2026-12-12T16:00:00.000Z",
    type: "free", priceMinor: 0, currency: "GHS", providerId: { name: "Northstar Picks" },
    createdAt: "2026-12-10T10:30:00.000Z", status: "published"
  },
  {
    _id: "mock-listing-002", slug: "court-side-basketball-notes", title: "Court-side basketball notes",
    description: "A fictional sample for testing longer listing copy, basketball category labels and guest browsing. Review how the layout handles multiple paragraphs and mobile widths. No sporting outcome is guaranteed.",
    sport: "Basketball", eventName: "National league showcase", eventAt: "2026-12-13T19:30:00.000Z",
    type: "paid", priceMinor: 2500, currency: "GHS", providerId: { name: "Baseline Studio" },
    createdAt: "2026-12-09T14:10:00.000Z", status: "published"
  },
  {
    _id: "mock-listing-003", slug: "tennis-matchday-brief", title: "Tennis matchday brief",
    description: "Sample tennis listing with a concise matchday brief. Use this record to test sport filters, search terms, price display and the listing detail route.",
    sport: "Tennis", eventName: "International tour", eventAt: "2026-12-14T11:00:00.000Z",
    type: "free", priceMinor: 0, currency: "GHS", providerId: { name: "Baseline Studio" },
    createdAt: "2026-12-08T09:15:00.000Z", status: "published"
  },
  {
    _id: "mock-listing-004", slug: "cricket-fixture-insights", title: "Cricket fixture insights",
    description: "A fictional cricket listing with a paid sample price. This is placeholder data for frontend testing only and does not contain verified analysis or betting advice.",
    sport: "Cricket", eventName: "Regional T20 series", eventAt: "2026-12-15T13:00:00.000Z",
    type: "paid", priceMinor: 4000, currency: "GHS", providerId: { name: "Wicket Lab" },
    createdAt: "2026-12-07T16:45:00.000Z", status: "published"
  },
  {
    _id: "mock-listing-005", slug: "football-tactics-notebook", title: "Football tactics notebook",
    description: "A second football sample so the explore page can be checked with repeated categories and varied titles.",
    sport: "Football", eventName: "Continental cup", eventAt: "2026-12-16T18:00:00.000Z",
    type: "paid", priceMinor: 1500, currency: "GHS", providerId: { name: "Northstar Picks" },
    createdAt: "2026-12-06T12:00:00.000Z", status: "published"
  },
  {
    _id: "mock-listing-006", slug: "provider-review-sample", title: "Provider review sample",
    description: "A pending moderation record used to test provider dashboard status badges. This listing should not appear in public explore results.",
    sport: "Other", eventName: "Sample event", type: "free", priceMinor: 0, currency: "GHS",
    providerId: { name: "Demo Provider" }, createdAt: "2026-12-11T08:00:00.000Z", status: "pending_review"
  }
];

export function getMockListing(slug: string): MockListing | null {
  return mockListings.find((item) => item.slug === slug && item.status === "published") ?? null;
}

export function getMockProviderListings(): MockListing[] {
  if (typeof window === "undefined") return mockListings.filter((item) => item.status !== "published");
  try {
    const saved = window.localStorage.getItem(MOCK_LISTINGS_STORAGE_KEY);
    const userItems = saved ? (JSON.parse(saved) as MockListing[]) : [];
    return [...userItems, ...mockListings.filter((item) => item.status !== "published")];
  } catch {
    return mockListings.filter((item) => item.status !== "published");
  }
}

export function saveMockProviderListing(item: MockListing): void {
  if (typeof window === "undefined") return;
  let current: MockListing[] = [];
  try {
    const saved = window.localStorage.getItem(MOCK_LISTINGS_STORAGE_KEY);
    current = saved ? (JSON.parse(saved) as MockListing[]) : [];
  } catch {
    current = [];
  }
  window.localStorage.setItem(MOCK_LISTINGS_STORAGE_KEY, JSON.stringify([item, ...current]));
}
