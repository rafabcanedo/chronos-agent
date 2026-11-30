import { z } from 'zod'

export const profileSchema = z.object({
  username: z.string().min(1, 'Username required'),
  email: z.string().email('Invalid email'),
  password: z.string().optional(),
})

export type ProfileFormData = z.infer<typeof profileSchema>
