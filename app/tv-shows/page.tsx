import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import MovieGrid from "@/components/home/MovieGrid"
import { getMovies } from "@/lib/api/movies"

export default async function TvShowsPage() {
  const { data: movies } = await getMovies({ page: 1, limit: 24 })

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">TV Shows</h1>
        <p className="text-gray-400 mb-8">Binge-worthy series and shows</p>
        <MovieGrid movies={movies} />
      </main>
      <Footer />
    </div>
  )
}
