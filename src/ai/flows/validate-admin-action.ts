'use server';

/**
 * @fileOverview This file defines a Genkit flow for validating admin actions related to order and inventory management.
 *
 * It uses AI to check stock levels, compare order quantities, and apply business rules to prevent stock inconsistencies.
 *
 * @exports validateAdminAction - An async function that validates admin actions.
 * @exports ValidateAdminActionInput - The input type for the validateAdminAction function.
 * @exports ValidateAdminActionOutput - The output type for the validateAdminAction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the validateAdminAction flow
const ValidateAdminActionInputSchema = z.object({
  actionType: z
    .enum(['MARK_ORDER_PAID', 'CANCEL_ORDER'])
    .describe('The type of admin action being performed.'),
  orderId: z.string().describe('The ID of the order being affected.'),
  orderQuantity: z
    .number()
    .describe('The quantity of items in the order.'),
  productId: z.string().describe('The ID of the product being affected.'),
  currentStockLevel: z
    .number()
    .describe('The current stock level of the product.'),
  businessRules: z
    .string()
    .describe('The relevant business rules to apply to the action.'),
});

export type ValidateAdminActionInput = z.infer<
  typeof ValidateAdminActionInputSchema
>;

// Define the output schema for the validateAdminAction flow
const ValidateAdminActionOutputSchema = z.object({
  isValid: z
    .boolean()
    .describe(
      'Whether the admin action is valid according to stock levels and business rules.'
    ),
  reason: z
    .string()
    .optional()
    .describe('The reason the action is invalid, if applicable.'),
});

export type ValidateAdminActionOutput = z.infer<
  typeof ValidateAdminActionOutputSchema
>;

// Define the validateAdminAction function that calls the flow
export async function validateAdminAction(
  input: ValidateAdminActionInput
): Promise<ValidateAdminActionOutput> {
  return validateAdminActionFlow(input);
}

// Define the prompt for validating admin actions
const validateAdminActionPrompt = ai.definePrompt({
  name: 'validateAdminActionPrompt',
  input: {schema: ValidateAdminActionInputSchema},
  output: {schema: ValidateAdminActionOutputSchema},
  prompt: `You are an AI assistant that validates admin actions related to order and inventory management.

  Based on the action type, order details, current stock level, and business rules, determine if the action is valid.

  Action Type: {{{actionType}}}
  Order ID: {{{orderId}}}
  Order Quantity: {{{orderQuantity}}}
  Product ID: {{{productId}}}
  Current Stock Level: {{{currentStockLevel}}}
  Business Rules: {{{businessRules}}}

  Respond with a JSON object indicating whether the action is valid and, if not, the reason.
  `,
});

// Define the Genkit flow for validating admin actions
const validateAdminActionFlow = ai.defineFlow(
  {
    name: 'validateAdminActionFlow',
    inputSchema: ValidateAdminActionInputSchema,
    outputSchema: ValidateAdminActionOutputSchema,
  },
  async input => {
    const {output} = await validateAdminActionPrompt(input);
    return output!;
  }
);
