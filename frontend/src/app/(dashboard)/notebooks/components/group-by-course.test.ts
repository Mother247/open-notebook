import { describe, expect, it } from 'vitest'

import { NotebookResponse } from '@/lib/types/api'
import { groupByCourse } from './group-by-course'

const notebook = (name: string, course?: string, lesson_date?: string): NotebookResponse => ({
  id: `notebook:${name}`,
  name,
  description: '',
  archived: false,
  course,
  lesson_date,
  created: '',
  updated: '',
  source_count: 0,
  note_count: 0,
})

describe('groupByCourse', () => {
  it('orders courses and class dates, with missing values last', () => {
    const groups = groupByCourse([
      notebook('loose'),
      notebook('late', 'Visual culture', '2026-10-15'),
      notebook('undated', 'Visual culture'),
      notebook('early', 'Visual culture', '2026-09-03'),
      notebook('art', 'Art education', '2026-11-01'),
    ])

    expect(groups.map((g) => g.course)).toEqual(['Art education', 'Visual culture', null])
    expect(groups[1].notebooks.map((n) => n.name)).toEqual(['early', 'late', 'undated'])
  })
})
