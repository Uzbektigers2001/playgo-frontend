
import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Upload, Video, Users, BarChart3, Settings, LogOut, Plus, 
  Search, Eye, Edit, Trash2, TrendingUp, Star, Clock 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    { title: "Jami kinolar", value: "1,234", icon: Video, change: "+12%" },
    { title: "Foydalanuvchilar", value: "45,678", icon: Users, change: "+5%" },
    { title: "Kunlik koʻrishlar", value: "123,456", icon: Eye, change: "+18%" },
    { title: "Reytingi yuqori", value: "8.5", icon: Star, change: "+0.2%" }
  ];

  const recentMovies = [
    {
      id: 1,
      title: "Oʻzbek Kino: Sevgi Qissasi",
      views: "12.5K",
      rating: 8.2,
      status: "Faol",
      uploadDate: "2024-01-15"
    },
    {
      id: 2,
      title: "Toshkent Kechalari",
      views: "8.3K",
      rating: 7.8,
      status: "Faol",
      uploadDate: "2024-01-10"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-slate-900 border-r border-slate-800">
          <div className="p-6">
            <Link to="/" className="flex items-center space-x-2 mb-8">
              <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                <span className="text-white font-bold">U</span>
              </div>
              <span className="text-xl font-bold">UzKino Admin</span>
            </Link>

            <nav className="space-y-2">
              <Button
                variant={activeTab === "overview" ? "secondary" : "ghost"}
                className="w-full justify-start text-white"
                onClick={() => setActiveTab("overview")}
              >
                <BarChart3 className="w-4 h-4 mr-3" />
                Umumiy ko'rsatkich
              </Button>
              <Button
                variant={activeTab === "movies" ? "secondary" : "ghost"}
                className="w-full justify-start text-white"
                onClick={() => setActiveTab("movies")}
              >
                <Video className="w-4 h-4 mr-3" />
                Kinolar
              </Button>
              <Button
                variant={activeTab === "upload" ? "secondary" : "ghost"}
                className="w-full justify-start text-white"
                onClick={() => setActiveTab("upload")}
              >
                <Upload className="w-4 h-4 mr-3" />
                Yuklash
              </Button>
              <Button
                variant={activeTab === "users" ? "secondary" : "ghost"}
                className="w-full justify-start text-white"
                onClick={() => setActiveTab("users")}
              >
                <Users className="w-4 h-4 mr-3" />
                Foydalanuvchilar
              </Button>
              <Button
                variant={activeTab === "settings" ? "secondary" : "ghost"}
                className="w-full justify-start text-white"
                onClick={() => setActiveTab("settings")}
              >
                <Settings className="w-4 h-4 mr-3" />
                Sozlamalar
              </Button>
            </nav>
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <Link to="/admin/login">
              <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white">
                <LogOut className="w-4 h-4 mr-3" />
                Chiqish
              </Button>
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            {activeTab === "overview" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                  <p className="text-gray-400">UzKino admin panelga xush kelibsiz</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat) => (
                    <Card key={stat.title} className="bg-slate-800 border-slate-700">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-gray-400 text-sm">{stat.title}</p>
                            <p className="text-2xl font-bold">{stat.value}</p>
                            <p className="text-green-400 text-xs">{stat.change}</p>
                          </div>
                          <stat.icon className="w-8 h-8 text-gray-400" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Recent Movies */}
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">So'nggi qo'shilgan kinolar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentMovies.map((movie) => (
                        <div key={movie.id} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                          <div>
                            <h3 className="font-semibold">{movie.title}</h3>
                            <p className="text-sm text-gray-400">{movie.uploadDate}</p>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className="text-sm text-gray-400">{movie.views} ko'rishlar</span>
                            <span className="text-sm text-yellow-400">★ {movie.rating}</span>
                            <span className="px-2 py-1 bg-green-600 text-xs rounded">{movie.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "movies" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold">Kinolar boshqaruvi</h1>
                  <Button className="bg-red-600 hover:bg-red-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Yangi kino qo'shish
                  </Button>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Kino qidiring..."
                      className="pl-10 bg-slate-800 border-slate-700 text-white"
                    />
                  </div>
                  <Button variant="outline" className="border-slate-600 text-white">
                    Filter
                  </Button>
                </div>

                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="border-b border-slate-700">
                          <tr className="text-left">
                            <th className="p-4 text-gray-400">Kino nomi</th>
                            <th className="p-4 text-gray-400">Ko'rishlar</th>
                            <th className="p-4 text-gray-400">Reyting</th>
                            <th className="p-4 text-gray-400">Holat</th>
                            <th className="p-4 text-gray-400">Amallar</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentMovies.map((movie) => (
                            <tr key={movie.id} className="border-b border-slate-700 hover:bg-slate-700">
                              <td className="p-4 text-white">{movie.title}</td>
                              <td className="p-4 text-gray-400">{movie.views}</td>
                              <td className="p-4 text-yellow-400">★ {movie.rating}</td>
                              <td className="p-4">
                                <span className="px-2 py-1 bg-green-600 text-xs rounded">
                                  {movie.status}
                                </span>
                              </td>
                              <td className="p-4">
                                <div className="flex space-x-2">
                                  <Button size="sm" variant="outline" className="border-slate-600">
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  <Button size="sm" variant="outline" className="border-slate-600">
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button size="sm" variant="outline" className="border-red-600 text-red-400">
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "upload" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Yangi kino yuklash</h1>
                
                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-6">
                    <p className="text-gray-400 mb-4">
                      Video yuklash paneli tez orada qo'shiladi...
                    </p>
                    <Button className="bg-red-600 hover:bg-red-700">
                      Video yuklash
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "users" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Foydalanuvchilar</h1>
                
                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-6">
                    <p className="text-gray-400">
                      Foydalanuvchilar paneli tez orada qo'shiladi...
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Sozlamalar</h1>
                
                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-6">
                    <p className="text-gray-400">
                      Sozlamalar paneli tez orada qo'shiladi...
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
