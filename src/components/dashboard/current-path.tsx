import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle } from "lucide-react";

type Module = {
  title: string;
  completed: boolean;
};

type LearningPath = {
  title: string;
  description: string;
  modules: Module[];
};

export default function CurrentPath({ path }: { path: LearningPath }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Learning Path</CardTitle>
        <CardDescription>{path.title}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-6 text-muted-foreground">{path.description}</p>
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
  );
}
