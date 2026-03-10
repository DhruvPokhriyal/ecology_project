import { Routes, Route, Navigate } from 'react-router-dom';

import Signup from './screens/Signup';
import ProfileSelection from './screens/ProfileSelection';
import InstructorDashboard from './screens/InstructorDashboard';
import TopicSelection from './screens/TopicSelection';
import TrainingModeSelection from './screens/TrainingModeSelection';
import Tutorial from './screens/Tutorial';
import LiveTraining from './screens/LiveTraining';
import SessionReport from './screens/SessionReport';
import SessionHistory from './screens/SessionHistory';
import Certifications from './screens/Certifications';
import ManikinDiagnostics from './screens/ManikinDiagnostics';
import DigitalTwin from './screens/DigitalTwin';
import AITrainingCoach from './screens/AITrainingCoach';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signup" />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/profiles" element={<ProfileSelection />} />
      <Route path="/dashboard" element={<InstructorDashboard />} />
      <Route path="/topics" element={<TopicSelection />} />
      <Route path="/training-mode" element={<TrainingModeSelection />} />
      <Route path="/tutorial" element={<Tutorial />} />
      <Route path="/live-training" element={<LiveTraining />} />
      <Route path="/session-report" element={<SessionReport />} />
      <Route path="/history" element={<SessionHistory />} />
      <Route path="/certifications" element={<Certifications />} />
      <Route path="/diagnostics" element={<ManikinDiagnostics />} />
      <Route path="/digital-twin" element={<DigitalTwin />} />
      <Route path="/ai-coach" element={<AITrainingCoach />} />
    </Routes>
  );
}

export default App;