import { useEffect, useState } from 'react';
import { Container, Card, CardContent, Typography, Select, MenuItem, Pagination, Button, Chip } from '@mui/material';
import { fetchNotifications } from '../services/api';
import { getMarkedAsViewed, markAsViewed } from '../utils/storage';
import { Log } from '../utils/logger';

export const Dashboard = () => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState('All');
  const [viewedList, setViewedList] = useState<string[]>([]);
  
  const limit = 5;

  useEffect(() => {
    Log("frontend", "info", "page", "Dashboard loaded");
    setViewedList(getMarkedAsViewed());
  }, []);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, filterType]);

  const loadData = async () => {
    const data = await fetchNotifications(page, limit, filterType);
    setNotifications(data);
  };

  const handleFilterChange = (e: any) => {
    setFilterType(e.target.value);
    setPage(1); // reset to page 1 on filter
    Log("frontend", "info", "component", `Filter changed to ${e.target.value}`);
  };

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    Log("frontend", "info", "component", `Pagination changed to page ${value}`);
  };

  const handleMarkViewed = (id: string) => {
    markAsViewed(id);
    setViewedList(getMarkedAsViewed());
    Log("frontend", "info", "component", `Notification ${id} marked as viewed`);
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      
      <div style={{ marginBottom: '20px' }}>
        <Select value={filterType} onChange={handleFilterChange} size="small" style={{ width: '200px' }}>
          <MenuItem value="All">All Notifications</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
        </Select>
      </div>

      {notifications.map((note) => {
        const id = note.id || note._id;
        const isViewed = viewedList.includes(id);
        
        return (
          <Card key={id} style={{ marginBottom: '15px', opacity: isViewed ? 0.7 : 1 }}>
            <CardContent>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" color="primary">{note.notification_type}</Typography>
                <Chip size="small" label={isViewed ? "Viewed" : "Unviewed"} color={isViewed ? "default" : "secondary"} />
              </div>
              <Typography variant="body1" style={{ marginTop: '10px' }}>{note.message}</Typography>
              <Typography variant="caption" color="textSecondary">{new Date(note.timestamp).toLocaleString()}</Typography>
              
              {!isViewed && (
                <div style={{ marginTop: '15px' }}>
                  <Button variant="contained" size="small" disableElevation onClick={() => handleMarkViewed(id)}>
                    Mark as Viewed
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}

      <div style={{ marginTop: '30px', marginBottom: '30px', display: 'flex', justifyContent: 'center' }}>
        <Pagination count={10} page={page} onChange={handlePageChange} color="primary" />
      </div>
    </Container>
  );
};
