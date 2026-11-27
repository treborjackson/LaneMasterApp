'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/appStore';
import { TopNav } from './TopNav';
import { BottomTabBar } from './BottomTabBar';
import { UpdateBanner } from '@/components/ui/UpdateBanner';
import { InstallBanner } from '@/components/ui/InstallBanner';
import { BallPickerScreen } from '@/components/screens/BallPickerScreen';
import { OilPatternScreen } from '@/components/screens/OilPatternScreen';
import { CoachScreen } from '@/components/screens/CoachScreen';
import { ScoreScreen } from '@/components/screens/ScoreScreen';
import { HistoryScreen } from '@/components/screens/HistoryScreen';
import { MyBallsScreen } from '@/components/screens/MyBallsScreen';
import { PracticeScreen } from '@/components/screens/PracticeScreen';
import { AdminScreen } from '@/components/screens/AdminScreen';

const SEVENTY_TWO_HOURS = 72 * 60 * 60 * 1000;

const SCREENS: Record<string, React.ReactNode> = {
  picker:   <BallPickerScreen />,
  oil:      <OilPatternScreen />,
  coach:    <CoachScreen />,
  myballs:  <MyBallsScreen />,
  practice: <PracticeScreen />,
  score:    <ScoreScreen />,
  history:  <HistoryScreen />,
  admin:    <AdminScreen />,
};

export function AppShell() {
  const { activeTab, token, loginAt, clearAuth } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!token) { router.replace('/auth/login'); return; }
    if (loginAt && Date.now() - loginAt > SEVENTY_TWO_HOURS) {
      clearAuth();
      router.replace('/auth/login');
    }
  }, [token, loginAt, clearAuth, router]);

  if (!token) return null;

  return (
    <div
      className="flex flex-col w-full"
      style={{
        height:        '100dvh',
        background:    'var(--bg)',
        paddingTop:    'env(safe-area-inset-top)',
        maxWidth:      '100%',
        overflow:      'hidden',
      }}
    >
      <TopNav />
      <InstallBanner />
      <main
        className="flex-1 overflow-y-auto"
        style={{ overscrollBehavior: 'contain', WebkitOverflowScrolling: 'touch' } as React.CSSProperties}
      >
        {SCREENS[activeTab] ?? SCREENS.picker}
      </main>
      <BottomTabBar />
      <UpdateBanner />
    </div>
  );
}
