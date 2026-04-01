export interface Service {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  icon: string;
  category: 'architecture' | 'intelligence' | 'execution';
  features: string[];
  created_at: string;
  updated_at: string;
}

export interface Offer {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  target_audience: string;
  deliverables: string[];
  expected_results: string[];
  price_range: string;
  duration: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  problem: string;
  intervention: string;
  result: string;
  metrics: {
    label: string;
    value: string;
  }[];
  technologies: string[];
  image_url?: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Training {
  id: string;
  slug: string;
  title: string;
  category: 'data-analysis' | 'meal' | 'office-tools' | 'ai';
  description: string;
  objectives: string[];
  target_audience: string;
  duration: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  practical_outcomes: string[];
  price: string;
  next_session?: string;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  content: string;
  rating: number;
  image_url?: string;
  featured: boolean;
  created_at: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  need: string;
  budget?: string;
  source: 'contact' | 'quote' | 'training' | 'service' | 'offer';
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Settings {
  id: string;
  key: string;
  value: any;
  updated_at: string;
}
