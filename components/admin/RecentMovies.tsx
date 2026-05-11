import Link from "next/link"

const recent = [
  { id: "1", title: "The Dark Knight", year: 2008, rating: 9.0 },
  { id: "2", title: "Inception", year: 2010, rating: 8.8 },
  { id: "3", title: "Interstellar", year: 2014, rating: 8.6 },
  { id: "4", title: "Tenet", year: 2020, rating: 7.4 },
  { id: "5", title: "Oppenheimer", year: 2023, rating: 8.3 },
]

export default function RecentMovies() {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Recent Movies</h2>
        <Link href="/admin/movies" className="text-sm text-red-400 hover:text-red-300">
          View all
        </Link>
      </div>
      <ul className="divide-y divide-gray-700">
        {recent.map((m) => (
          <li key={m.id} className="py-3 flex items-center justify-between">
            <div>
              <p className="text-white font-medium">{m.title}</p>
              <p className="text-sm text-gray-400">{m.year}</p>
            </div>
            <span className="text-yellow-400 font-semibold">{m.rating.toFixed(1)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}