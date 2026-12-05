export interface PropertyImage {
  url: string;
  caption: string;
  alt: string;
  category?: 'aerial' | 'road' | 'boundary' | 'surroundings' | 'layout' | 'entrance';
}

export interface PropertyLandmark {
  name: string;
  distance: string;
  type: string;
}

export interface PropertyCoordinates {
  lat: number;
  lng: number;
}

export interface PropertyHighlight {
  label: string;
  value: string;
  iconName: string;
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  location: string;
  areaName: string;
  price: number;
  priceFormatted: string;
  pricePerSqFt: number;
  pricePerSqFtFormatted: string;
  areaSqFt: number;
  plotDimensions: string;
  type: 'Residential' | 'Commercial';
  status: 'Available' | 'Reserved';
  isCornerPlot: boolean;
  roadWidth: string;
  facing: string;
  description: string;
  longDescription: string[];
  highlights: PropertyHighlight[];
  landmarks: PropertyLandmark[];
  coordinates: PropertyCoordinates;
  images: PropertyImage[];
  isSampleListing: boolean;
}

export interface FilterState {
  location: string;
  type: string;
  maxBudget: number;
  minArea: number;
  status: string;
  searchQuery: string;
}
