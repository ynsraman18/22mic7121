import { Routes, Route } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { PriorityNotifications } from './pages/PriorityNotifications';

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/priority" element={<PriorityNotifications />} />
    </Routes>
  );
};
