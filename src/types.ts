export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  accentColor?: string;
  titleColor?: string;
  logoUrl?: string;
  liveUrl?: string;
  prototypeUrl?: string;
  tags: string[];
  role: string;
  duration?: string;
  team?: string;
  challenge?: string;
  challengeImageUrl?: string;
  challengeImageAspectRatio?: string;
  challengeImageScale?: number;
  squareImageUrl?: string;
  solution?: string[];
  process?: { step: string; title: string; description: string }[];
  processFlows?: string[][];
  features?: { title: string; description: string; imageUrl?: string; imageScale?: number; objectFit?: 'cover' | 'contain'; aspectRatio?: string }[];
  outcomes?: string[];
  screens?: string[];
  originalScreens?: string[];
  originalScreensAspectRatio?: string;
  originalScreensScale?: number;
  informationArchitecture?: {
    imageUrl: string;
    description?: string;
  };
  storyboarding?: {
    description: string;
    imageUrl?: string;
    items?: { title: string; description: string; imageUrl: string }[];
  };
  designSystem?: {
    colors: string[];
    fonts: string[];
    components: string[];
  };
  analysisSections?: { title: string; description: string; imageUrl: string }[];
}
