import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import MovieGrid from "@/components/home/MovieGrid"
import { getMovies } from "@/lib/api/movies"

interface SearchPageProps {
  searchParams: { q?: string }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const q = (searchParams.q ?? "").trim()
  const { data: all } = await getMovies({ page: 1, limit: 100 })
  const ql = q.toLowerCase()
  const results = q
    ? all.filter(
        (m) =>
          m.title.toLowerCase().includes(ql) ||
          m.director.toLowerCase().includes(ql) ||
          m.genres.some((g) => g.toLowerCase().includes(ql)) ||
          m.cast.some((c) => c.toLowerCase().includes(ql)),
      )
    : []

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">Search</h1>
        {q ? (
          <p className="text-gray-400 mb-8">
            {results.length} result{results.length === 1 ? "" : "s"} for &ldquo;{q}&rdquo;
          </p>
        ) : (
          <p className="text-gray-400 mb-8">Type a query in the search bar to find movies.</p>
        )}
        {results.length > 0 ? (
          <MovieGrid movies={results} />
        ) : q ? (
          <p className="text-gray-400">No movies match your search.</p>
        ) : null}
      </main>
      <Footer />
    </div>
  )
}
