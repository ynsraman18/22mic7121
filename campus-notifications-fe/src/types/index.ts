export interface CampusNotification {
  _id?: string;
  id?: string;
  notification_type: 'Event' | 'Result' | 'Placement';
  message: string;
  timestamp: string;
}

export type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";
export type LogStack = "frontend" | "backend";
