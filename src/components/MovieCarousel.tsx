
import { Link } from "react-router-dom";
import { Star, Play } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Movie {
  id: number;
  title: string;
  poster: string;
  rating: number;
  year: number;
}

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
}

const MovieCarousel = ({ title, movies }: MovieCarouselProps) => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-white">{title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {movies.map((movie) => (
            <Link key={movie.id} to={`/movie/${movie.id}`}>
              <Card className="bg-slate-800 hover:bg-slate-700 transition-all duration-300 group cursor-pointer border-slate-700 overflow-hidden">
                <div className="relative">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  <div className="absolute top-2 right-2 bg-black/70 text-white text-sm px-2 py-1 rounded flex items-center">
                    <Star className="w-3 h-3 mr-1 text-yellow-400 fill-current" />
                    {movie.rating}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-white font-semibold mb-1 line-clamp-2">
                    {movie.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{movie.year}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieCarousel;
