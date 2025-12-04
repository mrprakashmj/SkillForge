'use client';

import { currentLearningPath, progress, resources } from '@/lib/mock-data';
import CurrentPath from '@/components/dashboard/current-path';
import ProgressOverview from '@/components/dashboard/progress-overview';
import RecommendationForm from '@/components/dashboard/recommendation-form';
import MyResources from '@/components/dashboard/my-resources';
import { useUser } from '@/firebase';

export default function DashboardPage() {
  const { user } = useUser();
  const incompleteModule = currentLearningPath.modules.find(m => !m.completed)?.title;
  const studentProgressSummary = `Completed ${progress.completed} of ${progress.total} modules. Current focus is on '${incompleteModule}'.`;

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Explorer';

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <header>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {displayName}! Here's your progress.</p>
      </header>
      
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <CurrentPath path={currentLearningPath} />
          <RecommendationForm 
            studentProgress={studentProgressSummary}
            learningPath={currentLearningPath.title}
          />
        </div>
        <div className="lg:col-span-1 flex flex-col gap-8">
          <ProgressOverview progress={progress} />
          <MyResources resources={resources.slice(0, 3)} />
        </div>
      </main>
    </div>
  );
}
