import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import KnowledgePage from './pages/KnowledgePage';
import KnowledgeDetailPage from './pages/KnowledgeDetailPage';
import NewsDetailPage from './pages/NewsDetailPage';
import ProgressPage from './pages/ProgressPage';
import SelfTestPage from './pages/SelfTestPage';
import SelfTestResultPage from './pages/SelfTestResultPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import PatientHomePage from './pages/PatientHomePage';
import RecordsPage from './pages/RecordsPage';
import ReportsPage from './pages/ReportsPage';
import FMTRecordsPage from './pages/FMTRecordsPage';
import DiaryPage from './pages/DiaryPage';
import GuidePage from './pages/GuidePage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/knowledge" element={<KnowledgePage />} />
          <Route path="/knowledge/:id" element={<KnowledgeDetailPage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/self-test" element={<SelfTestPage />} />
          <Route path="/self-test/result" element={<SelfTestResultPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/patient" element={<PatientHomePage />} />
          <Route path="/patient/records" element={<RecordsPage />} />
          <Route path="/patient/reports" element={<ReportsPage />} />
          <Route path="/patient/fmt" element={<FMTRecordsPage />} />
          <Route path="/patient/diary" element={<DiaryPage />} />
          <Route path="/guide" element={<GuidePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export const HOSPITAL_NAME = '苏州市立医院';
export const DEPT_NAME = '消化内科 · 肠道微生态医学中心';
export const DEPT_PHONE = '0512-62363888';
export const HOSPITAL_ADDRESS = '江苏省苏州市姑苏区道前街26号（一院六区）';
export const REGISTRATION_URL = 'https://mp.weixin.qq.com/';
export const PRIVACY_POLICY_URL = '#privacy';
export const USER_AGREEMENT_URL = '#agreement';
export const APP_VERSION = '1.0.0';
export const RELEASE_DATE = '2026-03-31';
export const COLORS = {
  primary: '#2D7A4F', primaryLight: '#3A9460', primaryDark: '#1F5E3A',
  secondary: '#F5F9F6', secondaryDark: '#E8F2EC',
  accent: '#FF8C42', accentLight: '#FFA066', accentDark: '#E67A30',
  textPrimary: '#1A1A1A', textSecondary: '#666666', textTertiary: '#999999',
  white: '#FFFFFF', border: '#E5E7EB',
  error: '#EF4444', success: '#22C55E', warning: '#F59E0B',
} as const;
