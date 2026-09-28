export const en = {
  brand: "Industrial Maintenance Network",
  welcomeTitle: "Keep every machine running.",
  welcomeBody: "Report breakdowns, get verified technicians nearby, and track every repair live.",
  continuePhone: "Continue with phone number",
  createAccount: "New here? Create account",
  greetingTech: "Good morning, Arjun",
  greetingFactory: "Good morning, Meera",
  todayJobs: "Today's jobs",
  activeRecent: "Active & recent jobs",
  seeAll: "See all",
  liveAlarm: "New job",
  appName: "IMN",
} as const;
export type TranslationKey = keyof typeof en;
export const t = (key: TranslationKey) => en[key];
