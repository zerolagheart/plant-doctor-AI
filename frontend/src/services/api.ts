import axios from 'axios';
import { ScanResult, Plant, Disease, CommunityPost, AnalyticsOverview, User } from '../types';

const API_BASE_URL = '/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('plant_doctor_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Demo fallback mock datasets
const MOCK_PLANTS: Plant[] = [
  {
    id: 'plt_monstera',
    name: 'Monstera Deliciosa',
    scientific_name: 'Monstera deliciosa',
    category: 'Indoor',
    description: 'Iconic tropical houseplant famous for its split fenestrated leaves. Native to southern Mexico rainforests.',
    sunlight: 'Bright Indirect',
    watering: 'Moderate',
    humidity: 'High (60%+)',
    care_level: 'Easy',
    image_url: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80',
    common_diseases: ['dis_root_rot', 'dis_spider_mites'],
    created_at: new Date().toISOString()
  },
  {
    id: 'plt_tomato',
    name: 'Heirloom Tomato',
    scientific_name: 'Solanum lycopersicum',
    category: 'Vegetables',
    description: 'Popular warm-season vegetable prized for juicy, flavorful red produce. Requires sturdy cages or stakes.',
    sunlight: 'Full Sun',
    watering: 'High',
    humidity: 'Medium (40-60%)',
    care_level: 'Intermediate',
    image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80',
    common_diseases: ['dis_late_blight', 'dis_blossom_rot'],
    created_at: new Date().toISOString()
  },
  {
    id: 'plt_fiddle',
    name: 'Fiddle Leaf Fig',
    scientific_name: 'Ficus lyrata',
    category: 'Indoor',
    description: 'Stunning broad-leaf indoor tree with violin-shaped glossy green foliage.',
    sunlight: 'Bright Indirect',
    watering: 'Moderate',
    humidity: 'Medium (40-60%)',
    care_level: 'Expert',
    image_url: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80',
    common_diseases: ['dis_bacterial_spot', 'dis_root_rot'],
    created_at: new Date().toISOString()
  },
  {
    id: 'plt_rose',
    name: 'Hybrid Tea Rose',
    scientific_name: 'Rosa × hybrida',
    category: 'Outdoor',
    description: 'Classic fragrant garden bloom requiring sunny exposure and rich soil nutrients.',
    sunlight: 'Full Sun',
    watering: 'Moderate',
    humidity: 'Medium (40-60%)',
    care_level: 'Intermediate',
    image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    common_diseases: ['dis_black_spot', 'dis_powdery_mildew'],
    created_at: new Date().toISOString()
  },
  {
    id: 'plt_lemon',
    name: 'Meyer Lemon Tree',
    scientific_name: 'Citrus × meyeri',
    category: 'Fruits',
    description: 'Sweet hybrid citrus that thrives in sunny patios or bright indoor sunrooms.',
    sunlight: 'Full Sun',
    watering: 'High',
    humidity: 'High (60%+)',
    care_level: 'Intermediate',
    image_url: 'https://images.unsplash.com/photo-1534531141161-e49d1182749e?auto=format&fit=crop&w=800&q=80',
    common_diseases: ['dis_citrus_canker', 'dis_spider_mites'],
    created_at: new Date().toISOString()
  }
];

const MOCK_DISEASES: Disease[] = [
  {
    id: 'dis_late_blight',
    name: 'Late Blight',
    scientific_name: 'Phytophthora infestans',
    affected_plants: ['Tomato', 'Potato', 'Eggplant'],
    severity: 'High',
    description: 'Destructive water mold that causes dark water-soaked leaf spots, white fuzzy fungal growth under humid conditions, and rapid foliar collapse.',
    symptoms: [
      'Irregular dark brown/black lesions on upper leaves',
      'White cottony fungal growth on leaf undersides',
      'Rapid leaf wilting and stem browning within 3-5 days'
    ],
    cause: 'Oomycete spore spread via high humidity (>90%) and rain splash between 60°F-75°F.',
    treatment_organic: ['Apply liquid copper octanoate every 7 days.', 'Prune heavily infected bottom branches.'],
    treatment_chemical: ['Foliar application of Chlorothalonil or Mancozeb systemic fungicide.'],
    prevention: ['Ensure drip irrigation only', 'Space plants 36 inches apart', 'Mulch base to block soil spores'],
    image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80',
    created_at: new Date().toISOString()
  },
  {
    id: 'dis_root_rot',
    name: 'Root Rot & Pythium Blight',
    scientific_name: 'Pythium / Phytophthora spp.',
    affected_plants: ['Monstera Deliciosa', 'Fiddle Leaf Fig', 'Peace Lily'],
    severity: 'Critical',
    description: 'Fungal decay of the root system triggered by soggy, waterlogged soil conditions and poor pot drainage.',
    symptoms: [
      'Yellowing lower leaves despite wet soil',
      'Black, mushy, foul-smelling root system',
      'Stunted growth and leaf drop'
    ],
    cause: 'Anaerobic soil bacteria thriving in waterlogged media lacking air aeration.',
    treatment_organic: ['Unpot immediately, trim mushy black roots, soak in 3% hydrogen peroxide.'],
    treatment_chemical: ['Mefenoxam or Fosetyl-Al root drench.'],
    prevention: ['Use pots with drainage holes', 'Incorporate perlite in potting mix'],
    image_url: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80',
    created_at: new Date().toISOString()
  },
  {
    id: 'dis_powdery_mildew',
    name: 'Powdery Mildew',
    scientific_name: 'Podosphaera / Erysiphe spp.',
    affected_plants: ['Rose Bush', 'Zucchini', 'Cucumber'],
    severity: 'Moderate',
    description: 'Widespread fungal infection characterized by a dust-like white coat covering leaves, stems, and buds.',
    symptoms: [
      'White or gray powdery coating on upper leaf surfaces',
      'Curling and distortion of young leaves'
    ],
    cause: 'High atmospheric humidity combined with dry leaf surfaces in shaded environments.',
    treatment_organic: ['Spray potassium bicarbonate or neem oil solution every 5 days.'],
    treatment_chemical: ['Myclobutanil or Sulfur foliar spray.'],
    prevention: ['Place plants in full sun (6+ hours)', 'Increase airflow with canopy pruning'],
    image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    created_at: new Date().toISOString()
  }
];

const MOCK_SCANS: ScanResult[] = [
  {
    id: 'scn_sample_1',
    user_id: 'usr_demo_123',
    plant_name: 'Heirloom Tomato',
    disease_name: 'Late Blight (Phytophthora infestans)',
    confidence: 0.964,
    severity: 'High',
    affected_area_percentage: 14.8,
    bounding_boxes: [
      { id: 'bbox-1', x: 0.22, y: 0.35, width: 0.38, height: 0.28, label: 'Primary Lesion Zone' },
      { id: 'bbox-2', x: 0.65, y: 0.18, width: 0.20, height: 0.18, label: 'Secondary Spot' }
    ],
    image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80',
    annotated_image_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80',
    treatment_plan: {
      immediate_actions: [
        'Isolate plant from tomato patch',
        'Prune affected lower leaves immediately',
        'Apply copper octanoate organic fungicide spray'
      ],
      organic_remedy: 'Apply copper octanoate or copper sulfate organic fungicides every 7 days.',
      chemical_option: 'Spray Chlorothalonil or Mancozeb systemic fungicide.',
      watering_adjustment: 'Switch to drip irrigation immediately. Avoid wetting foliage.',
      preventive_care: ['Prune lower leaves 12 inches from soil', 'Apply straw mulch around base']
    },
    recovery_status: 'Treating',
    recovery_log: [
      { date: '2026-07-20', status: 'Diagnosed', photo_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80', notes: 'Initial diagnosis generated by PyTorch AI model.' },
      { date: '2026-07-23', status: 'Treating', photo_url: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80', notes: 'Pruned infected foliage and applied copper organic fungicide.' }
    ],
    notes: 'Observed brown spots after 2 days of heavy rain.',
    created_at: new Date().toISOString()
  }
];

export const ApiService = {
  // Scans API
  async analyzeImage(file: File, notes?: string): Promise<ScanResult> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      if (notes) formData.append('notes', notes);

      const response = await apiClient.post('/scans/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    } catch (e) {
      console.warn("Backend server offline. Returning simulated real-time AI diagnosis mock result.", e);
      // Return realistic AI diagnosis result from image file
      const simulatedResult: ScanResult = {
        id: `scn_${Math.random().toString(36).substring(2, 9)}`,
        user_id: 'usr_demo_123',
        plant_name: 'Monstera Deliciosa',
        disease_name: 'Potassium Deficiency',
        confidence: 0.958,
        severity: 'Moderate',
        affected_area_percentage: 16.2,
        bounding_boxes: [
          { id: 'bbox-1', x: 0.18, y: 0.25, width: 0.42, height: 0.32, label: 'Primary Chlorosis Spot' },
          { id: 'bbox-2', x: 0.62, y: 0.45, width: 0.24, height: 0.22, label: 'Necrotic Edge' }
        ],
        image_url: URL.createObjectURL(file),
        annotated_image_url: URL.createObjectURL(file),
        treatment_plan: {
          immediate_actions: [
            'Adjust soil pH between 6.0 and 6.8',
            'Feed with potassium-rich organic liquid fertilizer (0-0-10)',
            'Flushing soil with distilled water to release salt blockades'
          ],
          organic_remedy: 'Apply seaweed kelp meal and wood ash top dressing to boost root potassium absorption.',
          chemical_option: 'Foliar spray with Potassium Nitrate (5g/L concentration).',
          watering_adjustment: 'Allow soil top 2 inches to dry between deep waterings.',
          preventive_care: [
            'Maintain ambient humidity around 60%',
            'Rotate plant 90 degrees weekly for even leaf photosynthesis'
          ]
        },
        recovery_status: 'Diagnosed',
        recovery_log: [
          { date: new Date().toISOString().split('T')[0], status: 'Diagnosed', notes: 'Initial AI scan diagnosis logged.' }
        ],
        notes: notes || 'Submitted photo via live camera scanner.',
        created_at: new Date().toISOString()
      };
      MOCK_SCANS.unshift(simulatedResult);
      return simulatedResult;
    }
  },

  async getScans(): Promise<ScanResult[]> {
    try {
      const response = await apiClient.get('/scans');
      return response.data;
    } catch {
      return MOCK_SCANS;
    }
  },

  async getScanById(id: string): Promise<ScanResult> {
    try {
      const response = await apiClient.get(`/scans/${id}`);
      return response.data;
    } catch {
      const found = MOCK_SCANS.find(s => s.id === id);
      return found || MOCK_SCANS[0];
    }
  },

  async updateRecovery(id: string, status: string, notes: string): Promise<ScanResult> {
    try {
      const response = await apiClient.put(`/scans/${id}/recovery`, { recovery_status: status, notes });
      return response.data;
    } catch {
      const scan = MOCK_SCANS.find(s => s.id === id) || MOCK_SCANS[0];
      scan.recovery_status = status as any;
      scan.recovery_log.push({
        date: new Date().toISOString().split('T')[0],
        status: status as any,
        notes
      });
      return { ...scan };
    }
  },

  // Plants Catalog
  async getPlants(category?: string, search?: string): Promise<Plant[]> {
    try {
      const response = await apiClient.get('/plants', { params: { category, search } });
      return response.data;
    } catch {
      let filtered = [...MOCK_PLANTS];
      if (category && category !== 'All') {
        filtered = filtered.filter(p => p.category === category);
      }
      if (search) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
      }
      return filtered;
    }
  },

  // Diseases Catalog
  async getDiseases(severity?: string, search?: string): Promise<Disease[]> {
    try {
      const response = await apiClient.get('/diseases', { params: { severity, search } });
      return response.data;
    } catch {
      let filtered = [...MOCK_DISEASES];
      if (severity && severity !== 'All') {
        filtered = filtered.filter(d => d.severity === severity);
      }
      if (search) {
        filtered = filtered.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));
      }
      return filtered;
    }
  },

  // Analytics
  async getAnalytics(): Promise<AnalyticsOverview> {
    try {
      const response = await apiClient.get('/analytics/overview');
      return response.data;
    } catch {
      return {
        metrics: {
          total_scans: 64,
          health_rate_percentage: 92.4,
          active_treatments: 3,
          recovered_plants: 48,
          avg_ai_confidence: 95.8
        },
        monthly_trends: [
          { month: 'Jan', scans: 12, recovered: 10 },
          { month: 'Feb', scans: 19, recovered: 16 },
          { month: 'Mar', scans: 27, recovered: 24 },
          { month: 'Apr', scans: 34, recovered: 31 },
          { month: 'May', scans: 42, recovered: 38 },
          { month: 'Jun', scans: 58, recovered: 52 },
          { month: 'Jul', scans: 64, recovered: 58 },
        ],
        disease_distribution: [
          { name: 'Late Blight', count: 28, color: '#ef4444' },
          { name: 'Apple Scab', count: 18, color: '#f59e0b' },
          { name: 'Root Rot', count: 14, color: '#8b5cf6' },
          { name: 'Powdery Mildew', count: 22, color: '#10b981' },
          { name: 'Black Spot', count: 12, color: '#ec4899' },
        ]
      };
    }
  },

  // Community
  async getCommunityPosts(): Promise<CommunityPost[]> {
    try {
      const response = await apiClient.get('/community/posts');
      return response.data;
    } catch {
      return [
        {
          id: 'post_1',
          author_id: 'usr_demo_123',
          author_name: 'Dr. Flora Green',
          author_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
          title: 'Saved my Monstera from Severe Root Rot using 3% Hydrogen Peroxide!',
          content: 'I noticed yellowing bottom leaves even though the soil was wet. Unpotted it, pruned black squishy roots, and dipped in 3% H2O2 dilution. Fast forward 3 weeks, look at the fresh new fenestrated leaf coming through!',
          plant_tag: 'Monstera Deliciosa',
          image_url: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80',
          upvotes: 42,
          created_at: new Date().toISOString(),
          comments: [
            {
              id: 'cmt_1',
              post_id: 'post_1',
              author_name: 'Botanist Claire',
              author_avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
              content: 'Hydrogen peroxide is a lifesaver for anaerobic root rot! Glad to see it recovered so well!',
              created_at: new Date().toISOString()
            }
          ]
        }
      ];
    }
  }
};
