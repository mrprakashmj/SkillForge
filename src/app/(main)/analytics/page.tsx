import { analyticsData } from "@/lib/mock-data";
import ProgressChart from "@/components/analytics/progress-chart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function AnalyticsPage() {
    return (
        <div className="p-4 md:p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold">Analytics</h1>
                <p className="text-muted-foreground">
                    Track student progress and learning outcomes.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="flex flex-col items-center justify-center">
                    <CardHeader>
                        <CardTitle className="text-center">Completion Rate</CardTitle>
                        <CardDescription>Average across all paths</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <div className="relative h-40 w-40">
                            <svg width="160" height="160" viewBox="0 0 36 36" className="transform -rotate-90">
                                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="hsl(var(--secondary))"
                                    strokeWidth="3" />
                                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                    fill="none"
                                    stroke="hsl(var(--primary))"
                                    strokeWidth="3"
                                    strokeDasharray={`${analyticsData.completionRate}, 100`} 
                                    strokeLinecap="round" />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-4xl font-bold">{analyticsData.completionRate}%</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="lg:col-span-2">
                    <ProgressChart 
                        data={analyticsData.overallProgress} 
                        title="Overall Progress Over Time"
                        description="Monthly progress percentage"
                        dataKey="progress" 
                        xAxisKey="month" 
                    />
                </div>
            </div>
            
            <ProgressChart 
                data={analyticsData.timeSpent} 
                title="Time Spent Learning" 
                description="Hours spent in the last week"
                dataKey="hours" 
                xAxisKey="day" 
            />
        </div>
    );
}
