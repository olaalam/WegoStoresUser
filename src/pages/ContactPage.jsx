import { zodResolver } from '@hookform/resolvers/zod'
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useMutation } from '@/hooks'
import { useSiteConfig } from '@/hooks/useSiteConfig'
import { ENDPOINTS } from '@/lib/endpoints'
import { contactSchema } from '@/schemas/checkoutSchema'

export function ContactPage() {
  const { data: siteConfig } = useSiteConfig()
  const contact = siteConfig?.footer?.contact

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      f_name: '',
      l_name: '',
      phone: '',
      email: '',
      title: '',
      message: '',
    },
  })

  const sendMessage = useMutation({
    url: ENDPOINTS.contact.submit,
    method: 'post',
    successMessage: 'Message sent! Our support team will get back to you shortly.',
    onSuccess: () => {
      reset()
    },
  })

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="space-y-2">
        <Badge variant="secondary">Customer Support</Badge>
        <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
        <p className="text-sm text-muted-foreground">
          Have a question about an order, brand partnership, or delivery? Reach out below.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4">
          <Card>
            <CardContent className="flex items-start gap-3 p-5">
              <Mail className="mt-0.5 size-5 text-primary" />
              <div>
                <p className="text-sm font-semibold">Email</p>
                <p className="text-sm text-muted-foreground">
                  {contact?.email || 'support@wegostores.com'}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-3 p-5">
              <Phone className="mt-0.5 size-5 text-primary" />
              <div>
                <p className="text-sm font-semibold">Phone</p>
                {contact?.phone ? (
                  <a
                    href={
                      /^https?:\/\//.test(contact.phone)
                        ? contact.phone
                        : `https://wa.me/${contact.phone.replace(/\D/g, '')}`
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary hover:underline"
                  >
                    {contact.phone}
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground">+20 100 555 0199</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-3 p-5">
              <MapPin className="mt-0.5 size-5 text-primary" />
              <div>
                <p className="text-sm font-semibold">Address</p>
                {contact?.mapUrl ? (
                  <a
                    href={contact.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary hover:underline"
                  >
                    {contact.address || 'Smart Village, Building B12, Giza'}
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {contact?.address || 'Smart Village, Building B12, Giza'}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-3 p-5">
              <Clock className="mt-0.5 size-5 text-primary" />
              <div>
                <p className="text-sm font-semibold">Working Hours</p>
                <p className="text-sm text-muted-foreground">
                  {contact?.workingHours || 'Sat – Thu, 9:00 AM – 10:00 PM'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Send a Message</CardTitle>
            <CardDescription>
              Validated with React Hook Form + Zod and submitted via useMutation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit((values) => sendMessage.mutate(values))}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div className="space-y-1.5">
                <Label htmlFor="f_name">First Name</Label>
                <Input id="f_name" {...register('f_name')} placeholder="rerestore" />
                {errors.f_name && (
                  <p className="text-xs text-destructive">{errors.f_name.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="l_name">Last Name</Label>
                <Input id="l_name" {...register('l_name')} placeholder="Ali" />
                {errors.l_name && (
                  <p className="text-xs text-destructive">{errors.l_name.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" {...register('phone')} placeholder="+201012345678" />
                {errors.phone && (
                  <p className="text-xs text-destructive">{errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" {...register('email')} placeholder="you@example.com" />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="title">Subject</Label>
                <Input id="title" {...register('title')} placeholder="Order inquiry" />
                {errors.title && (
                  <p className="text-xs text-destructive">{errors.title.message}</p>
                )}
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  {...register('message')}
                  placeholder="How can we help you today?"
                />
                {errors.message && (
                  <p className="text-xs text-destructive">{errors.message.message}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <Button type="submit" disabled={sendMessage.isPending} className="gap-2">
                  <Send className="size-4" />
                  {sendMessage.isPending ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
