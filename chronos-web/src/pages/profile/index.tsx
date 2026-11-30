import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { useUser } from '@/hooks/useUser'
import { updateUser } from '@/services/user'
import { Navbar } from '@/components/dashboard/navbar'
import { DeleteAccountDialog } from '@/components/profile/delete-account-dialog'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { TextInput } from '@/components/form/text-input'
import { PasswordInput } from '@/components/form/password-input'
import { TOKEN_STORAGE_KEY } from '@/contants'

const schema = z.object({
  username: z.string().min(1, 'Username required'),
  email: z.string().email('Invalid email'),
  password: z.string().optional(),
})

type ProfileFormData = z.infer<typeof schema>

function getInitials(username: string): string {
  return username.slice(0, 2).toUpperCase()
}

export default function Profile() {
  const { theme, toggleTheme } = useTheme()
  const { user, clearUser } = useUser()
  const queryClient = useQueryClient()
  const [deleteOpen, setDeleteOpen] = useState(false)

  const methods = useForm<ProfileFormData>({
    resolver: zodResolver(schema),
  })

  const { handleSubmit, reset, formState: { isDirty } } = methods

  useEffect(() => {
    if (user) {
      reset({ username: user.username, email: user.email, password: '' })
    }
  }, [user, reset])

  const { mutate, isPending } = useMutation({
    mutationFn: (data: ProfileFormData) => updateUser({
      username: data.username,
      email: data.email,
      password: data.password || undefined,
    }),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(['user'], updatedUser)
      reset({ username: updatedUser.username, email: updatedUser.email, password: '' })
    },
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col gap-6 p-6">
        <h1 className="text-xl font-heading font-semibold">Profile</h1>

        <div className="grid grid-cols-2 gap-8">

          <div className="flex flex-col gap-6">
            <Avatar className="size-36">
              <AvatarImage src={`https://github.com/${user?.username}.png`} alt={user?.username} />
              <AvatarFallback className="text-2xl">
                {user ? getInitials(user.username) : '...'}
              </AvatarFallback>
            </Avatar>

            <FormProvider {...methods}>
              <form onSubmit={handleSubmit((data) => mutate(data))} className="flex flex-col gap-4 max-w-sm">
                <h2 className="text-sm font-semibold">Profile details</h2>

                <TextInput name="username" title="Username" label="Your username" />
                <TextInput name="email" title="Email" label="Your email" type="email" />
                <PasswordInput name="password" title="New password" label="Leave blank to keep current" />

                <div className="flex gap-2">
                  <Button type="submit" disabled={isPending || !isDirty}>
                    {isPending ? 'Saving...' : 'Save'}
                  </Button>
                  <Button type="button" variant="destructive" onClick={() => setDeleteOpen(true)}>
                    Delete
                  </Button>
                </div>
              </form>
            </FormProvider>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold">Tools</h2>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={toggleTheme}
              >
                {theme === 'dark' ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
              </Button>
              <span className="text-sm text-muted-foreground">
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </span>
            </div>
          </div>

        </div>
      </main>

      <DeleteAccountDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={() => {
          localStorage.removeItem(TOKEN_STORAGE_KEY)
          clearUser()
        }}
      />
    </div>
  )
}
