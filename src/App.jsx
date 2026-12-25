import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useT } from './lib/i18n.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import TrackLayout from './components/TrackLayout.jsx';
import LessonPage from './components/Lesson.jsx';
import { NIHONGO_LESSONS } from './data/nihongo/lessons.js';
import { CIRCUIT_LESSONS } from './data/circuits/lessons.js';
import { CHIP_LESSONS } from './data/chips/lessons.js';
import { CHIP_PROBLEMS } from './data/chips/problems.js';
import { PROBLEMS } from './data/circuits/problems.js';
import Home from './pages/Home.jsx';
import Nihongo from './pages/Nihongo.jsx';
import Kana from './pages/Kana.jsx';
import Conjugation from './pages/Conjugation.jsx';
import Grammar from './pages/Grammar.jsx';
import Jlpt from './pages/Jlpt.jsx';
import Phrases from './pages/Phrases.jsx';
import Words from './pages/Words.jsx';
import Circuits from './pages/Circuits.jsx';
import Chips from './pages/Chips.jsx';
import Logic from './pages/Logic.jsx';
import Practice from './pages/Practice.jsx';
import Exams, { ExamPage } from './pages/Exams.jsx';
import Lab from './pages/Lab.jsx';
import Review from './pages/Review.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const { t } = useT();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <button
        type="button"
        onClick={() => { const m = document.getElementById('main'); m.tabIndex = -1; m.focus(); }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-surface focus:px-4 focus:py-2"
      >
        {t('common.skip')}
      </button>
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route element={<TrackLayout track="/nihongo" lessons={NIHONGO_LESSONS} />}>
            <Route path="/nihongo" element={<Nihongo />} />
            <Route path="/nihongo/kana" element={<Kana />} />
            <Route path="/nihongo/conjugation" element={<Conjugation />} />
            <Route path="/nihongo/grammar" element={<Grammar />} />
            <Route path="/nihongo/jlpt" element={<Jlpt />} />
            <Route path="/nihongo/phrases" element={<Phrases />} />
            <Route path="/nihongo/words" element={<Words />} />
            <Route path="/nihongo/lessons/:id" element={<LessonPage track="/nihongo" lessons={NIHONGO_LESSONS} />} />
          </Route>
          <Route element={<TrackLayout track="/circuits" lessons={CIRCUIT_LESSONS} />}>
            <Route path="/circuits" element={<Circuits />} />
            <Route path="/circuits/lessons/:id" element={<LessonPage track="/circuits" lessons={CIRCUIT_LESSONS} />} />
            <Route path="/circuits/exam" element={<Exams />} />
            <Route path="/circuits/exam/:id" element={<ExamPage />} />
            <Route path="/circuits/practice" element={<Practice track="/circuits" problems={PROBLEMS} />} />
            <Route path="/circuits/lab" element={<Lab />} />
          </Route>
          <Route element={<TrackLayout track="/chips" lessons={CHIP_LESSONS} />}>
            <Route path="/chips" element={<Chips />} />
            <Route path="/chips/lessons/:id" element={<LessonPage track="/chips" lessons={CHIP_LESSONS} />} />
            <Route path="/chips/practice" element={<Practice key="chips" track="/chips" problems={CHIP_PROBLEMS} />} />
            <Route path="/chips/logic" element={<Logic />} />
          </Route>
          <Route path="/review" element={<Review />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
