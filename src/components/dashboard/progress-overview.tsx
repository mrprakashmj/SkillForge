import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type ProgressData = {
  percentage: number;
  completed: number;
  total: number;
};

export default function ProgressOverview({ progress }: { progress: ProgressData }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Progress Overview</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex justify-between items-baseline">
            <p className="text-muted-foreground">Overall Progress</p>
            <span className="text-2xl font-bold text-primary">{progress.percentage}%</span>
        </div>
        <Progress value={progress.percentage} className="h-3" />
        <p className="text-sm text-muted-foreground text-center pt-2">
            You've completed {progress.completed} of {progress.total} modules. Keep it up!
        </p>
      </CardContent>
    </Card>
  );
}
