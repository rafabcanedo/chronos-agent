import { z } from 'zod'

export const signInSchema = z.object({
  username: z.string().min(1, 'Username required'),
  password: z.string().min(1, 'Password required'),
})

export type SignInFormData = z.infer<typeof signInSchema>
