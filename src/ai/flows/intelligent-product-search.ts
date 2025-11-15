'use server';

/**
 * @fileOverview A flow for intelligent product search using natural language.
 *
 * - intelligentProductSearch - A function that handles the product search process.
 * - IntelligentProductSearchInput - The input type for the intelligentProductSearch function.
 * - IntelligentProductSearchOutput - The return type for the intelligentProductSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentProductSearchInputSchema = z.object({
  query: z.string().describe('The search query from the user, can be natural language or vague terms.'),
});
export type IntelligentProductSearchInput = z.infer<typeof IntelligentProductSearchInputSchema>;

const IntelligentProductSearchOutputSchema = z.object({
  suggestedProducts: z.array(z.string()).describe('A list of suggested product names that match the user query.'),
});
export type IntelligentProductSearchOutput = z.infer<typeof IntelligentProductSearchOutputSchema>;

export async function intelligentProductSearch(input: IntelligentProductSearchInput): Promise<IntelligentProductSearchOutput> {
  return intelligentProductSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentProductSearchPrompt',
  input: {schema: IntelligentProductSearchInputSchema},
  output: {schema: IntelligentProductSearchOutputSchema},
  prompt: `You are an e-commerce search assistant for a luxury clothing and accessories website.

  The website sells clothing and accessories with a French-inspired, elegant, minimalistic, and premium brand identity.

  When the user enters a search query, even if it is vague or in natural language, you will suggest relevant products from the catalog.

  Consider the user's intent and context when suggesting products.

  Respond with a list of product names that best match the query.

  Query: {{{query}}}
  `,
});

const intelligentProductSearchFlow = ai.defineFlow(
  {
    name: 'intelligentProductSearchFlow',
    inputSchema: IntelligentProductSearchInputSchema,
    outputSchema: IntelligentProductSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
