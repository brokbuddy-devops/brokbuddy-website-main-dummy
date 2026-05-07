
'use client';

import { motion } from 'framer-motion';

const BlurIn = ({
  word,
  className,
  variant,
  duration = 1,
  delay = 0,
}: {
  word: string;
  className?: string;
  variant?: 'blur' | 'slide';
  duration?: number;
  delay?: number;
}) => {
  const defaultVariants = {
    hidden: { filter: 'blur(10px)', opacity: 0 },
    visible: { filter: 'blur(0px)', opacity: 1 },
  };

  const slideVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const variantsToUse = variant === 'slide' ? slideVariants : defaultVariants;

  return (
    <motion.h1
      initial="hidden"
      animate="visible"
      transition={{ duration, delay }}
      variants={variantsToUse}
      className={className}
    >
      {word}
    </motion.h1>
  );
};

export default BlurIn;
