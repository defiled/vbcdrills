import { z } from 'zod';

export const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced'], {
    message: 'Please select a skill level'
  }),
  comments: z.string().optional(),
  paymentOption: z.enum(['pay-now', 'pay-at-session'], {
    message: 'Please select a payment option'
  })
});

export type SignupFormData = z.infer<typeof signupSchema>;