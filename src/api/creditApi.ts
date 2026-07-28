import { API_BASE_URL } from './index';
import mockApi from './mockApi';

export interface ILimits {
  min: number
  max: number
  currency: string
}

const CREDIT_API_URLS = {
  limits: '/limits'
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
    const data = await response.json();

    // Simulate a delay of 2 seconds before returning the data
    return mockApi(data) as Promise<ILimits>;
  }
};

export default creditApi;
