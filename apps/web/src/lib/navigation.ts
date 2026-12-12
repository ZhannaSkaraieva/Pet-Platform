import { CalendarIcon } from "@/app/components/icons/CalendarIcon";
import { EventsIcon } from "@/app/components/icons/EventsIcon";
import { HomeFeedIcon } from "@/app/components/icons/HomeFeedIcon";
import { MapNearbyIcon } from "@/app/components/icons/MapNearbyIcon";
import { MessagesIcon } from "@/app/components/icons/MessagesIcon";
import { MyPetsIcon } from "@/app/components/icons/MyPetsIcon";
import { NotificationsIcon } from "@/app/components/icons/NotificationsIcon";

export const navigation = [
  { label: "Home Feed", icon: HomeFeedIcon, href: "/homefeed" },
  { label: "My Pets", icon: MyPetsIcon, href: "/mypets" },
  { label: "Map & Nearby", icon: MapNearbyIcon, href: "/mapnearby" },
  { label: "Events", icon: EventsIcon, href: "/events" },
  { label: "Calendar", icon: CalendarIcon, href: "/calendar" },
  { label: "Messages", icon: MessagesIcon, href: "/messages" },
  { label: "Notifications", icon: NotificationsIcon, href: "/notifications" },
];
