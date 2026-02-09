import { Section } from '../Section';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function FaqSection() {
  const faqs = [
    {
      question: 'What services do you offer?',
      answer: 'We offer a comprehensive range of services including strategic consulting, digital transformation, performance optimization, team development, growth strategy, and risk management. Each service is tailored to meet your specific business needs.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary depending on scope and complexity. Most projects range from 4-12 weeks. We provide detailed timelines during our initial consultation and keep you updated throughout the process.',
    },
    {
      question: 'Do you work with businesses of all sizes?',
      answer: 'Yes! We work with startups, small businesses, and large enterprises. Our solutions are scalable and customized to fit organizations of any size and industry.',
    },
    {
      question: 'What is your pricing model?',
      answer: 'We offer flexible pricing models including project-based, retainer, and hourly rates. Pricing depends on the scope of work, timeline, and specific requirements. Contact us for a customized quote.',
    },
    {
      question: 'How do I get started?',
      answer: 'Getting started is easy! Simply reach out through our contact form or email us directly. We\'ll schedule a free consultation to discuss your needs and how we can help achieve your goals.',
    },
  ];

  return (
    <Section id="faq" className="bg-muted/20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about our services and process.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-background border border-border/50 rounded-lg px-6 hover:shadow-md transition-shadow"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-accent hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
