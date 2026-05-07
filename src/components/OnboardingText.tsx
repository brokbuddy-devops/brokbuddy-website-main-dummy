
'use client';

import { motion } from 'framer-motion';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const users = [
  { name: 'Andrea Piacquadio', src: 'https://i.pravatar.cc/100?img=33' },
  { name: 'Vince Fleming', src: 'https://i.pravatar.cc/100?img=47' },
  { name: 'Christina Morillo', src: 'https://i.pravatar.cc/100?img=12' },
];


export function OnboardingText() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const socialProofVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: 0.2, // Staggered delay will be applied on top of this
      },
    },
  }

  return (
    <motion.div
      className="flex flex-col gap-8 text-foreground"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <motion.h2
        className="text-4xl text-center md:text-6xl font-bold tracking-tight"
        variants={itemVariants}
      >
        Onboarding made
        <br />
        <span className="hero-gradient-text inline-block">
          Effortless.
        </span>
      </motion.h2>
      <motion.p
        className="text-lg md:text-xl text-center text-muted-foreground max-w-3xl mx-auto"
        variants={itemVariants}
      >
        We handle the heavy lifting so you can focus on closing deals. From
        configuration to launch, we get you live in record time.
      </motion.p>

      {/* Social Proof Pill */}
      {/* <motion.div
        variants={socialProofVariant}
        className="mt-8 flex items-center gap-4"
      >
        <TooltipProvider>
          <div className="flex items-center -space-x-4 bg-background dark:bg-neutral-900 p-2 rounded-full w-fit">
            {users.map((user, i) => (
              <Tooltip key={i}>
                <TooltipTrigger>
                  <img
                    src={user.src}
                    alt={user.name}
                    className="w-10 h-10 rounded-full border-2 border-background dark:border-neutral-900 object-cover transition-transform duration-200"
                  />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{user.name}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-foreground">Trusted by Agencies</span>
          <span className="text-xs text-muted-foreground">4.9/5 Average Rating</span>
        </div>
      </motion.div> */}
    </motion.div>
  );
}
