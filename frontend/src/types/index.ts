export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  role: 'gardener' | 'botanist' | 'admin';
  created_at: string;
}

export interface BoundingBox {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
}

export interface TreatmentPlan {
  immediate_actions: string[];
  organic_remedy: string;
  chemical_option: string;
  watering_adjustment: string;
  preventive_care: string[];
}

export interface RecoveryLogEntry {
  date: string;
  status: 'Diagnosed' | 'Treating' | 'Recovered' | 'Archived';
  photo_url?: string;
  notes: string;
}

export interface ScanResult {
  id: string;
  user_id: string;
  plant_name: string;
  disease_name: string;
  confidence: number;
  severity: 'Low' | 'Moderate' | 'High' | 'Critical';
  affected_area_percentage: number;
  bounding_boxes: BoundingBox[];
  image_url: string;
  annotated_image_url?: string;
  treatment_plan: TreatmentPlan;
  recovery_status: 'Diagnosed' | 'Treating' | 'Recovered' | 'Archived';
  recovery_log: RecoveryLogEntry[];
  notes?: string;
  created_at: string;
}

export interface Plant {
  id: string;
  name: string;
  scientific_name: string;
  category: 'Indoor' | 'Outdoor' | 'Vegetables' | 'Fruits' | 'Succulents';
  description: string;
  sunlight: string;
  watering: string;
  humidity: string;
  care_level: 'Easy' | 'Intermediate' | 'Expert';
  image_url: string;
  common_diseases: string[];
  created_at: string;
}

export interface Disease {
  id: string;
  name: string;
  scientific_name: string;
  affected_plants: string[];
  severity: 'Low' | 'Moderate' | 'High' | 'Critical';
  description: string;
  symptoms: string[];
  cause: string;
  treatment_organic: string[];
  treatment_chemical: string[];
  prevention: string[];
  image_url: string;
  created_at: string;
}

export interface CommunityComment {
  id: string;
  post_id: string;
  author_name: string;
  author_avatar?: string;
  content: string;
  created_at: string;
}

export interface CommunityPost {
  id: string;
  author_id: string;
  author_name: string;
  author_avatar?: string;
  title: string;
  content: string;
  plant_tag?: string;
  image_url?: string;
  upvotes: number;
  created_at: string;
  comments: CommunityComment[];
}

export interface AnalyticsOverview {
  metrics: {
    total_scans: number;
    health_rate_percentage: number;
    active_treatments: number;
    recovered_plants: number;
    avg_ai_confidence: number;
  };
  monthly_trends: { month: string; scans: number; recovered: number }[];
  disease_distribution: { name: string; count: number; color: string }[];
}
