
"use client";

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AnimatedBotIcon } from '@/components/AnimatedBotIcon';
import { cn } from '@/lib/utils';
import { AnimatedSendIcon } from './AnimatedSendIcon';
import { AnimatedLinkIcon } from './AnimatedLinkIcon';
import { AnimatedUserProfileIcon } from './AnimatedUserProfileIcon';

export function AiPoweredSystem() {
  const [isExchanged, setIsExchanged] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsExchanged(prev => !prev);
    }, 3000); // Toggles every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="flex items-center justify-center w-full h-full"
    >
      <div className="p-0 w-full">
        <div className="bg-transparent rounded-xl overflow-hidden">
          <div className="p-4 sm:p-6 min-h-[280px] flex flex-col">
            {/* Chat messages */}
            <div className="flex-grow space-y-4 overflow-hidden relative">
              <div className={cn("space-y-4 transition-all duration-1000 ease-in-out", isExchanged ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100')}>
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 border-2 border-primary">
                    <AvatarFallback className="bg-primary/20">
                      <AnimatedBotIcon />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-primary/90 rounded-lg rounded-tl-none p-3 max-w-sm">
                    <p className="text-sm text-primary-foreground">
                      Hi, BrokBuddy Agent here! How can I help?
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 justify-end">
                  <div className="bg-secondary rounded-lg rounded-tr-none p-3 max-w-sm">
                    <p className="text-sm text-foreground">
                      I need help setting up property feeds.
                    </p>
                  </div>
                  <AnimatedUserProfileIcon />
                </div>
              </div>

              <div className={cn("space-y-4 absolute top-0 left-0 w-full transition-all duration-1000 ease-in-out", isExchanged ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0')}>
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 border-2 border-primary">
                    <AvatarFallback className="bg-primary/20">
                      <AnimatedBotIcon />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-primary/90 rounded-lg rounded-tl-none p-3 max-w-sm">
                    <p className="text-sm text-primary-foreground">
                      No problem! A tech specialist will contact you shortly to provide personalized assistance with your property feeds. Is there anything else I can help with?
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 justify-end">
                  <div className="bg-secondary rounded-lg rounded-tr-none p-3 max-w-sm">
                    <p className="text-sm text-foreground">
                      Thank you
                    </p>
                  </div>
                  <AnimatedUserProfileIcon />
                </div>
              </div>
            </div>

            {/* Chat input */}
            <div className="relative mt-auto">
              <Input
                placeholder="Type your message..."
                className="w-full bg-white text-black placeholder:text-gray-500 pr-24 rounded-full"
                disabled
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-500 hover:text-black"
                >
                  <AnimatedLinkIcon />
                </Button>
                <AnimatedSendIcon />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
