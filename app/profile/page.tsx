"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { User as UserIcon, Mail, Calendar, Shield } from "lucide-react"

export default function ProfilePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login")
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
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

  const memberSince = new Date(user.createdAt).toLocaleDateString()

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold mb-8">My Profile</h1>
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center">
                <UserIcon className="w-8 h-8 text-gray-300" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">
                  {user.firstName} {user.lastName}
                </h2>
                <p className="text-gray-400">@{user.username}</p>
              </div>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center text-gray-300">
                <Mail className="w-4 h-4 mr-2 text-gray-500" />
                {user.email}
              </div>
              <div className="flex items-center text-gray-300">
                <Shield className="w-4 h-4 mr-2 text-gray-500" />
                Role: {user.role}
              </div>
              <div className="flex items-center text-gray-300">
                <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                Member since {memberSince}
              </div>
            </dl>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
