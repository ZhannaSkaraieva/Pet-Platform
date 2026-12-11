import Link from "next/link";

import { EventsIcon } from "./components/icons/EventsIcon";
import { HomeFeedIccon } from "./components/icons/HomeFeedIcon";
import { MyPetsIcin } from "./components/icons/MyPetsIcon";
import { MapNearbyIcon } from "./components/icons/MapNearbyIcon";
import { CalendarIcon } from "./components/icons/CalendarIcIcon";
import { MessagesIcon } from "./components/icons/MessagesIcon";
import { NotificationsIcon } from "./components/icons/NotificationsIcon";
import {
  Bell,
  CalendarDays,
  HeartPulse,
  MapPin,
  PawPrint,
  Plus,
  Search,
  Settings,
  UserRound,
  Users,
} from "lucide-react";
import { TailWagIcon } from "./components/icons/TailWagIcon";

const navigation = [
  { label: "Home Feed", icon: HomeFeedIccon, href: "/home" },
  { label: "My Pets", icon: MyPetsIcin, href: "/pets" },
  { label: "Map & Nearby", icon: MapNearbyIcon, href: "/map" },
  { label: "Events", icon: EventsIcon, href: "/events" },
  { label: "Calendar", icon: CalendarIcon, href: "/calendar" },
  { label: "Messages", icon: MessagesIcon, href: "/messages" },
  { label: "Notifications", icon: NotificationsIcon, href: "/notifications" },
];

const features = [
  {
    title: "Health tracking",
    description: "Medical records and vaccinations",
    icon: HeartPulse,
  },
  {
    title: "Pet calendar",
    description: "Appointments and reminders",
    icon: CalendarDays,
  },
  {
    title: "Nearby places",
    description: "Find pet-friendly locations",
    icon: MapPin,
  },
  {
    title: "Community",
    description: "Connect with other pet owners",
    icon: Users,
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background text-on-background">
      {/* SIDEBAR */}
      <aside
        className="fixed left-0 top-0 z-40 hidden h-screen w-64
        flex-col border-r border-[#e5e2e3] bg-white md:flex"
      >
        <div className="flex items-center gap-3 p-8">
          <TailWagIcon />
          <span className="text-2xl font-semibold text-primary">TailWag</span>
        </div>

        <nav className="flex-1 space-y-2 px-4 pt-4">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-4 rounded-xl
                  px-4 py-3 text-[#434840] transition
                  hover:bg-[#f0edee] hover:text-[#334f2b]"
              >
                <Icon size={20} strokeWidth={1.7} />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Anonymous user profile */}
        <div className="border-t border-[#e5e2e3] p-5">
          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-xl p-2
              hover:bg-[#f6f3f4]"
          >
            <div
              className="flex h-10 w-10 items-center justify-center
              rounded-full bg-[#f0edee]"
            >
              <UserRound size={20} className="text-[#73796f]" />
            </div>

            <div className="flex-1">
              <p className="text-sm font-medium">My Account</p>
              <p className="text-xs text-[#73796f]">Account settings</p>
            </div>

            <Settings size={18} className="text-[#73796f]" />
          </Link>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="min-h-screen md:pl-64">
        {/* HEADER */}
        <header
          className="sticky top-0 z-30 flex h-[72px]
          items-center justify-between border-b border-[#e5e2e3]
          bg-white/90 px-5 backdrop-blur-xl md:px-10"
        >
          <div className="text-sm text-[#73796f]">
            Welcome to{" "}
            <span className="font-semibold text-[#334f2b]">TailWag</span>
          </div>

          <div className="flex items-center gap-4">
            <div
              className="hidden h-10 w-64 items-center gap-2
              rounded-full border border-[#e5e2e3] bg-[#f6f3f4]
              px-4 sm:flex"
            >
              <Search size={18} className="text-[#73796f]" />
              <input
                placeholder="Search TailWag..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <button
              aria-label="Notifications"
              className="relative rounded-full p-2 hover:bg-[#f0edee]"
            >
              <Bell size={21} />
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="mx-auto max-w-[1200px] px-5 py-12 md:px-10">
          {/* WELCOME */}
          <section className="mb-10">
            <p
              className="mb-3 text-sm font-medium uppercase
              tracking-[0.15em] text-[#496640]"
            >
              Your journey starts here
            </p>

            <h1
              className="mb-3 text-3xl font-semibold tracking-tight
              md:text-4xl"
            >
              Welcome to TailWag!
            </h1>

            <p className="max-w-xl text-base leading-7 text-[#73796f]">
              A special place for everything about your pets. Create your first
              pet profile and start building their story.
            </p>
          </section>

          {/* ADD FIRST PET */}
          <section className="mb-12">
            <Link
              href="/pets/new"
              className="group flex min-h-[340px] flex-col
                items-center justify-center rounded-3xl
                border border-dashed border-[#c3c8bd]
                bg-white px-6 py-12 text-center
                transition-all duration-300
                hover:border-[#334f2b] hover:bg-[#f8faf6]
                hover:shadow-[0_8px_24px_rgba(26,26,27,0.04)]"
            >
              <div
                className="mb-6 flex h-20 w-20 items-center
                justify-center rounded-full bg-[#f0edee]
                text-[#334f2b] transition-all duration-300
                group-hover:scale-110 group-hover:bg-[#caecbc]"
              >
                <Plus size={38} strokeWidth={1.5} />
              </div>

              <h2 className="mb-3 text-2xl font-semibold">
                Add your first pet
              </h2>

              <p
                className="mb-7 max-w-md text-sm leading-6
                text-[#73796f]"
              >
                Create a personal profile for your furry friend. Keep their
                health records, appointments, photos and important moments in
                one place.
              </p>

              <span
                className="inline-flex items-center gap-2
                rounded-lg bg-[#334f2b] px-7 py-3
                text-sm font-semibold text-white transition
                group-hover:bg-[#4a6741]"
              >
                <Plus size={18} />
                Add a pet
              </span>
            </Link>
          </section>

          {/* FEATURES */}
          <section>
            <div className="mb-6">
              <h2 className="text-xl font-semibold">
                Everything your pet needs
              </h2>
              <p className="mt-2 text-sm text-[#73796f]">
                Explore what you can do with TailWag.
              </p>
            </div>

            <div
              className="grid grid-cols-1 gap-4
              sm:grid-cols-2 lg:grid-cols-4"
            >
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-[#e5e2e3]
                      bg-white p-6 transition hover:shadow-sm"
                  >
                    <div
                      className="mb-5 flex h-11 w-11
                      items-center justify-center rounded-xl
                      bg-[#f0edee] text-[#334f2b]"
                    >
                      <Icon size={22} />
                    </div>

                    <h3 className="mb-2 font-semibold">{feature.title}</h3>

                    <p className="text-sm leading-6 text-[#73796f]">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* FOOTER */}
          <footer
            className="mt-16 border-t border-[#e5e2e3]
            py-6 text-center text-xs text-[#73796f]"
          >
            Made with love for pets. © TailWag
          </footer>
        </main>
      </div>
    </div>
  );
}
