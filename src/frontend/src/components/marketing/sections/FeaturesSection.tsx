import { Section } from '../Section';
import { Sparkles, Clock, Award, HeadphonesIcon } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: Sparkles,
      title: 'Innovative Approach',
      description: 'We leverage the latest technologies and methodologies to deliver cutting-edge solutions.',
    },
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising on quality or attention to detail.',
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: 'Track record of success with measurable outcomes and satisfied clients.',
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Support',
      description: 'Round-the-clock assistance to ensure your business never misses a beat.',
    },
  ];

  return (
    <Section id="features" className="bg-muted/20">
      <div className="text-center mb-12 lg:mb-16">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
          Why Choose <span className="text-accent">Us</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          We combine expertise, innovation, and dedication to deliver exceptional value to our clients.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors group-hover:scale-110 duration-300">
                <Icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
