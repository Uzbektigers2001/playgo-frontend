"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import MovieGrid from "@/components/home/MovieGrid"
import { getMovies } from "@/lib/api/movies"
import type { Movie } from "@/types/movie"

export default function FavoritesPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [movies, setMovies] = useState<Movie[] | null>(null)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login")
      return
    }
    if (user) {
      getMovies({ page: 1, limit: 100 }).then(({ data }) => {
        const ids = new Set(user.favorites ?? [])
        setMovies(data.filter((m) => ids.has(m.id)))
      })
    }
  }, [user, isLoading, router])

  if (isLoading || !user || movies === null) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="loading-spinner mx-auto mt-20" />
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-2">Favorites</h1>
        <p className="text-gray-400 mb-8">Movies you&apos;ve saved to favorites</p>
        {movies.length > 0 ? (
          <MovieGrid movies={movies} />
        ) : (
          <p className="text-gray-400">You haven&apos;t favorited any movies yet.</p>
        )}
      </main>
      <Footer />
    </div>
  )
}
