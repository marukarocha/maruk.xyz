import { Routes, Route } from 'react-router-dom';
import { PlaygroundLayout } from './playground/PlaygroundLayout';
import { PlaygroundIndex } from './playground/PlaygroundIndex';
import { ExperimentView } from './playground/ExperimentView';
import { TechConsultingPage } from './pages/TechConsultingPage';
import { RecruiterProfilePage } from './pages/RecruiterProfilePage';
import { LoginPage } from './pages/LoginPage';
import { PortfolioIndexPage } from './pages/PortfolioIndexPage';
import { ProjectPage } from './pages/ProjectPage';
import { HomePage } from './pages/HomePage';
import { RouteTransition } from './components/RouteTransition';

// Portfolio — the main site
const Portfolio = () => <HomePage />;

function App() {
  return (
    <>
      <RouteTransition />
      <Routes>
      {/* Portfolio */}
      <Route path="/" element={<Portfolio />} />
      <Route path="/portfolio" element={<PortfolioIndexPage />} />
      <Route path="/portfolio/:id" element={<ProjectPage />} />
      <Route path="/perfil" element={<RecruiterProfilePage />} />
      <Route path="/cv" element={<RecruiterProfilePage />} />
      <Route path="/consultoria-informatica" element={<TechConsultingPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Playground */}
      <Route path="/playground" element={<PlaygroundLayout />}>
        <Route index element={<PlaygroundIndex />} />
        <Route path=":id/*" element={<ExperimentView />} />
      </Route>
      </Routes>
    </>
  );
}

export default App;
