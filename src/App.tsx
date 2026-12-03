import React from 'react';
import { AppShell } from './components/AppShell';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CareerProvider, useCareer } from './context/CareerContext';
import { DashboardPage } from './pages/DashboardPage';
import { DiscoverCareersPage } from './pages/DiscoverCareersPage';
import { LandingPage } from './pages/LandingPage';
import { LearningHubPage } from './pages/LearningHubPage';
import { MentorPage } from './pages/MentorPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { ProfilePage } from './pages/ProfilePage';
import { ProgressPage } from './pages/ProgressPage';
import { ProjectStudioPage } from './pages/ProjectStudioPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { WeeklyPlannerPage } from './pages/WeeklyPlannerPage';

const CareerRouter: React.FC = () => {
  const { route, state } = useCareer();

  if (route === 'landing') {
    return <LandingPage />;
  }

  if (route === 'onboarding' || !state.profile?.onboardingCompleted) {
    return <OnboardingPage />;
  }

  const renderWorkspacePage = () => {
    switch (route) {
      case 'dashboard':
        return <DashboardPage />;
      case 'discover':
        return <DiscoverCareersPage />;
      case 'roadmap':
        return <RoadmapPage />;
      case 'learning':
        return <LearningHubPage />;
      case 'projects':
        return <ProjectStudioPage />;
      case 'opportunities':
        return <OpportunitiesPage />;
      case 'mentor':
        return <MentorPage />;
      case 'planner':
        return <WeeklyPlannerPage />;
      case 'progress':
        return <ProgressPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <DashboardPage />;
    }
  };

  return <AppShell>{renderWorkspacePage()}</AppShell>;
};

export default function App() {
  return (
    <ErrorBoundary>
      <CareerProvider>
        <CareerRouter />
      </CareerProvider>
    </ErrorBoundary>
  );
}
