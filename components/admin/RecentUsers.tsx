import Link from "next/link"

const recent = [
  { id: "1", name: "Alice Karimova", email: "alice@example.com", joined: "2 days ago" },
  { id: "2", name: "Bobur Ahmedov", email: "bobur@example.com", joined: "3 days ago" },
  { id: "3", name: "Diyora Yusupova", email: "diyora@example.com", joined: "5 days ago" },
  { id: "4", name: "Eldor Tursunov", email: "eldor@example.com", joined: "1 week ago" },
  { id: "5", name: "Gulnoza Rashidova", email: "gulnoza@example.com", joined: "2 weeks ago" },
]

export default function RecentUsers() {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Recent Users</h2>
        <Link href="/admin/users" className="text-sm text-red-400 hover:text-red-300">
          View all
        </Link>
      </div>
      <ul className="divide-y divide-gray-700">
        {recent.map((u) => (
          <li key={u.id} className="py-3 flex items-center justify-between">
            <div>
              <p className="text-white font-medium">{u.name}</p>
              <p className="text-sm text-gray-400">{u.email}</p>
            </div>
            <span className="text-sm text-gray-400">{u.joined}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}