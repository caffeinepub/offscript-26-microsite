import { Heart, Copy, Check } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'unknown-app';

  const [siteUrl, setSiteUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setSiteUrl(window.location.origin);
    }
  }, []);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  return (
    <footer className="bg-black border-t border-accent/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/assets/generated/logo-offscript-s.dim_512x512.png"
              alt="OffScript Logo"
              className="h-12 w-12 object-contain"
            />
            <span className="font-display text-2xl font-bold text-accent">
              OFFSCRIPT'26
            </span>
          </div>
          
          <p className="text-muted-foreground max-w-md">
            Four days. One jungle. Zero filters. When the script ends, the story begins.
          </p>

          {/* Share Section */}
          {siteUrl && (
            <div className="w-full max-w-2xl pt-4 pb-2">
              <div className="bg-charcoal/50 border border-accent/20 rounded-lg p-4 space-y-3">
                <p className="text-sm font-medium text-accent">Share this site</p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="flex-1 bg-black/50 border border-accent/10 rounded px-3 py-2 text-sm text-muted-foreground break-all text-left">
                    {siteUrl}
                  </div>
                  <Button
                    onClick={handleCopyUrl}
                    variant="outline"
                    size="sm"
                    className="border-accent/30 hover:bg-accent/10 hover:border-accent/50 transition-colors shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 mr-2" />
                        Copy URL
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground/70">
                  Want a custom domain? Check the CUSTOM_DOMAIN_SETUP.md guide in the project root.
                </p>
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-accent/20 w-full">
            <div className="flex flex-col md:flex-row justify-center items-center gap-4">
              <p className="text-sm text-muted-foreground">
                © {currentYear} OffScript'26. All rights reserved.
              </p>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                Built with <Heart className="h-4 w-4 text-accent fill-accent" /> using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition-colors underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
