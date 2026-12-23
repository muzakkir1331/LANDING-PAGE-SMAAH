import { CampusMap3D } from './components/CampusMap3D';
import { DelimaLoginModal } from './components/DelimaLoginModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AdminPanel } from './components/admin/AdminPanel';
import { ContactLeadership } from './components/parent/ContactLeadership';
import { GallerySection } from './components/parent/GallerySection';
import { HeroSection } from './components/parent/HeroSection';
import { ParentCalendar } from './components/parent/ParentCalendar';
import { SchoolOverview } from './components/parent/SchoolOverview';
import { OperationsReference } from './components/teacher/OperationsReference';
import { PortalHub } from './components/teacher/PortalHub';
import { TeacherCalendar } from './components/teacher/TeacherCalendar';
import { TeacherDashboardHeader } from './components/teacher/TeacherDashboardHeader';
import { ContentProvider } from './context/ContentContext';
import { ModeProvider, useMode } from './context/ModeContext';

function AppShell() {
  const { mode, user } = useMode();

  return (
    <div className="flex min-h-screen flex-col bg-[#F9FAF5] text-[#182012]">
      <Navbar />

      <main className="flex-1">
        {mode === 'parent' && (
          <>
            <HeroSection />
            <SchoolOverview />
            <CampusMap3D isTeacherMode={false} />
            <ParentCalendar />
            <GallerySection />
            <ContactLeadership />
          </>
        )}

        {mode === 'teacher' && user && (
          <>
            <TeacherDashboardHeader />
            <PortalHub />
            <TeacherCalendar />
            <CampusMap3D isTeacherMode={true} />
            <OperationsReference />
          </>
        )}

        {mode === 'admin' && user?.isAdmin && <AdminPanel />}
      </main>

      <Footer />
      <DelimaLoginModal />
    </div>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <ModeProvider>
        <AppShell />
      </ModeProvider>
    </ContentProvider>
  );
}
