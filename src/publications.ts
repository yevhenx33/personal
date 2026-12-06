export const publications = [
  { title: "Just-In-Time Matching Engine", date: "2026", url: "/writing/just-in-time-matching-engine" },
  { title: "Credit Notes Protocol", date: "2026", url: "/writing/credit-notes-protocol", unlisted: true },
  { title: "PDLP: Perpetual Demand Lending Pool", date: "2025", url: "/writing/perpetual-demand-lending-pool" },
  { title: "Hedging IL with Uniswap V4 Hooks & Euler", date: "2025", url: "https://x.com/yevhenx/status/1877623802672058493" },
  { title: "Atomic Derivatives Protocol", date: "2024", url: "/writing/atomic-derivatives-protocol" },
  { title: "Hedgehog V2", date: "2023", url: "https://medium.com/@yevhenx/hedgehog-v2-fd3f958af97e" },
  { title: "Hedgehog LP Strategy", date: "2022", url: "https://medium.com/@yevhenx/hedgehog-lp-strategy-ae43f339beb7" },
  { title: "Hedging Uniswap V3 with Squeeth", date: "2022", url: "https://medium.com/@yevhenx/hedging-uniswap-v3-with-squeeth-c6c0a8fc5572" },
];

export const listedPublications = publications.filter(({ unlisted }) => !unlisted);
