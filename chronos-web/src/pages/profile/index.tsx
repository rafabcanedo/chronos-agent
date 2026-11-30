import { useEffect, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { LogOutIcon, MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { useUser } from '@/hooks/useUser'
import { useUpdateUser } from '@/hooks/useUpdateUser'
import { useLogout } from '@/hooks/useLogout'
import { profileSchema, type ProfileFormData } from '@/schemas/profile'
import { getInitials } from '@/lib/string'
import { Navbar } from '@/components/dashboard/navbar'
import { DeleteAccountDialog } from '@/components/profile/delete-account-dialog'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { TextInput } from '@/components/form/text-input'
import { PasswordInput } from '@/components/form/password-input'
import { GITHUB_USERNAME } from '@/contants'

export default function Profile() {
  const { theme, toggleTheme } = useTheme()
  const { user } = useUser()
  const [deleteOpen, setDeleteOpen] = useState(false)

  const methods = useForm<ProfileFormData>({ resolver: zodResolver(profileSchema) })
  const { handleSubmit, reset, formState: { isDirty } } = methods

  useEffect(() => {
    if (user) reset({ username: user.username, email: user.email, password: '' })
  }, [user, reset])

  const { updateUser, isPending: isUpdating } = useUpdateUser((updatedUser) => {
    reset({ username: updatedUser.username, email: updatedUser.email, password: '' })
  })

  const { logout, isPending: isLoggingOut } = useLogout()

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col gap-6 p-6">
        <h1 className="text-xl font-heading font-semibold">Profile</h1>

        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-6">
            <Avatar className="size-36">
              <AvatarImage src={`https://github.com/${GITHUB_USERNAME}.png`} alt={GITHUB_USERNAME} />
              <AvatarFallback className="text-2xl">
                {user ? getInitials(user.username) : '...'}
              </AvatarFallback>
            </Avatar>

            <FormProvider {...methods}>
              <form
                onSubmit={handleSubmit((data) => updateUser({
                  username: data.username,
                  email: data.email,
                  password: data.password || undefined,
                }))}
                className="flex flex-col gap-4 max-w-sm"
              >
                <h2 className="text-sm font-semibold">Profile details</h2>

                <TextInput name="username" title="Username" label="Your username" />
                <TextInput name="email" title="Email" label="Your email" type="email" />
                <PasswordInput name="password" title="New password" label="Leave blank to keep current" />

                <div className="flex gap-2">
                  <Button type="submit" disabled={isUpdating || !isDirty}>
                    {isUpdating ? 'Saving...' : 'Save'}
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
              <Button variant="outline" size="icon" onClick={toggleTheme}>
                {theme === 'dark' ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
              </Button>
              <span className="text-sm text-muted-foreground">
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" onClick={() => logout()} disabled={isLoggingOut}>
                <LogOutIcon className="size-4" />
              </Button>
              <span className="text-sm text-muted-foreground">Logout</span>
            </div>
          </div>
        </div>
      </main>

      <DeleteAccountDialog open={deleteOpen} onOpenChange={setDeleteOpen} />
    </div>
  )
}
