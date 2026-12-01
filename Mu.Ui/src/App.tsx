import { useGetLessons } from '@/api/generated/lessons/lessons'
import { Button } from '@/components/ui/button'

// Setup smoke test: Orval hook -> TanStack Query -> Vite proxy -> Mu.Api.
// Replace with the calendar.
function App() {
  const { data, isPending, isError, refetch } = useGetLessons()

  return (
    <main className="mx-auto max-w-2xl p-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">MathUp – lekcje</h1>
        <Button onClick={() => refetch()}>Odśwież</Button>
      </div>

      {isPending && <p>Ładowanie…</p>}
      {isError && <p className="text-destructive">Nie udało się pobrać lekcji.</p>}

      <ul className="space-y-2">
        {data?.data.map((lesson) => (
          <li key={lesson.id} className="rounded-lg border p-3">
            <span className="font-medium">{lesson.student?.fullname ?? '—'}</span>
            <span className="ml-2 text-muted-foreground">
              {new Date(lesson.dateOfLesson).toLocaleString('pl-PL')}
            </span>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
