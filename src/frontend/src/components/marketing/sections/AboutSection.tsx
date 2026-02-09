import { Section } from '../Section';
import { CheckCircle2 } from 'lucide-react';

export function AboutSection() {
  const values = [
    'Customer-centric approach',
    'Innovation and excellence',
    'Transparent communication',
    'Proven track record',
  ];

  return (
    <Section id="about" className="bg-muted/20">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            About <span className="text-accent">OneSource</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            We are a team of passionate professionals dedicated to helping businesses achieve their goals through innovative solutions and strategic thinking.
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            With years of experience and a commitment to excellence, we've helped hundreds of companies transform their operations and reach new heights of success.
          </p>
          <ul className="space-y-4">
            {values.map((value, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-base text-foreground font-medium">{value}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 p-8 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl lg:text-7xl font-bold text-accent mb-4">500+</div>
              <div className="text-xl lg:text-2xl font-semibold text-foreground mb-2">Happy Clients</div>
              <div className="text-base text-muted-foreground">Across 30+ countries</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
