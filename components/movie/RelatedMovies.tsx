import Link from "next/link"
import { Star } from "lucide-react"
import type { Movie } from "@/types/movie"

interface RelatedMoviesProps {
  movies: Movie[]
}

export default function RelatedMovies({ movies }: RelatedMoviesProps) {
  if (!movies?.length) {
    return <p className="text-gray-400">No related movies.</p>
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {movies.map((movie) => (
        <Link
          key={movie.id}
          href={`/movie/${movie.id}`}
          className="group block bg-gray-800 rounded-lg overflow-hidden hover:ring-2 hover:ring-red-500 transition"
        >
          <div className="aspect-[2/3] bg-gray-700 overflow-hidden">
            <img
              src={movie.poster || "/placeholder.svg"}
              alt={movie.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          </div>
          <div className="p-3">
            <h4 className="text-white font-medium truncate">{movie.title}</h4>
            <div className="flex items-center justify-between text-sm text-gray-400 mt-1">
              <span>{movie.releaseYear}</span>
              <span className="flex items-center">
                <Star className="w-3 h-3 text-yellow-400 fill-current mr-1" />
                {movie.rating.toFixed(1)}
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}