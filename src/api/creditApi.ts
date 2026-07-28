import { API_BASE_URL } from './index';

export interface ILimits {
  min: number
  max: number
  currency: string
}

const CREDIT_API_URLS = {
  limits: '/api/credit/limits'
} as const;

/**
 * API for fetching credit limits from the backend. 
 */
const creditApi = {
  getLimits: async (): Promise<ILimits> => {
    const response = await fetch(`${API_BASE_URL}${CREDIT_API_URLS.limits}`);
    if (!response.ok) {
      throw new Error('Failed to fetch credit limits');
    }
    return response.json();
  }
};

export default creditApi;
