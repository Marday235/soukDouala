import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './hooks/useApp';
import { HomePage } from './pages/HomePage';
import { FavoritesPage } from './pages/FavoritesPage';
import { ProfilePage } from './pages/ProfilePage';
import { MyListingsPage } from './pages/MyListingsPage';
import { ExplorerPage } from './pages/ExplorerPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explorer" element={<ExplorerPage />} />
          <Route path="/favoris" element={<FavoritesPage />} />
          <Route path="/mes-annonces" element={<MyListingsPage />} />
          <Route path="/profil" element={<ProfilePage />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
