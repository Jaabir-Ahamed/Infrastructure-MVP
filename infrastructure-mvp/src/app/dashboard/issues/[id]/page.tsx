import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import Image from 'next/image'

export const dynamic = 'force-dynamic'

function getSeverityVariant(severity: string) {
  switch (severity) {
    case 'High':
      return 'destructive'
    case 'Medium':
      return 'default'
    case 'Low':
      return 'secondary'
    default:
      return 'default'
  }
}

function getStatusVariant(status: string) {
  switch (status) {
    case 'Resolved':
      return 'secondary'
    case 'In Progress':
      return 'default'
    case 'Reported':
      return 'outline'
    default:
      return 'outline'
  }
}

export default async function IssueDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: issue, error } = await supabase
    .from('infrastructure_issues')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !issue) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/dashboard">
          <Button variant="ghost">← Back to Issues</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-2xl">{issue.title}</CardTitle>
              <div className="flex gap-2">
                <Badge variant={getSeverityVariant(issue.severity)}>
                  {issue.severity}
                </Badge>
                <Badge variant={getStatusVariant(issue.status)}>
                  {issue.status}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Image */}
          <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-neutral-100">
            <Image
              src={issue.image_url}
              alt={issue.title}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Description */}
          {issue.description && (
            <div className="space-y-2">
              <h3 className="font-semibold">Description</h3>
              <p className="text-sm text-neutral-600">{issue.description}</p>
            </div>
          )}

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4 rounded-lg border bg-neutral-50 p-4">
            <div>
              <p className="text-sm font-medium text-neutral-900">Location</p>
              <p className="font-mono text-xs text-neutral-600">
                {issue.latitude.toFixed(6)}, {issue.longitude.toFixed(6)}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-900">Reported</p>
              <p className="text-sm text-neutral-600">
                {new Date(issue.created_at).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
            {issue.updated_at && (
              <div>
                <p className="text-sm font-medium text-neutral-900">Last Updated</p>
                <p className="text-sm text-neutral-600">
                  {new Date(issue.updated_at).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            )}
          </div>

          {/* Map Placeholder */}
          <div className="space-y-2">
            <h3 className="font-semibold">Location Map</h3>
            <div className="flex h-64 items-center justify-center rounded-lg border border-dashed bg-neutral-50">
              <p className="text-sm text-neutral-600">
                Map integration coming in Day 2
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

