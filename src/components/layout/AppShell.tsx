import Link from "next/link";
import { SignInButton, UserButton } from "@clerk/nextjs";
import { APP_CONSTANTS } from "@/constants/app";
import { ROUTES } from "@/constants/routes";

const navigation = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.dashboard, label: "Dashboard" },
  { href: ROUTES.voiceChat, label: "Voice Chat" },
  { href: ROUTES.friendRooms, label: "Friend Rooms" },
  { href: ROUTES.leaderboard, label: "Leaderboard" },
  { href: ROUTES.profile, label: "Profile" },
  { href: ROUTES.settings, label: "Settings" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href={ROUTES.home} className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-600 text-sm font-semibold text-white">
              AB
            </div>
            <div>
              <p className="text-base font-semibold">{APP_CONSTANTS.appName}</p>
              <p className="text-sm text-slate-500">{APP_CONSTANTS.appDescription}</p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <nav className="hidden gap-4 text-sm font-medium text-slate-600 md:flex">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className="transition hover:text-sky-700">
                  {item.label}
                </Link>
              ))}
            </nav>

            <SignInButton mode="modal">
              <button className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700">
                Sign In
              </button>
            </SignInButton>

            <div className="flex items-center gap-3">
              <span className="hidden text-sm font-medium text-slate-600 md:inline">
                Welcome back
              </span>
              <UserButton />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-8">{children}</main>
    </div>
  );
}
