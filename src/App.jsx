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
import { CHIP_EXAM_TOPICS } from './data/chips/exams.js';
import { SIGNAL_LESSONS } from './data/signals/lessons.js';
import { SIGNAL_PROBLEMS } from './data/signals/problems.js';
import { SIGNAL_EXAM_TOPICS } from './data/signals/exams.js';
import { MATH_LESSONS } from './data/math/lessons.js';
import { ELECTRONIC_LESSONS } from './data/electronics/lessons.js';
import { PHYSICS_LESSONS } from './data/physics/lessons.js';
import { QUANTUM_LESSONS } from './data/quantum/lessons.js';
import { MATH_PROBLEMS } from './data/math/problems.js';
import { ELECTRONIC_PROBLEMS } from './data/electronics/problems.js';
import { PHYSICS_PROBLEMS } from './data/physics/problems.js';
import { QUANTUM_PROBLEMS } from './data/quantum/problems.js';
import { MATH_EXAM_TOPICS } from './data/math/exams.js';
import { ELECTRONIC_EXAM_TOPICS } from './data/electronics/exams.js';
import { PHYSICS_EXAM_TOPICS } from './data/physics/exams.js';
import { QUANTUM_EXAM_TOPICS } from './data/quantum/exams.js';
import { EXAMS, EXAM_TOPICS } from './data/circuits/exams.js';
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
import Signals from './pages/Signals.jsx';
import MathTrack from './pages/Math.jsx';
import ElectronicsTrack from './pages/Electronics.jsx';
import PhysicsTrack from './pages/Physics.jsx';
import QuantumTrack from './pages/Quantum.jsx';
import Logic from './pages/Logic.jsx';
import Practice from './pages/Practice.jsx';
import Exams, { ExamPage } from './pages/Exams.jsx';
import Lab from './pages/Lab.jsx';
import Review from './pages/Review.jsx';
import NotFound from './pages/NotFound.jsx';

const CHIP_EXAMS = CHIP_EXAM_TOPICS.flatMap((g) => g.items);
const SIGNAL_EXAMS = SIGNAL_EXAM_TOPICS.flatMap((g) => g.items);
const MATH_EXAMS = MATH_EXAM_TOPICS.flatMap((g) => g.items);
const ELECTRONIC_EXAMS = ELECTRONIC_EXAM_TOPICS.flatMap((g) => g.items);
const PHYSICS_EXAMS = PHYSICS_EXAM_TOPICS.flatMap((g) => g.items);
const QUANTUM_EXAMS = QUANTUM_EXAM_TOPICS.flatMap((g) => g.items);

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
            <Route path="/circuits/lessons/:id" element={<LessonPage track="/circuits" lessons={CIRCUIT_LESSONS} exams={EXAMS} />} />
            <Route path="/circuits/exam" element={<Exams track="/circuits" topics={EXAM_TOPICS} />} />
            <Route path="/circuits/exam/:id" element={<ExamPage track="/circuits" topics={EXAM_TOPICS} />} />
            <Route path="/circuits/practice" element={<Practice track="/circuits" problems={PROBLEMS} />} />
            <Route path="/circuits/lab" element={<Lab />} />
          </Route>
          <Route element={<TrackLayout track="/chips" lessons={CHIP_LESSONS} />}>
            <Route path="/chips" element={<Chips />} />
            <Route path="/chips/lessons/:id" element={<LessonPage track="/chips" lessons={CHIP_LESSONS} exams={CHIP_EXAMS} />} />
            <Route path="/chips/exam" element={<Exams track="/chips" topics={CHIP_EXAM_TOPICS} />} />
            <Route path="/chips/exam/:id" element={<ExamPage track="/chips" topics={CHIP_EXAM_TOPICS} />} />
            <Route path="/chips/practice" element={<Practice key="chips" track="/chips" problems={CHIP_PROBLEMS} />} />
            <Route path="/chips/logic" element={<Logic />} />
          </Route>
          <Route element={<TrackLayout track="/signals" lessons={SIGNAL_LESSONS} />}>
            <Route path="/signals" element={<Signals />} />
            <Route path="/signals/lessons/:id" element={<LessonPage track="/signals" lessons={SIGNAL_LESSONS} exams={SIGNAL_EXAMS} />} />
            <Route path="/signals/exam" element={<Exams track="/signals" topics={SIGNAL_EXAM_TOPICS} />} />
            <Route path="/signals/exam/:id" element={<ExamPage track="/signals" topics={SIGNAL_EXAM_TOPICS} />} />
            <Route path="/signals/practice" element={<Practice key="signals" track="/signals" problems={SIGNAL_PROBLEMS} />} />
          </Route>
          <Route element={<TrackLayout track="/math" lessons={MATH_LESSONS} />}>
            <Route path="/math" element={<MathTrack />} />
            <Route path="/math/lessons/:id" element={<LessonPage track="/math" lessons={MATH_LESSONS} exams={MATH_EXAMS} />} />
            <Route path="/math/exam" element={<Exams track="/math" topics={MATH_EXAM_TOPICS} />} />
            <Route path="/math/exam/:id" element={<ExamPage track="/math" topics={MATH_EXAM_TOPICS} />} />
            <Route path="/math/practice" element={<Practice key="math" track="/math" problems={MATH_PROBLEMS} />} />
          </Route>
          <Route element={<TrackLayout track="/electronics" lessons={ELECTRONIC_LESSONS} />}>
            <Route path="/electronics" element={<ElectronicsTrack />} />
            <Route path="/electronics/lessons/:id" element={<LessonPage track="/electronics" lessons={ELECTRONIC_LESSONS} exams={ELECTRONIC_EXAMS} />} />
            <Route path="/electronics/exam" element={<Exams track="/electronics" topics={ELECTRONIC_EXAM_TOPICS} />} />
            <Route path="/electronics/exam/:id" element={<ExamPage track="/electronics" topics={ELECTRONIC_EXAM_TOPICS} />} />
            <Route path="/electronics/practice" element={<Practice key="electronics" track="/electronics" problems={ELECTRONIC_PROBLEMS} />} />
          </Route>
          <Route element={<TrackLayout track="/physics" lessons={PHYSICS_LESSONS} />}>
            <Route path="/physics" element={<PhysicsTrack />} />
            <Route path="/physics/lessons/:id" element={<LessonPage track="/physics" lessons={PHYSICS_LESSONS} exams={PHYSICS_EXAMS} />} />
            <Route path="/physics/exam" element={<Exams track="/physics" topics={PHYSICS_EXAM_TOPICS} />} />
            <Route path="/physics/exam/:id" element={<ExamPage track="/physics" topics={PHYSICS_EXAM_TOPICS} />} />
            <Route path="/physics/practice" element={<Practice key="physics" track="/physics" problems={PHYSICS_PROBLEMS} />} />
          </Route>
          <Route element={<TrackLayout track="/quantum" lessons={QUANTUM_LESSONS} />}>
            <Route path="/quantum" element={<QuantumTrack />} />
            <Route path="/quantum/lessons/:id" element={<LessonPage track="/quantum" lessons={QUANTUM_LESSONS} exams={QUANTUM_EXAMS} />} />
            <Route path="/quantum/exam" element={<Exams track="/quantum" topics={QUANTUM_EXAM_TOPICS} />} />
            <Route path="/quantum/exam/:id" element={<ExamPage track="/quantum" topics={QUANTUM_EXAM_TOPICS} />} />
            <Route path="/quantum/practice" element={<Practice key="quantum" track="/quantum" problems={QUANTUM_PROBLEMS} />} />
          </Route>
          <Route path="/review" element={<Review />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
