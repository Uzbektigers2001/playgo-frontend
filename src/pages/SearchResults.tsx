
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import MovieCarousel from "@/components/MovieCarousel";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");

  const categories = [
    { value: "all", label: "Barchasi" },
    { value: "uzbek", label: "Oʻzbek kinolar" },
    { value: "russian", label: "Rus kinolar" },
    { value: "hollywood", label: "Hollywood" },
    { value: "action", label: "Jangovar" },
    { value: "comedy", label: "Komediya" },
    { value: "drama", label: "Drama" }
  ];

  const searchResults = [
    {
      id: 1,
      title: "Oʻzbek Kino: Sevgi Qissasi",
      poster: "https://images.unsplash.com/photo-1489599808200-9e7cf6f20ea4?w=400&h=600&fit=crop",
      rating: 8.2,
      year: 2024
    },
    {
      id: 2,
      title: "Toshkent Kechalari",
      poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
      rating: 7.8,
      year: 2024
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      
      <div className="pt-16">
        <div className="container mx-auto px-4 py-8">
          {/* Search Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Kino, serial yoki aktyor qidiring..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-slate-800 border-slate-700 text-white placeholder-gray-400"
                />
              </div>
              <Button className="bg-red-600 hover:bg-red-700 h-12 px-8">
                Qidirish
              </Button>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Filter className="w-5 h-5 text-gray-400" />
              <span className="text-gray-400">Filtrlar:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.value)}
                  className={selectedCategory === category.value 
                    ? "bg-red-600 hover:bg-red-700" 
                    : "border-slate-600 text-white hover:bg-slate-800"
                  }
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              Qidiruv natijalari "{searchQuery || selectedCategory}"
            </h2>
            <p className="text-gray-400 mb-6">
              {searchResults.length} ta natija topildi
            </p>
          </div>

          <MovieCarousel title="" movies={searchResults} />
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
