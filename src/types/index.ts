export interface CardConfig {
  variant: 'property' | 'product';
  media: string;
  content: PropertyContent | ProductContent;
  actions: CardAction[];
}

export interface PropertyContent {
  title: string;
  location: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
}

export interface ProductContent {
  title: string;
  brand: string;
  price: string;
  rating: number;
  reviews: number;
  inStock: boolean;
}

export interface CardAction {
  type: string;
  label: string;
  action: string;
}

export interface ModalField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  required: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
}

export interface ModalConfig {
  type: string;
  title: string;
  fields: ModalField[];
  actions: ModalAction[];
}

export interface ModalAction {
  type: string;
  label: string;
  variant: 'primary' | 'secondary';
}

export interface SectionData {
  component: string;
  data: any;
}

export interface PageConfig {
  title: string;
  sections: SectionData[];
}

