import axios from 'axios';
import { Log } from '../utils/logger';

const API_BASE = "http://4.224.186.213/evaluation-service/notifications";

export const fetchNotifications = async (page: number, limit: number, type: string) => {
  try {
    let url = `${API_BASE}?page=${page}&limit=${limit}`;
    if (type && type !== 'All') {
      url += `&notification_type=${type}`;
    }
    
    Log("frontend", "info", "api", `Fetching notifications from page ${page}`);
    
    const response = await axios.get(url);
    Log("frontend", "info", "api", "API success: fetched notifications");
    
    // Depending on backend structure, return the array
    return response.data.notifications || response.data || [];
  } catch (error: any) {
    Log("frontend", "error", "api", `API failure: ${error.message}`);
    return [];
  }
};
