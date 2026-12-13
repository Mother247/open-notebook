'use client'

import Link from 'next/link'
import { format, parseISO } from 'date-fns'

import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { useTranslation } from '@/lib/hooks/use-translation'
import { getDateLocale } from '@/lib/utils/date-locale'
import { NotebookResponse } from '@/lib/types/api'
import { groupByCourse } from './group-by-course'

interface DateOverviewProps {
  notebooks?: NotebookResponse[]
  isLoading: boolean
}

export function DateOverview({ notebooks, isLoading }: DateOverviewProps) {
  const { t, language } = useTranslation()
  const locale = getDateLocale(language)

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  const groups = groupByCourse(notebooks ?? [])

  if (groups.length === 0) {
    return <p className="text-muted-foreground">{t('common.noMatches')}</p>
  }

  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <section key={group.course ?? ''} className="space-y-3">
          <h2 className="font-display text-lg font-bold">
            {group.course ?? t('notebooks.noCourse')}
          </h2>
          <ol className="space-y-2">
            {group.notebooks.map((notebook) => (
              <li key={notebook.id}>
                <Link
                  href={`/notebooks/${encodeURIComponent(notebook.id)}`}
                  className="flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-md border p-3 hover:bg-muted"
                >
                  <span className="w-28 shrink-0 font-display font-bold tabular-nums">
                    {notebook.lesson_date
                      ? format(parseISO(notebook.lesson_date), 'P', { locale })
                      : t('notebooks.noDate')}
                  </span>
                  <span className="min-w-0 flex-1 basis-48">
                    <span className="block font-medium break-words">{notebook.name}</span>
                    {notebook.description && (
                      <span className="block line-clamp-1 text-sm text-muted-foreground">
                        {notebook.description}
                      </span>
                    )}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {t('navigation.sources')}: {notebook.source_count} · {t('common.notes')}: {notebook.note_count}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
