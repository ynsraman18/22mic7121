import { BrowserRouter } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { AppRouter } from './router';
import { CssBaseline } from '@mui/material';

function App() {
  return (
    <BrowserRouter>
      {/* CssBaseline normalizes the vanilla HTML tags across browsers automatically */}
      <CssBaseline />
      <Navbar />
      <AppRouter />
    </BrowserRouter>
  );
}

export default App;
