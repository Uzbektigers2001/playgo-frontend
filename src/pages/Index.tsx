
import { useState } from "react";
import { Play, Clock, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Index = () => {
  // Mock video data - in a real app this would come from a database
  const featuredVideos = [
    {
      id: 1,
      title: "Amazing Nature Documentary",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop",
      duration: "12:34",
      views: "1.2M",
      description: "Explore the wonders of nature in this breathtaking documentary."
    },
    {
      id: 2,
      title: "Tech Innovation Summit 2024",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=450&fit=crop",
      duration: "45:12",
      views: "856K",
      description: "Latest innovations and trends in technology from industry leaders."
    },
    {
      id: 3,
      title: "Cooking Masterclass",
      thumbnail: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=450&fit=crop",
      duration: "28:45",
      views: "2.1M",
      description: "Learn professional cooking techniques from world-class chefs."
    },
    {
      id: 4,
      title: "Space Exploration",
      thumbnail: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=450&fit=crop",
      duration: "36:18",
      views: "934K",
      description: "Journey through the cosmos and discover the mysteries of space."
    },
    {
      id: 5,
      title: "Fitness Revolution",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=450&fit=crop",
      duration: "22:56",
      views: "1.5M",
      description: "Transform your fitness journey with these revolutionary workouts."
    },
    {
      id: 6,
      title: "Art & Creativity",
      thumbnail: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=450&fit=crop",
      duration: "19:30",
      views: "672K",
      description: "Unleash your creativity with these inspiring artistic techniques."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Play className="w-8 h-8 text-purple-400" />
              <h1 className="text-2xl font-bold text-white">StreamFlix</h1>
            </div>
            <nav className="flex items-center space-x-6">
              <Link to="/" className="text-white hover:text-purple-400 transition-colors">
                Home
              </Link>
              <Link to="/admin" className="text-white hover:text-purple-400 transition-colors">
                Admin
              </Link>
              <Button className="bg-purple-600 hover:bg-purple-700">
                Sign In
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6">
            Stream Premium Content
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover amazing videos, documentaries, and exclusive content. 
            Watch anywhere, anytime, on any device.
          </p>
          <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-3">
            Start Watching
          </Button>
        </div>
      </section>

      {/* Featured Videos */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-white mb-8">Featured Videos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVideos.map((video) => (
              <Card key={video.id} className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <Play className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-sm px-2 py-1 rounded flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {video.duration}
                  </div>
                </div>
                <CardContent className="p-4">
                  <Link to={`/watch/${video.id}`}>
                    <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                      {video.title}
                    </h4>
                  </Link>
                  <p className="text-gray-400 text-sm mb-3">{video.description}</p>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Eye className="w-4 h-4 mr-1" />
                    {video.views} views
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/30 border-t border-white/10 py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Play className="w-6 h-6 text-purple-400" />
            <span className="text-xl font-bold text-white">StreamFlix</span>
          </div>
          <p className="text-gray-400">© 2024 StreamFlix. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
