
export type Page = 'home' | 'admissions' | 'contact' | 'staff' | 'student-voice' | 'post-detail' | 'calculator';

export type Language = 'ar' | 'fr';

export type UserRole = 'admin' | 'nadir' | 'teacher' | 'student';

export interface NavItem {
  id: Page;
  labelAr: string;
  labelFr: string;
}

export interface BlogPost {
  id: number;
  date: string;
  title: string;
  content: string;
  images: string[];
  category: string;
  status: 'approved' | 'pending';
  authorRole?: UserRole;
  authorName?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface StaffMember {
  name: string;
  role: string;
  image: string;
  category: 'administration' | 'pedagogique' | 'teacher';
  subject?: string;
}

export interface HeaderProps {
  activeTab: Page;
  setActiveTab: (page: Page) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export interface HomeProps {
  setPage: (page: Page) => void;
  language: Language;
  posts: BlogPost[];
  onPostClick: (post: BlogPost) => void;
  onImageClick: (src: string) => void;
}