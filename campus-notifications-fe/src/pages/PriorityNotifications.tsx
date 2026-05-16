import { useEffect, useState } from 'react';
import { Container, Card, CardContent, Typography, Chip } from '@mui/material';
import { fetchNotifications } from '../services/api';
import { getMarkedAsViewed } from '../utils/storage';
import { Log } from '../utils/logger';

export const PriorityNotifications = () => {
  const [topNotifications, setTopNotifications] = useState<any[]>([]);
  const [viewedList, setViewedList] = useState<string[]>([]);

  useEffect(() => {
    Log("frontend", "info", "page", "Priority Notifications page loaded");
    setViewedList(getMarkedAsViewed());
    loadPriorityData();
  }, []);

  const loadPriorityData = async () => {
    // Fetch a larger batch to find the priorities
    const items = await fetchNotifications(1, 50, 'All');
    
    // Simple hierarchy logic without overengineering
    const priorityWeight: any = {
      'Placement': 3,
      'Result': 2,
      'Event': 1
    };

    const sorted = items.sort((a: any, b: any) => {
      const weightA = priorityWeight[a.notification_type] || 0;
      const weightB = priorityWeight[b.notification_type] || 0;
      
      if (weightA !== weightB) {
        return weightB - weightA; // Sort by priority
      }
      
      // If same priority, sort newer first
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });

    // Pick top 10
    setTopNotifications(sorted.slice(0, 10));
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom>Priority Notifications (Top 10)</Typography>
      
      {topNotifications.map((note) => {
        const id = note.id || note._id;
        const isViewed = viewedList.includes(id);

        return (
          <Card key={id} style={{ marginBottom: '15px', borderLeft: '5px solid #1976d2' }}>
            <CardContent>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" color="primary">{note.notification_type}</Typography>
                <Chip size="small" label={isViewed ? "Viewed" : "Unviewed"} variant="outlined" />
              </div>
              <Typography variant="body1" style={{ marginTop: '10px' }}>{note.message}</Typography>
              <Typography variant="caption" color="textSecondary">{new Date(note.timestamp).toLocaleString()}</Typography>
            </CardContent>
          </Card>
        )
      })}
    </Container>
  );
};
