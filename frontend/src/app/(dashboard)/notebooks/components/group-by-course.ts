import { NotebookResponse } from '@/lib/types/api'

export interface CourseGroup {
  course: string | null
  notebooks: NotebookResponse[]
}

// Courses A–Z with "no course" last; inside a course, oldest class first and
// undated notebooks at the end.
export function groupByCourse(notebooks: NotebookResponse[]): CourseGroup[] {
  const groups = new Map<string | null, NotebookResponse[]>()
  for (const notebook of notebooks) {
    const course = notebook.course || null
    groups.set(course, [...(groups.get(course) ?? []), notebook])
  }

  const compare = (a: string | null, b: string | null) => {
    if (a === b) return 0
    if (a === null) return 1
    if (b === null) return -1
    return a.localeCompare(b)
  }

  return [...groups.entries()]
    .sort(([a], [b]) => compare(a, b))
    .map(([course, items]) => ({
      course,
      notebooks: [...items].sort(
        (a, b) =>
          compare(a.lesson_date || null, b.lesson_date || null) ||
          a.name.localeCompare(b.name)
      ),
    }))
}
