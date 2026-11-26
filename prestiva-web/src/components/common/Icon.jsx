import {
  Compass, Ticket, BedDouble, Car, TrendingUp, Cpu, Layers, Handshake, MousePointerClick, Wallet, MapPin, Headset,
  Hotel, Bus, Plane, Landmark, ShieldCheck, Building2, Megaphone, Presentation, Target, Globe, LayoutDashboard, ChartLine,
  UserRound, Briefcase, PlaneLanding, Binoculars, TrainFront, Trophy, Shirt, Crown, Mic, Store, Footprints, Music, Medal,
  Mountain, Waves, Palmtree, Tent, Leaf, Map,
} from 'lucide-react';

/** Lets data files reference icons by name (e.g. icon: 'Compass') without importing all of Lucide. */
const ICONS = {
  Compass, Ticket, BedDouble, Car, TrendingUp, Cpu, Layers, Handshake, MousePointerClick, Wallet, MapPin, Headset,
  Hotel, Bus, Plane, Landmark, ShieldCheck, Building2, Megaphone, Presentation, Target, Globe, LayoutDashboard, ChartLine,
  UserRound, Briefcase, PlaneLanding, Binoculars, TrainFront, Trophy, Shirt, Crown, Mic, Store, Footprints, Music, Medal,
  Mountain, Waves, Palmtree, Tent, Leaf, Map,
};

export default function Icon({ name, ...props }) {
  const Cmp = ICONS[name] ?? Compass;
  return <Cmp aria-hidden="true" {...props} />;
}

export const CATEGORY_ICONS = {
  Sports: 'Trophy', Football: 'Trophy', Fashion: 'Shirt', 'Beauty pageants': 'Crown', Conferences: 'Mic',
  Exhibitions: 'Store', Marathons: 'Footprints', Entertainment: 'Music',
  Wildlife: 'Binoculars', Mountains: 'Mountain', Beaches: 'Waves', Cities: 'Building2',
  Safari: 'Binoculars', Cultural: 'Landmark', Adventure: 'Mountain', Beach: 'Palmtree', 'City tours': 'Building2', Excursions: 'Map',
};
