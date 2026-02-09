import { Section } from '../Section';
import { Lightbulb, Target, Zap, Users, TrendingUp, Shield } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export function ServicesSection() {
  const services = [
    {
      icon: Lightbulb,
      title: 'Strategic Consulting',
      description: 'Expert guidance to help you navigate complex business challenges and identify growth opportunities.',
    },
    {
      icon: Target,
      title: 'Digital Transformation',
      description: 'Modernize your operations with cutting-edge technology and streamlined processes.',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Maximize efficiency and productivity across all areas of your business.',
    },
    {
      icon: Users,
      title: 'Team Development',
      description: 'Build high-performing teams through training, coaching, and leadership development.',
    },
    {
      icon: TrendingUp,
      title: 'Growth Strategy',
      description: 'Data-driven strategies to accelerate your business growth and market expansion.',
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Protect your business with comprehensive risk assessment and mitigation strategies.',
    },
  ];

  return (
    <Section id="services">
      <div className="text-center mb-12 lg:mb-16">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
          Our <span className="text-accent">Services</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Comprehensive solutions tailored to meet your unique business needs and drive sustainable growth.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
