import React, { useState, useEffect } from 'react';
import {
  ActiveTab,
  Activity,
  MissionaryProfile,
  PrayerRequest,
  Report,
  Supporter,
} from './types';
import {
  getStoredProfile,
  saveStoredProfile,
  getStoredActivities,
  saveStoredActivities,
  getStoredPrayers,
  saveStoredPrayers,
  getStoredSupporters,
  saveStoredSupporters,
  getStoredReports,
  saveStoredReports,
} from './lib/storage';

import { Navbar } from './components/Navbar'
  <Navbar
    activeTab={activeTab}
    setActiveTab={(tab) => {
      setSelectedReportForReader(null);
      setActiveTab(tab);
    }}
    profile={profile}
    onOpenProfile={() => setIsProfileModalOpen(true)}
    onOpenLogin={() => setIsAuthModalOpen(true)}
    onLogout={handleLogout}
  />;

import { DashboardView } from './components/DashboardView';
import { ActivitiesListView } from './components/ActivitiesListView';
import { PrayerRequestsView } from './components/PrayerRequestsView';
import { SupportersView } from './components/SupportersView';
import { ReportBuilderView } from './components/ReportBuilderView';
import { ReportsListView } from './components/ReportsListView';
import { MagazineReaderView } from './components/MagazineReaderView';

import { AuthModal } from './components/AuthModal';
import { ProfileModal } from './components/ProfileModal';
import { ActivityFormModal } from './components/ActivityFormModal';
import { SocialModal } from './components/SocialModal';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [profile, setProfile] = useState<MissionaryProfile>(getStoredProfile());
  const [activities, setActivities] = useState<Activity[]>(getStoredActivities());
  const [prayers, setPrayers] = useState<PrayerRequest[]>(getStoredPrayers());
  const [supporters, setSupporters] = useState<Supporter[]>(getStoredSupporters());
  const [reports, setReports] = useState<Report[]>(getStoredReports());

  // Currently Active Report for Full Reader Mode
  const [selectedReportForReader, setSelectedReportForReader] = useState<Report | null>(null);

  // Modals state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isActivityFormOpen, setIsActivityFormOpen] = useState(false);
  const [socialModalReport, setSocialModalReport] = useState<Report | null>(null);

  // Sync to storage on state changes
  useEffect(() => {
    saveStoredProfile(profile);
  }, [profile]);

  useEffect(() => {
    saveStoredActivities(activities);
  }, [activities]);

  useEffect(() => {
    saveStoredPrayers(prayers);
  }, [prayers]);

  useEffect(() => {
    saveStoredSupporters(supporters);
  }, [supporters]);

  useEffect(() => {
    saveStoredReports(reports);
  }, [reports]);

  // Handlers
  
  const handleLogout = () => {
    setProfile((prev) => ({
      ...prev,
      isLoggedIn: false,
    }));
    setIsAuthModalOpen(true);
  };
  
  const handleSaveProfile = (updatedProfile: MissionaryProfile) => {
    setProfile(updatedProfile);
  };

  const handleAddActivity = (newActivity: Activity) => {
    setActivities((prev) => [newActivity, ...prev]);
  };

  const handleDeleteActivity = (id: string) => {
    setActivities((prev) => prev.filter((a) => a.id !== id));
  };

  const handleAddPrayer = (newPrayer: PrayerRequest) => {
    setPrayers((prev) => [newPrayer, ...prev]);
  };

  const handleAnswerPrayer = (id: string, testimony: string) => {
    setPrayers((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              status: 'respondido' as const,
              testimony,
              dateAnswered: new Date().toISOString().split('T')[0],
            }
          : p
      )
    );
  };

  const handleDeletePrayer = (id: string) => {
    setPrayers((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddSupporter = (newSupporter: Supporter) => {
    setSupporters((prev) => [newSupporter, ...prev]);
  };

  const handleDeleteSupporter = (id: string) => {
    setSupporters((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSaveReport = (newReport: Report) => {
    setReports((prev) => [newReport, ...prev.filter((r) => r.id !== newReport.id)]);
  };

  const handleDeleteReport = (id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  const handleViewReportReader = (report: Report) => {
    setSelectedReportForReader(report);
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#C18C5D] selection:text-white">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setSelectedReportForReader(null);
          setActiveTab(tab);
        }}
        profile={profile}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
      />

      {/* Main View Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {selectedReportForReader ? (
          <MagazineReaderView
            report={selectedReportForReader}
            profile={profile}
            activities={activities}
            prayers={prayers}
            onBack={() => setSelectedReportForReader(null)}
            onOpenSocialModal={(rep) => setSocialModalReport(rep)}
          />
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <DashboardView
                profile={profile}
                activities={activities}
                prayers={prayers}
                supporters={supporters}
                reports={reports}
                setActiveTab={setActiveTab}
                onOpenNewActivity={() => setIsActivityFormOpen(true)}
                onOpenProfile={() => setIsProfileModalOpen(true)}
                onViewReport={(repId) => {
                  const r = reports.find((item) => item.id === repId);
                  if (r) setSelectedReportForReader(r);
                }}
              />
            )}

            {activeTab === 'activities' && (
              <ActivitiesListView
                activities={activities}
                onOpenNewActivity={() => setIsActivityFormOpen(true)}
                onDeleteActivity={handleDeleteActivity}
              />
            )}

            {activeTab === 'report_builder' && (
              <ReportBuilderView
                profile={profile}
                activities={activities}
                prayers={prayers}
                onSaveReport={handleSaveReport}
                onPreviewReport={handleViewReportReader}
              />
            )}

            {activeTab === 'reports_list' && (
              <ReportsListView
                reports={reports}
                onOpenReportBuilder={() => setActiveTab('report_builder')}
                onViewReport={handleViewReportReader}
                onOpenSocialModal={(rep) => setSocialModalReport(rep)}
                onDeleteReport={handleDeleteReport}
              />
            )}

            {activeTab === 'prayers' && (
              <PrayerRequestsView
                prayers={prayers}
                onAddPrayer={handleAddPrayer}
                onAnswerPrayer={handleAnswerPrayer}
                onDeletePrayer={handleDeletePrayer}
              />
            )}

            {activeTab === 'supporters' && (
              <SupportersView
                supporters={supporters}
                onAddSupporter={handleAddSupporter}
                onDeleteSupporter={handleDeleteSupporter}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5DDD0] bg-[#FAF6F0] py-6 text-center text-xs text-[#7E7469] print:hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} <strong className="font-serif text-sm text-[#1A1A1A]">Mission Report AI</strong> — Gestão & Diagramação Inteligente de Relatórios
          </span>
          <span className="text-[#C18C5D] font-medium">
            Desenvolvido com estética editorial para fortalecer a comunicação com a igreja e mantenedores
          </span>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        profile={profile}
        onLoginSuccess={handleSaveProfile}
      />

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
      />

      <ActivityFormModal
        isOpen={isActivityFormOpen}
        onClose={() => setIsActivityFormOpen(false)}
        onSave={handleAddActivity}
        prayersList={prayers.filter((p) => p.status === 'ativo')}
      />

      {socialModalReport && (
        <SocialModal
          isOpen={!!socialModalReport}
          onClose={() => setSocialModalReport(null)}
          report={socialModalReport}
        />
      )}
    </div>
  );
}
export default App;
