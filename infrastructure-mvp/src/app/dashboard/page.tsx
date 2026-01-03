import { createClient } from '@/lib/supabase/server'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import type { InfrastructureIssue } from '@/types/database'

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

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: issues, error } = await supabase
    .from('infrastructure_issues')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Infrastructure Issues</h1>
        </div>
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-800">
          Failed to load issues: {error.message}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Infrastructure Issues</h1>
          <p className="text-sm text-neutral-600">
            View and manage reported infrastructure issues
          </p>
        </div>
        <Link href="/dashboard/submit">
          <Button>+ New Issue</Button>
        </Link>
      </div>

      {!issues || issues.length === 0 ? (
        <div className="rounded-lg border border-dashed border-neutral-300 bg-white p-12 text-center">
          <h3 className="mb-2 text-lg font-semibold text-neutral-900">No issues reported yet</h3>
          <p className="mb-4 text-sm text-neutral-600">
            Get started by submitting your first infrastructure issue.
          </p>
          <Link href="/dashboard/submit">
            <Button>Report First Issue</Button>
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {issues.map((issue: InfrastructureIssue) => (
                <TableRow key={issue.id} className="cursor-pointer hover:bg-neutral-50">
                  <TableCell className="font-medium">{issue.title}</TableCell>
                  <TableCell>
                    <Badge variant={getSeverityVariant(issue.severity)}>
                      {issue.severity}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {issue.latitude.toFixed(4)}, {issue.longitude.toFixed(4)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(issue.status)}>
                      {issue.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-neutral-600">
                    {new Date(issue.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </TableCell>
                  <TableCell>
                    <Link href={`/dashboard/issues/${issue.id}`}>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="text-center text-sm text-neutral-600">
        Showing {issues?.length || 0} {issues?.length === 1 ? 'issue' : 'issues'}
      </div>
    </div>
  )
}

