'use server';

/**
 * @fileOverview An AI agent to dynamically adjust the hero section's headline and subheadline copy for optimal conversion rates.
 *
 * - optimizeHeadline - A function that handles the headline optimization process.
 * - HeadlineOptimizationInput - The input type for the optimizeHeadline function.
 * - HeadlineOptimizationOutput - The return type for the optimizeHeadline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HeadlineOptimizationInputSchema = z.object({
  currentHeadline: z.string().describe('The current main headline.'),
  currentSubheadline: z.string().describe('The current subheadline.'),
  performanceMetrics: z
    .object({
      conversionRate: z.number().describe('The current conversion rate.'),
      bounceRate: z.number().describe('The current bounce rate.'),
      timeOnPage: z.number().describe('The average time spent on the page (seconds).'),
    })
    .describe('Real-time performance metrics for the hero section.'),
  targetAudience: z.string().describe('Description of the target audience.'),
  keywords: z.string().describe('Relevant keywords for the real estate SaaS platform.'),
});
export type HeadlineOptimizationInput = z.infer<typeof HeadlineOptimizationInputSchema>;

const HeadlineOptimizationOutputSchema = z.object({
  optimizedHeadline: z.string().describe('The optimized main headline.'),
  optimizedSubheadline: z.string().describe('The optimized subheadline.'),
  reasoning: z
    .string()
    .describe('Explanation of why the new headlines are expected to perform better.'),
});
export type HeadlineOptimizationOutput = z.infer<typeof HeadlineOptimizationOutputSchema>;

export async function optimizeHeadline(input: HeadlineOptimizationInput): Promise<HeadlineOptimizationOutput> {
  return optimizeHeadlineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'headlineOptimizationPrompt',
  input: {schema: HeadlineOptimizationInputSchema},
  output: {schema: HeadlineOptimizationOutputSchema},
  prompt: `You are an expert copywriter specializing in high-conversion headlines for SaaS products.

  Given the current headline, subheadline, performance metrics, target audience, and keywords, generate optimized headlines and subheadlines that are expected to improve conversion rates.

  Current Headline: {{{currentHeadline}}}
  Current Subheadline: {{{currentSubheadline}}}
  Performance Metrics: Conversion Rate: {{{performanceMetrics.conversionRate}}}, Bounce Rate: {{{performanceMetrics.bounceRate}}}, Time on Page: {{{performanceMetrics.timeOnPage}}}
  Target Audience: {{{targetAudience}}}
  Keywords: {{{keywords}}}

  Consider the following:
  - Keep the headline concise and impactful.
  - Highlight the key benefits of the BrokBuddy platform.
  - Tailor the messaging to resonate with the target audience.
  - Use keywords to improve SEO and relevance.
  - Aim for a tone that is premium, light, airy, and modern.

  Explain your reasoning for the changes.

  Output the optimized headline, subheadline, and your reasoning in the requested JSON format.
`,
});

const optimizeHeadlineFlow = ai.defineFlow(
  {
    name: 'optimizeHeadlineFlow',
    inputSchema: HeadlineOptimizationInputSchema,
    outputSchema: HeadlineOptimizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
