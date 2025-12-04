import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Presentation, Video, ArrowRight } from "lucide-react";
import Link from 'next/link';

type Resource = {
  id: number;
  type: string;
  title: string;
  length: string;
};

const resourceIcons: { [key: string]: React.ElementType } = {
  document: FileText,
  presentation: Presentation,
  video: Video,
};

export default function MyResources({ resources }: { resources: Resource[] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle>Your Resources</CardTitle>
        <Button variant="ghost" size="sm" asChild>
            <Link href="/resources">View all <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {resources.map((resource) => {
            const Icon = resourceIcons[resource.type] || FileText;
            return (
              <li key={resource.id} className="flex items-start gap-4">
                <div className="p-2 bg-accent rounded-md">
                    <Icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <p className="font-medium">{resource.title}</p>
                    <p className="text-sm text-muted-foreground">{resource.length}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
