import { learningPaths, progress as mockProgress, resources } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Circle, Users, BookOpen } from "lucide-react";
import ProgressOverview from "@/components/dashboard/progress-overview";
import MyResources from "@/components/dashboard/my-resources";

// Find a matching learning path including modules from the mock data
const getLearningPathById = (id: number) => {
    const path = learningPaths.find((p) => p.id === id);
    if (!path) return null;

    // Simulate modules for the path for demonstration
    const modules = [
        { title: `Introduction to ${path.tags[0]}`, completed: true },
        { title: `Core Concepts of ${path.tags[0]}`, completed: true },
        { title: `Advanced ${path.tags[1]}`, completed: false },
        { title: `Building a Project with ${path.tags[2]}`, completed: false },
    ];
    if (path.moduleCount > 4) {
        modules.push({ title: 'Special Topic', completed: false });
        modules.push({ title: 'Final Assessment', completed: false });
    }


    return { ...path, modules };
}


export default function LearningPathDetailPage({ params }: { params: { id: string } }) {
  const pathId = parseInt(params.id, 10);
  const path = getLearningPathById(pathId);

  if (!path) {
    notFound();
  }

  const progress = {
      completed: path.modules.filter(m => m.completed).length,
      total: path.modules.length,
      percentage: Math.round((path.modules.filter(m => m.completed).length / path.modules.length) * 100),
  }

  return (
    <div className="p-4 md:p-8 space-y-8">
        <header>
            <h1 className="text-3xl font-bold">{path.title}</h1>
            <p className="text-muted-foreground max-w-3xl mt-2">{path.description}</p>
            <div className="flex gap-6 text-sm text-muted-foreground mt-4">
                <div className="flex items-center gap-1.5">
                    <Users className="h-4 w-4" />
                    <span>{path.studentCount} Students</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" />
                    <span>{path.moduleCount} Modules</span>
                </div>
            </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Modules</CardTitle>
                        <CardDescription>Your curriculum for this learning path.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                        {path.modules.map((module, index) => (
                            <li key={index} className="flex items-center gap-4 p-3 rounded-lg transition-colors hover:bg-accent">
                            {module.completed ? (
                                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                            ) : (
                                <Circle className="h-6 w-6 text-muted-foreground flex-shrink-0" />
                            )}
                            <span className={module.completed ? "text-muted-foreground line-through" : "text-foreground"}>
                                {module.title}
                            </span>
                            </li>
                        ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
             <div className="lg:col-span-1 flex flex-col gap-8">
                <ProgressOverview progress={progress} />
                <MyResources resources={resources.slice(0,3)} />
            </div>
        </main>
    </div>
  );
}
