import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ProgressProvider } from './state/progress';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Course from './pages/Course';
import Path from './pages/Path';
import Lesson from './pages/Lesson';
import Credits from './pages/Credits';
import Pricing from './pages/Pricing';
import Signup from './pages/Signup';
import Contribute from './pages/Contribute';
import Review from './pages/Review';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// HashRouter works everywhere without server rewrites: any static host,
// GitHub Pages, and inside Capacitor's iOS/Android webview.
export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dersler" element={<Courses />} />
          <Route path="/ders/:courseId" element={<Course />} />
          <Route path="/yol/:courseId" element={<Path />} />
          <Route path="/pratik/:lessonId" element={<Lesson />} />
          <Route path="/kredi" element={<Credits />} />
          <Route path="/fiyatlar" element={<Pricing />} />
          <Route path="/kayit" element={<Signup />} />
          <Route path="/katki" element={<Contribute />} />
          <Route path="/tekrar" element={<Review />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </ProgressProvider>
  );
}
