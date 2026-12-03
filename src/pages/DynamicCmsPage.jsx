import { FileText } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useGet } from '@/hooks'
import { ENDPOINTS } from '@/lib/endpoints'
import { FALLBACK_CMS_PAGES } from '@/lib/fallbackData'

export function DynamicCmsPage({ slug }) {
  const { data: page, isLoading } = useGet({
    queryKey: ['cms-page', slug],
    url: ENDPOINTS.pages.bySlug(slug),
    fallbackData: FALLBACK_CMS_PAGES[slug],
    allowStaticFallback: true,
    enabled: Boolean(slug),
  })

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-44 w-full rounded-xl" />
        <Skeleton className="h-44 w-full rounded-xl" />
      </div>
    )
  }

  if (!page) {
    return (
      <div className="py-16 text-center text-muted-foreground">
        Page content is not available right now.
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-3 border-b pb-6">
        <Badge variant="secondary" className="gap-1.5">
          <FileText className="size-3.5" />
          Updated {page.updatedAt || 'Recently'}
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{page.title}</h1>
        {page.subtitle && <p className="text-muted-foreground">{page.subtitle}</p>}
      </div>

      {Array.isArray(page.stats) && page.stats.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {page.stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5 text-center">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="space-y-4">
        {(page.sections || []).map((section, idx) => (
          <Card key={section.heading ?? idx}>
            <CardHeader>
              <CardTitle className="text-lg">{section.heading}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted-foreground">
              {section.body}
            </CardContent>
          </Card>
        ))}
      </div>

      {Array.isArray(page.faqs) && page.faqs.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xl font-bold">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible>
            {page.faqs.map((faq, idx) => (
              <AccordionItem key={faq.question ?? idx} value={`faq-${idx}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  )
}
