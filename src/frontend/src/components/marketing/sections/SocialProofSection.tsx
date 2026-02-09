import { Section } from '../Section';
import { Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function SocialProofSection() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechCorp',
      content: 'Working with OneSource transformed our business. Their strategic insights and hands-on approach delivered results beyond our expectations.',
      initials: 'SJ',
    },
    {
      name: 'Michael Chen',
      role: 'Founder, StartupHub',
      content: 'The team at OneSource is exceptional. They understood our vision and helped us execute it flawlessly. Highly recommended!',
      initials: 'MC',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Director, GlobalSolutions',
      content: 'Professional, responsive, and results-driven. OneSource has been an invaluable partner in our growth journey.',
      initials: 'ER',
    },
  ];

  return (
    <Section id="social-proof">
      <div className="text-center mb-12 lg:mb-16">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
          What Our <span className="text-accent">Clients Say</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Don't just take our word for it. Here's what our clients have to say about working with us.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="border-border/50 hover:shadow-lg transition-shadow duration-300">
            <CardContent className="pt-6">
              <Quote className="h-8 w-8 text-accent/30 mb-4" />
              <p className="text-base text-muted-foreground mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12 bg-accent/10">
                  <AvatarFallback className="text-accent font-semibold">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
