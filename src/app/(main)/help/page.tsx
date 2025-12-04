import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function HelpPage() {
  const faqs = [
    {
      question: "How do I create a new learning path?",
      answer: "Navigate to the 'Learning Paths' page from the sidebar and click the 'Create New Path' button. Fill out the required information and add modules to get started.",
    },
    {
      question: "How do I upload a resource?",
      answer: "Go to the 'Resources' page and click the 'Upload Resource' button. You can upload files like documents, presentations, and videos.",
    },
    {
      question: "Where can I see my progress?",
      answer: "Your progress is displayed on the main dashboard. You can see your overall progress percentage and a breakdown of completed modules for your current learning path.",
    },
    {
      question: "How does the AI recommendation work?",
      answer: "The AI recommender on your dashboard analyzes your current progress and learning path to suggest relevant resources that can help you enhance your understanding of the topics.",
    },
    {
        question: "How do I log out?",
        answer: "You can log out by clicking on your profile at the bottom of the sidebar and selecting 'Log out' from the dropdown menu, or by going to the 'Settings' page and clicking the 'Log out' button."
    }
  ];

  return (
    <div className="p-4 md:p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold">Help & Support</h1>
        <p className="text-muted-foreground">
          Find answers to frequently asked questions.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>
            If you can't find the answer you're looking for, please contact support.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
