export const appConfig = {
  brand: {
    name: "Aura: Looksmaxxing",
    shortName: "Aura",
    domain: "aura-looksmaxxing.com",
    appUrl: "https://app.aura-looksmaxxing.com",
    marketingUrl: "https://www.aura-looksmaxxing.com",
    supportEmail: "support@aura-looksmaxxing.com",
    /** The native app exists for Android only; there is no iOS app. */
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.elias.looksmaxxing",
  },

  seo: {
    defaultTitle: "Aura: Looksmaxxing – AI Face Analysis & Glow-Up Coach",
    defaultDescription: "Get your PSL score, try hairstyles, build a glow-up routine, and chat with your AI looksmaxxing coach.",
    ogImage: "/og-default.png",
    twitterHandle: "@looksmaxxingai",
  },

  theme: {
    primaryColor: "#000000",
    fontFamily: "Inter",
  },

  pricing: {
    plans: [
      { id: "aura_monthly", name: "Monthly", price: 9.99, credits: 100, interval: "monthly", rcProductId: "aura_monthly" },
      { id: "aura_yearly", name: "Yearly", price: 49.99, credits: 100, interval: "yearly", rcProductId: "aura_yearly" },
    ] as Array<{
      id: string;
      name: string;
      price: number;
      credits: number;
      interval: "monthly" | "yearly";
      rcProductId: string;
    }>,
    // The 30-Day Glow-Up Plan: one payment, no renewal. It unlocks every Pro
    // feature for `accessDays` (30 plan days plus a buffer to start late and
    // finish with the day-30 re-scan) and adds try-on credits. The plan itself
    // stays readable and downloadable afterwards.
    // `compareAtPrice` is the regular price shown struck through while the
    // offer runs; set it to null to show the plain price only.
    glowPlan: {
      id: "glow_30",
      rcProductId: "aura_glow_30",
      name: "30-Day Glow-Up Plan",
      price: 14.99,
      compareAtPrice: 29.99 as number | null,
      days: 30,
      accessDays: 40,
      credits: 30,
    },
    // Legacy one-off pack: no longer sold, but old purchases still arrive via
    // the RevenueCat webhook and existing top-up credits stay spendable.
    creditPacks: [] as Array<{
      id: string;
      name: string;
      credits: number;
      price: number;
      rcProductId: string;
    }>,
  },

  // Aura Pro: AI analyses are unlimited under a daily fair-use cap; only
  // generated images draw on the monthly credit allowance (100 credits).
  pro: {
    dailyAnalyses: 10,
    freeCoachMessages: 3,
  },

  credits: {
    signupBonus: 0,
    scan: 3,
    unlockScan: 3,
    toolReport: 5,
    haircutTryOn: 2,
    tryOn: 2,
  },

  aiModels: [] as Array<{
    id: string;
    name: string;
    provider: string;
    creditCost: number;
  }>,

  features: {
    hasCredits: true,
    hasSubscriptions: true,
    hasTopups: true,
    hasPseoAutomation: false,
  },

  pseo: {
    toolDescription: "AI looksmaxxing photo transformer",
    targetAudience: "people who want to improve their appearance with AI",
    promptTemplate: "config/pseo.prompt.txt",
  },
} as const;

export type AppConfig = typeof appConfig;

/**
 * The Google Play link, tagged with where it was clicked. Play Console reports
 * installs by `utm_source` / `utm_medium` from the `referrer` parameter.
 */
export function playStoreLink(medium: string) {
  const referrer = `utm_source=aura-web&utm_medium=${medium}`;
  return `${appConfig.brand.playStoreUrl}&referrer=${encodeURIComponent(referrer)}`;
}
