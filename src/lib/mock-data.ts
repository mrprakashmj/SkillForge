export const currentLearningPath = {
  title: 'Advanced Frontend Development',
  description: 'Master modern frontend technologies including React, Next.js, and GraphQL.',
  modules: [
    { title: 'React Hooks Deep Dive', completed: true },
    { title: 'State Management with Redux Toolkit', completed: true },
    { title: 'Next.js for Production', completed: false },
    { title: 'GraphQL and Apollo Client', completed: false },
  ],
};

export const progress = {
  completed: 2,
  total: 4,
  percentage: 50,
};

export const resources = [
  { id: 1, type: 'video', title: 'Official Next.js Crash Course', length: '45min' },
  { id: 2, type: 'document', title: 'React Hooks Documentation', length: '30min read' },
  { id: 3, type: 'presentation', title: 'GraphQL Summit 2023 Keynote', length: '25min' },
  { id: 4, type: 'video', title: 'Building a Fullstack App with TRPC', length: '1h 20min' },
  { id: 5, type: 'document', title: 'Advanced TypeScript Patterns', length: '1h read' },
  { id: 6, type: 'video', title: 'Docker for Web Developers', length: '55min' },
];

export const learningPaths = [
    {
        id: 1,
        title: 'Advanced Frontend Development',
        description: 'Master modern frontend technologies including React, Next.js, and GraphQL.',
        studentCount: 15,
        moduleCount: 4,
        tags: ['React', 'Next.js', 'GraphQL', 'TypeScript'],
    },
    {
        id: 2,
        title: 'Backend with Node.js and Express',
        description: 'Learn to build robust and scalable backend systems.',
        studentCount: 22,
        moduleCount: 6,
        tags: ['Node.js', 'Express', 'MongoDB', 'REST API'],
    },
    {
        id: 3,
        title: 'DevOps Essentials',
        description: 'CI/CD, Docker, and Kubernetes fundamentals.',
        studentCount: 12,
        moduleCount: 5,
        tags: ['Docker', 'Kubernetes', 'CI/CD', 'Jenkins'],
    }
];

export const analyticsData = {
    overallProgress: [
        { month: 'Jan', progress: 10 },
        { month: 'Feb', progress: 25 },
        { month: 'Mar', progress: 40 },
        { month: 'Apr', progress: 50 },
        { month: 'May', progress: 65 },
        { month: 'Jun', progress: 75 },
    ],
    timeSpent: [
        { day: 'Mon', hours: 2 },
        { day: 'Tue', hours: 3 },
        { day: 'Wed', hours: 1.5 },
        { day: 'Thu', hours: 4 },
        { day: 'Fri', hours: 2.5 },
        { day: 'Sat', hours: 5 },
        { day: 'Sun', hours: 1 },
    ],
    completionRate: 78
}
