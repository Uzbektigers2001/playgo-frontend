
import { useState } from "react";
import { Search, Play, Star, Clock, Eye, Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Header from "@/components/Header";
import MovieCarousel from "@/components/MovieCarousel";
import CategorySection from "@/components/CategorySection";

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data - in a real app this would come from a database
  const featuredMovie = {
    id: 1,
    title: "Oʻzbek Kino: Sevgi Qissasi",
    originalTitle: "Uzbek Cinema: Love Story",
    description: "Yangi oʻzbek filmi - sevgi, oila va vatanga muhabbat haqida.",
    poster: "https://images.unsplash.com/photo-1489599808200-9e7cf6f20ea4?w=1200&h=800&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1489599808200-9e7cf6f20ea4?w=1920&h=1080&fit=crop",
    rating: 8.2,
    year: 2024,
    duration: "2s 15min",
    genre: ["Drama", "Romance", "Oʻzbek kino"]
  };

  const trendingMovies = [
    {
      id: 2,
      title: "Toshkent Kechalari",
      poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
      rating: 7.8,
      year: 2024
    },
    {
      id: 3,
      title: "Samarqand Afsanasi",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
      rating: 8.5,
      year: 2024
    },
    {
      id: 4,
      title: "Qoraqum Sarguzashti",
      poster: "https://images.unsplash.com/photo-1489599808200-9e7cf6f20ea4?w=400&h=600&fit=crop",
      rating: 7.2,
      year: 2023
    }
  ];

  const categories = [
    { name: "Oʻzbek kinolar", slug: "uzbek", count: 120 },
    { name: "Rus kinolar", slug: "russian", count: 450 },
    { name: "Hollywood", slug: "hollywood", count: 890 },
    { name: "Jangovar", slug: "action", count: 320 },
    { name: "Komediya", slug: "comedy", count: 280 },
    { name: "Drama", slug: "drama", count: 410 },
    { name: "Fantastika", slug: "sci-fi", count: 180 },
    { name: "Qoʻrqinchli", slug: "horror", count: 90 }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${featuredMovie.backdrop})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2 text-yellow-400 mb-4">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-semibold">{featuredMovie.rating}</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-400">{featuredMovie.year}</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-400">{featuredMovie.duration}</span>
            </div>
            
            <h1 className="text-5xl font-bold mb-4 leading-tight">
              {featuredMovie.title}
            </h1>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              {featuredMovie.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-8">
              {featuredMovie.genre.map((g) => (
                <span key={g} className="px-3 py-1 bg-slate-800 rounded-full text-sm">
                  {g}
                </span>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <Link to={`/movie/${featuredMovie.id}`}>
                <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3">
                  <Play className="w-5 h-5 mr-2 fill-current" />
                  Tomosha qilish
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                <Bookmark className="w-5 h-5 mr-2" />
                Saqlab qoʻyish
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Kino, serial yoki aktyor qidiring..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 bg-slate-800 border-slate-700 text-white placeholder-gray-400 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trending Movies */}
      <MovieCarousel title="Mashhur kinolar" movies={trendingMovies} />

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Janrlar</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category) => (
              <Link key={category.slug} to={`/search?category=${category.slug}`}>
                <Card className="bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer border-slate-700">
                  <CardContent className="p-4 text-center">
                    <h3 className="font-semibold text-white mb-1">{category.name}</h3>
                    <p className="text-sm text-gray-400">{category.count} ta</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Releases */}
      <CategorySection title="Yangi chiqgan kinolar" category="new-releases" />

      {/* Uzbek Movies */}
      <CategorySection title="Oʻzbek kinolar" category="uzbek" />

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-red-500">UzKino</h3>
              <p className="text-gray-400">
                Oʻzbekiston va dunyoning eng yaxshi kinolarini bepul tomosha qiling.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Janrlar</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/search?category=action" className="hover:text-white">Jangovar</Link></li>
                <li><Link to="/search?category=comedy" className="hover:text-white">Komediya</Link></li>
                <li><Link to="/search?category=drama" className="hover:text-white">Drama</Link></li>
                <li><Link to="/search?category=uzbek" className="hover:text-white">Oʻzbek kinolar</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Yordam</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/help" className="hover:text-white">Yordam markazi</Link></li>
                <li><Link to="/contact" className="hover:text-white">Aloqa</Link></li>
                <li><Link to="/privacy" className="hover:text-white">Maxfiylik siyosati</Link></li>
                <li><Link to="/terms" className="hover:text-white">Foydalanish shartlari</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ijtimoiy tarmoqlar</h4>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" className="border-gray-600 text-gray-400 hover:text-white">
                  Telegram
                </Button>
                <Button variant="outline" size="sm" className="border-gray-600 text-gray-400 hover:text-white">
                  Instagram
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 mt-8 text-center text-gray-400">
            <p>&copy; 2024 UzKino. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
