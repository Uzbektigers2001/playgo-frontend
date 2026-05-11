import Link from "next/link"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { getMovies } from "@/lib/api/movies"

export default async function GenresPage() {
  const { data: movies } = await getMovies({ page: 1, limit: 100 })
  const genreCounts = new Map<string, number>()
  for (const m of movies) {
    for (const g of m.genres) {
      genreCounts.set(g, (genreCounts.get(g) ?? 0) + 1)
    }
  }
  const genres = Array.from(genreCounts.entries()).sort((a, b) => b[1] - a[1])

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">Genres</h1>
        <p className="text-gray-400 mb-8">Browse movies by genre</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {genres.map(([name, count]) => (
            <Link
              key={name}
              href={`/catalog?genre=${encodeURIComponent(name)}`}
              className="bg-gray-800 hover:bg-red-600/20 border border-gray-700 hover:border-red-500 rounded-lg p-5 transition-colors"
            >
              <h3 className="text-lg font-semibold text-white">{name}</h3>
              <p className="text-sm text-gray-400 mt-1">{count} movies</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
