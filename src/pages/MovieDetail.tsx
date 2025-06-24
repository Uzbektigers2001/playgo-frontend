
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Play, Star, Clock, Eye, Bookmark, Share2, Heart, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import VideoPlayer from "@/components/VideoPlayer";

const MovieDetail = () => {
  const { id } = useParams();
  const [isTrailerPlaying, setIsTrailerPlaying] = useState(false);

  // Mock movie data - in a real app this would be fetched based on the ID
  const movie = {
    id: id,
    title: "Oʻzbek Kino: Sevgi Qissasi",
    originalTitle: "Uzbek Cinema: Love Story",
    description: "Bu film oʻzbek xalqining boy madaniyati va an'analarini aks ettiradi. Sevgi, oila va vatanga muhabbat haqidagi bu hikoya tomoshabinlarni qalbdan ta'sir qiladi. Rejissyor tomonidan professional darajada suratga olingan bu asar milliy kinosozligimizning yangi bosqichini belgilaydi.",
    fullDescription: "Film Oʻzbekistonning goʻzal tabiatli hududlarida suratga olingan boʻlib, asosiy qahramonlarning sevgi hikoyasini hikoya qiladi. Bu yerda an'anaviy oʻzbek oilasi qadriyatlari, sevgi va sadoqat kabi insoniy fazilatlar yorqin tasvirlangan. Rejissyor bu filmda zamonaviy kinematografiya texnologiyalaridan foydalangan holda, milliy ruhni saqlashga harakat qilgan.",
    poster: "https://images.unsplash.com/photo-1489599808200-9e7cf6f20ea4?w=600&h=900&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1489599808200-9e7cf6f20ea4?w=1920&h=1080&fit=crop",
    trailerUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    rating: 8.2,
    imdbRating: 7.8,
    year: 2024,
    duration: "2s 15min",
    genre: ["Drama", "Romance", "Oʻzbek kino"],
    director: "Akmal Usmonov",
    cast: ["Guzal Toshmatova", "Bobur Yuldashev", "Sitora Farmonova"],
    country: "Oʻzbekiston",
    language: "Oʻzbek",
    views: "1.2M",
    likes: "45K"
  };

  const relatedMovies = [
    {
      id: 2,
      title: "Toshkent Kechalari",
      poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop",
      rating: 7.8,
      year: 2024
    },
    {
      id: 3,
      title: "Samarqand Afsanasi",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=450&fit=crop",
      rating: 8.5,
      year: 2024
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      
      <div className="pt-16">
        {/* Hero Section */}
        <section className="relative h-96 lg:h-[500px] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${movie.backdrop})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/20"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10 h-full flex items-end pb-8">
            <div className="flex items-center space-x-2 text-gray-300">
              <Link to="/" className="hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </Link>
              <span>Orqaga</span>
            </div>
          </div>
        </section>

        {/* Movie Info */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Poster */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full rounded-lg shadow-2xl"
                />
                
                <div className="mt-6 space-y-4">
                  <Button 
                    className="w-full bg-red-600 hover:bg-red-700 text-lg py-6"
                    onClick={() => setIsTrailerPlaying(true)}
                  >
                    <Play className="w-5 h-5 mr-2 fill-current" />
                    Tomosha qilish
                  </Button>
                  
                  <div className="flex space-x-2">
                    <Button variant="outline" className="flex-1 border-slate-600 text-white hover:bg-slate-800">
                      <Bookmark className="w-4 h-4 mr-2" />
                      Saqlab qoʻyish
                    </Button>
                    <Button variant="outline" className="flex-1 border-slate-600 text-white hover:bg-slate-800">
                      <Heart className="w-4 h-4 mr-2" />
                      Yoqtirish
                    </Button>
                  </div>
                  
                  <Button variant="outline" className="w-full border-slate-600 text-white hover:bg-slate-800">
                    <Share2 className="w-4 h-4 mr-2" />
                    Ulashish
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
                <p className="text-xl text-gray-400 mb-4">{movie.originalTitle}</p>
                
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="text-xl font-semibold">{movie.rating}</span>
                    <span className="text-gray-400">UzKino</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    <span className="text-xl font-semibold">{movie.imdbRating}</span>
                    <span className="text-gray-400">IMDb</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{movie.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Eye className="w-4 h-4" />
                    <span>{movie.views} koʻrishlar</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {movie.genre.map((g) => (
                    <span key={g} className="px-3 py-1 bg-slate-800 rounded-full text-sm">
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-slate-800">
                  <TabsTrigger value="overview">Umumiy maʼlumot</TabsTrigger>
                  <TabsTrigger value="cast">Aktyorlar</TabsTrigger>
                  <TabsTrigger value="reviews">Sharhlar</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="mt-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-3">Tavsif</h3>
                      <p className="text-gray-300 leading-relaxed">{movie.fullDescription}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Rejissyor</h4>
                        <p className="text-gray-300">{movie.director}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Mamlakat</h4>
                        <p className="text-gray-300">{movie.country}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Til</h4>
                        <p className="text-gray-300">{movie.language}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Chiqarilgan yil</h4>
                        <p className="text-gray-300">{movie.year}</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="cast" className="mt-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Bosh aktyorlar</h3>
                    <div className="space-y-3">
                      {movie.cast.map((actor, index) => (
                        <div key={index} className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center">
                            <span className="text-lg font-semibold">{actor[0]}</span>
                          </div>
                          <span className="text-lg">{actor}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="reviews" className="mt-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Tomoshabinlar sharhlari</h3>
                    <p className="text-gray-400">Sharhlar tez orada qoʻshiladi...</p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* Related Movies */}
        <section className="container mx-auto px-4 py-8">
          <h3 className="text-2xl font-bold mb-6">Oʻxshash kinolar</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {relatedMovies.map((relatedMovie) => (
              <Link key={relatedMovie.id} to={`/movie/${relatedMovie.id}`}>
                <Card className="bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer border-slate-700">
                  <div className="relative">
                    <img
                      src={relatedMovie.poster}
                      alt={relatedMovie.title}
                      className="w-full h-48 object-cover rounded-t"
                    />
                    <div className="absolute top-2 right-2 bg-black/70 text-white text-sm px-2 py-1 rounded flex items-center">
                      <Star className="w-3 h-3 mr-1 text-yellow-400 fill-current" />
                      {relatedMovie.rating}
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <h4 className="text-white font-medium text-sm line-clamp-2 mb-1">
                      {relatedMovie.title}
                    </h4>
                    <p className="text-gray-400 text-xs">{relatedMovie.year}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Video Player Modal */}
      {isTrailerPlaying && (
        <VideoPlayer
          videoUrl={movie.trailerUrl}
          title={movie.title}
          onClose={() => setIsTrailerPlaying(false)}
        />
      )}
    </div>
  );
};

export default MovieDetail;
