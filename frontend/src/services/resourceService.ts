import { apiClient } from './apiClient';
import { DEMO_RESOURCES } from './demoDataService';
import { TacticalResource, ResourceCategory } from '../types/resource';

export function mapBackendResource(r: any): TacticalResource {
  return {
    id: r.id,
    assetCode: r.code || r.assetCode || r.resourceCode || `ODRN-${r.id?.substring(0, 6)}`,
    name: r.name,
    category: (r.category || 'RESCUE_BOAT') as ResourceCategory,
    agency: (r.organization || r.agency || 'ODRAF') as any,
    districtName: r.district_name || r.districtName || 'Kendrapara',
    homeDepot: r.homeDepot || (r.district_name ? `${r.district_name} District Staging Base` : 'Central Depot'),
    status: (r.status || 'AVAILABLE') as any,
    conditionRating: r.conditionRating || 'EXCELLENT',
    lastInspected: r.updated_at || r.lastInspected || r.lastInspectedAt || new Date().toISOString(),
  };
}

export const resourceService = {
  getResources: async (category?: ResourceCategory): Promise<TacticalResource[]> => {
    const isDemo = localStorage.getItem('aapadaops_demo_mode') === 'true';
    if (!isDemo) {
      try {
        const query = category ? `?category=${category}` : '';
        const res = await apiClient.get<any[]>(`/resources${query}`);
        return (res || []).map(mapBackendResource);
      } catch (err) {
        console.warn('Backend resources fetch failed, using demo fallback:', err);
      }
    }

    if (category) {
      return DEMO_RESOURCES.filter((r) => r.category === category);
    }
    return DEMO_RESOURCES;
  },

  createResource: async (data: {
    name: string;
    category: string;
    organization: string;
    district_name: string;
    quantity?: number;
    unit_of_measure?: string;
  }): Promise<TacticalResource> => {
    const isDemo = localStorage.getItem('aapadaops_demo_mode') === 'true';
    if (!isDemo) {
      try {
        const res = await apiClient.post<any>('/resources', data);
        return mapBackendResource(res);
      } catch (err) {
        console.warn('Backend resource create failed, using demo fallback:', err);
      }
    }

    const created: TacticalResource = {
      id: 'res_' + Math.random().toString(36).substring(2, 8),
      assetCode: `ODRN-${data.category.slice(0, 3)}-${Math.floor(100 + Math.random() * 900)}`,
      name: data.name,
      category: data.category as ResourceCategory,
      agency: data.organization as any,
      districtName: data.district_name,
      homeDepot: `${data.district_name} District Staging Base`,
      status: 'AVAILABLE',
      conditionRating: 'EXCELLENT',
      lastInspected: new Date().toISOString(),
    };
    DEMO_RESOURCES.unshift(created);
    return created;
  },
};
