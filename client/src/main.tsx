import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n';
import App from './App.tsx'
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: { main: "#0b7189" } // choose your brand color
  }
});

createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
  </ThemeProvider>
)
