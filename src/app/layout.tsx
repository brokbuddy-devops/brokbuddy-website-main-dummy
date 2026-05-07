
"use client";

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import StaggeredMenu from '@/components/StaggeredMenu';
import { ThemeProvider } from '@/components/theme-provider';
import { Footer } from '@/components/Footer';
import { AnimatedLogoSection } from '@/components/WhoWeAre';
import { BackToTopButton } from '@/components/BackToTopButton';
import { NavigationProvider } from '@/context/NavigationContext';
import { JourneyHud } from '@/components/JourneyHud';
import { SmoothScroll } from '@/components/SmoothScroll';
import { inter, sora } from '@/lib/fonts';

const menuItems = [
  { label: 'Home', ariaLabel: 'Go to homepage', link: '/' },
  { label: 'Services', ariaLabel: 'View our services', link: '/#services' },
  { label: 'Plans', ariaLabel: 'See our plans', link: '/#pricing' },
  { label: 'About', ariaLabel: 'Learn about us', link: '/about' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' },
];

const socialItems = [
  { label: 'LinkedIn', link: 'https://linkedin.com' },
  { label: 'Email', link: 'mailto:info@brokbuddy.com' },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isBrochurePage = pathname?.startsWith('/brochure') ?? false;
  const shouldShowHud = !['/terms', '/privacy', '/refund-policy'].includes(pathname);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>BrokBuddy - Effortless Property Management</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Boost sales with smart property management, unified comms, and AI automation." />
      </head>
      <body className={`${inter.variable} ${sora.variable} font-body antialiased relative w-full overflow-x-hidden`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme={isBrochurePage ? 'light' : undefined}
          disableTransitionOnChange
        >
          <NavigationProvider>
            <SmoothScroll>
              <StaggeredMenu
                logoComponent={
                  <div className="relative w-20 h-12">
                    <Image
                      src="/assets/brokbuddy_logo.png"
                      alt="BrokBuddy Logo"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                }
                items={menuItems}
                socialItems={socialItems}
                displaySocials={true}
                displayItemNumbering={false}
                isFixed={true}
              />
              {children}
              <AnimatedLogoSection />
              <Footer />
              <BackToTopButton />
              <Toaster />
              {shouldShowHud && <JourneyHud />}
            </SmoothScroll>
          </NavigationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
