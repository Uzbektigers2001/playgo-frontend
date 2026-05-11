import { Film, Users, Eye, Star } from "lucide-react"

const stats = [
  { label: "Total Movies", value: "1,284", icon: Film, accent: "text-red-500" },
  { label: "Active Users", value: "24,361", icon: Users, accent: "text-blue-500" },
  { label: "Total Views", value: "1.2M", icon: Eye, accent: "text-green-500" },
  { label: "Avg Rating", value: "8.4", icon: Star, accent: "text-yellow-500" },
]

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map(({ label, value, icon: Icon, accent }) => (
        <div key={label} className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">{label}</p>
              <p className="text-2xl font-bold text-white mt-1">{value}</p>
            </div>
            <Icon className={`w-8 h-8 ${accent}`} />
          </div>
        </div>
      ))}
    </div>
  )
}