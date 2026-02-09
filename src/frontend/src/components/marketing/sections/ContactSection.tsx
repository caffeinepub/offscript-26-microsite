import { Section } from '../Section';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';

export function ContactSection() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@onesource.com',
      href: 'mailto:hello@onesource.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
    },
    {
      icon: MapPin,
      label: 'Address',
      value: '123 Business St, Suite 100',
      href: null,
    },
  ];

  return (
    <Section id="contact">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Let's <span className="text-accent">Connect</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your business? Get in touch with us today and let's discuss how we can help you achieve your goals.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <div className="text-sm font-medium text-muted-foreground mb-1">{method.label}</div>
                {method.href ? (
                  <a
                    href={method.href}
                    className="text-base font-semibold text-foreground hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
                  >
                    {method.value}
                  </a>
                ) : (
                  <div className="text-base font-semibold text-foreground">{method.value}</div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl p-8 lg:p-12">
          <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-base text-muted-foreground mb-6 max-w-xl mx-auto">
            Schedule a free consultation with our team and discover how we can help your business thrive.
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = 'mailto:hello@onesource.com'}
            className="text-base sm:text-lg px-8 py-6 font-semibold"
          >
            Schedule Consultation
          </Button>
        </div>
      </div>
    </Section>
  );
}
