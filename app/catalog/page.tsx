import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import MovieGrid from "@/components/home/MovieGrid"
import { getMovies } from "@/lib/api/movies"

export default async function CatalogPage() {
  const { data: movies, total } = await getMovies({ page: 1, limit: 36 })

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">All Movies</h1>
            <p className="text-gray-400 mt-2">{total} movies in our catalog</p>
          </div>
        </div>
        <MovieGrid movies={movies} />
      </main>
      <Footer />
    </div>
  )
}
