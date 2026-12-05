export type ProjectType = 'Commercial' | 'Commercial + Residential';

export type UnitCategory =
  | 'Commercial Shops'
  | 'Commercial Plots'
  | 'Residential Properties';

export interface ProjectImage {
  url: string;
  caption: string;
  alt: string;
  category: '3d-render' | '2d-plan' | 'elevation' | 'master-plan' | 'schedule';
  /** Use 'contain' for CAD/2D technical drawings so dimensions are never cropped */
  fit?: 'cover' | 'contain';
}

export interface ProjectVideo {
  url: string;
  title: string;
  poster?: string;
  description?: string;
}

export interface ProjectDocument {
  title: string;
  subtitle: string;
  url: string;
}

export interface ProjectUnit {
  id: string;
  title: string;
  category: UnitCategory;
  propertyType: string;
  area?: string;
  dimensions?: string;
  description: string;
  location: string;
  image: string;
  imageFit?: 'cover' | 'contain';
  price?: string;
  availability?: string;
}

export interface ProjectHighlight {
  label: string;
  value: string;
  iconName: string;
}

export interface VerifiedLandmark {
  name: string;
  context: string;
  type: 'highway' | 'road' | 'landmark' | 'locality';
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  projectType: ProjectType;
  availableCategories: UnitCategory[];
  location: string;
  shortDescription: string;
  overview: string[];
  heroImage: string;
  heroImageAlt: string;
  images: ProjectImage[];
  videos: ProjectVideo[];
  documents?: ProjectDocument[];
  highlights: ProjectHighlight[];
  verifiedLandmarks: VerifiedLandmark[];
  planNote: string;
  units: ProjectUnit[];
}
