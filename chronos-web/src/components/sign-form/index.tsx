import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSignIn } from '@/hooks/useSignIn'
import { signInSchema, type SignInFormData } from '@/schemas/sign-in'
import { TextInput } from '@/components/form/text-input'
import { PasswordInput } from '@/components/form/password-input'
import { Button } from '@/components/ui/button'

export function SignInForm() {
  const methods = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  })

  const { signIn, isPending } = useSignIn((message) => {
    methods.setError('root', { message })
  })

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit((data) => signIn(data))}
        className="flex flex-col gap-4 w-full"
      >
        <div className="flex flex-col gap-1 mb-2">
          <h1 className="text-2xl font-heading font-semibold">Signin</h1>
          <p className="text-sm text-muted-foreground">Signin to your Chronos account</p>
        </div>

        <TextInput name="username" title="Username" label="Your username" />
        <PasswordInput name="password" title="Password" label="Your password" />

        {methods.formState.errors.root && (
          <p className="text-xs text-destructive">{methods.formState.errors.root.message}</p>
        )}

        <Button type="submit" className="w-full mt-2" disabled={isPending}>
          {isPending ? 'Signing in...' : 'Login'}
        </Button>
      </form>
    </FormProvider>
  )
}
