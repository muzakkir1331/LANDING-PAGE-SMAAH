export type AppMode = 'parent' | 'teacher' | 'admin';

export interface DelimaUser {
  email: string;
  name: string;
  picture?: string;
  isAdmin: boolean;
  isDemo?: boolean;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  audience: 'all' | 'parent' | 'teacher';
  priority: 'normal' | 'important';
}

export interface SchoolProfile {
  name: string;
  shortName: string;
  arabicName: string;
  schoolCode: string;
  address: string;
  phone: string;
  fax: string;
  email: string;
  altEmail: string;
  blogUrl: string;
  motto: string;
  slogan: string;
  vision: string;
  mission: string;
  principalName: string;
  principalMessage: string;
}

export type CalendarCategory =
  | 'cuti'
  | 'asrama'
  | 'peperiksaan'
  | 'kokurikulum'
  | 'pentadbiran'
  | 'ladap';

export interface CalendarEvent {
  id: string;
  month: number; // 1-12
  dateLabel: string;
  title: string;
  sector: 'Pentadbiran' | 'Kurikulum' | 'HEM' | 'Kokurikulum' | 'Cuti Umum';
  category: CalendarCategory;
  audience: 'all' | 'parent' | 'teacher';
}

export type BuildingCategory = 'pentadbiran' | 'akademik' | 'asrama' | 'kemudahan';

export type BuildingShape = 'pitched' | 'courtyard' | 'dome' | 'court' | 'field' | 'gate';

export interface CampusBuilding {
  id: string;
  name: string;
  shortLabel: string;
  category: BuildingCategory;
  shape: BuildingShape;
  position: [number, number, number];
  size: [number, number, number];
  rotationY?: number;
  roofColor?: string;
  wallColor?: string;
  description: string;
  coordinator: string;
  notes?: string;
}

export interface PortalLink {
  id: string;
  name: string;
  shortCode: string;
  category: 'Pentadbiran & Data' | 'Kurikulum & PdPc' | 'HEM & Disiplin' | 'Kokurikulum & Sekolah';
  url: string;
  description: string;
  pic?: string;
  isPlaceholderUrl?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Unit Beruniform' | 'Aktiviti Sekolah' | 'Kehidupan Asrama' | 'Kampus';
  imageUrl: string;
  visible: boolean;
}

export interface SiteContentState {
  profile: SchoolProfile;
  announcements: AnnouncementItem[];
  calendarEvents: CalendarEvent[];
  buildings: CampusBuilding[];
  portals: PortalLink[];
  gallery: GalleryItem[];
  adminEmails: string[];
  lastUpdated: string;
}
