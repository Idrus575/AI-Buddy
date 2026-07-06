export const appConfig = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "AI Buddy",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  enableAuth: process.env.NEXT_PUBLIC_ENABLE_AUTH === "true",
  enableVoice: process.env.NEXT_PUBLIC_ENABLE_VOICE === "true",
  enableRealtime: process.env.NEXT_PUBLIC_ENABLE_REALTIME === "true",
};
