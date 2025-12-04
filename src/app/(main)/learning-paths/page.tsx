'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { learningPaths as initialLearningPaths } from "@/lib/mock-data"
import { PlusCircle, BookOpen, Users, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function LearningPathsPage() {
  const [learningPaths, setLearningPaths] = React.useState(initialLearningPaths);
  const [open, setOpen] = React.useState(false);
  const [newPath, setNewPath] = React.useState({
    title: '',
    description: '',
    tags: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setNewPath(prev => ({ ...prev, [id]: value }));
  };

  const handleCreatePath = () => {
    if (newPath.title && newPath.description) {
      const newId = Math.max(...learningPaths.map(p => p.id)) + 1;
      const newPathData = {
        id: newId,
        title: newPath.title,
        description: newPath.description,
        studentCount: 0,
        moduleCount: 0,
        tags: newPath.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      };
      setLearningPaths(prev => [newPathData, ...prev]);
      setNewPath({ title: '', description: '', tags: '' });
      setOpen(false);
    }
  };

  return (
    <div className="p-4 md:p-8">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Learning Paths</h1>
          <p className="text-muted-foreground">
            Create and manage custom learning paths for your students.
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="lg">
              <PlusCircle className="mr-2 h-4 w-4" /> Create New Path
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Learning Path</DialogTitle>
              <DialogDescription>
                Fill in the details for your new learning path.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  Title
                </Label>
                <Input
                  id="title"
                  value={newPath.title}
                  onChange={handleInputChange}
                  className="col-span-3"
                  placeholder="e.g. Full-Stack Web Development"
                />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="description" className="text-right pt-2">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={newPath.description}
                  onChange={handleInputChange}
                  className="col-span-3"
                  placeholder="A comprehensive path covering frontend and backend..."
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="tags" className="text-right">
                  Tags
                </Label>
                <Input
                  id="tags"
                  value={newPath.tags}
                  onChange={handleInputChange}
                  className="col-span-3"
                  placeholder="React, Node.js, SQL (comma-separated)"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={handleCreatePath}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {learningPaths.map((path) => (
          <Card key={path.id} className="flex flex-col hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle>{path.title}</CardTitle>
              <CardDescription>{path.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
                <div className="flex flex-wrap gap-2">
                    {path.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center text-sm text-muted-foreground">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5">
                    <Users className="h-4 w-4" />
                    <span>{path.studentCount} Students</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" />
                    <span>{path.moduleCount} Modules</span>
                </div>
              </div>
              <Button variant="outline" size="sm" asChild>
                  <Link href={`/learning-paths/${path.id}`}>
                    View Path <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
