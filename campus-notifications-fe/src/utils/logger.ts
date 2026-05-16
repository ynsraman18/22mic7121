import axios from 'axios';
import { LogLevel, LogStack } from '../types';

// Using the provided evaluation service endpoint
const LOG_URL = "http://4.224.186.213/evaluation-service/logs";

// Simple logger utility - intentionally avoiding console.log
export const Log = async (stack: LogStack, level: LogLevel, packageName: string, message: string) => {
  try {
    await axios.post(LOG_URL, {
      stack,
      level,
      package: packageName,
      message
    }, {
      headers: {
        Authorization: `Bearer PRE_AUTHORIZED_TOKEN` // Assuming pre-authorized as per instructions
      }
    });
  } catch (err) {
    // Failing silently, no console.log allowed
  }
};
