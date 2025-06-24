
import { useState, useRef, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Play, Pause, Volume2, VolumeX, Maximize, ArrowLeft, ThumbsUp, ThumbsDown, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const Watch = () => {
  const { id } = useParams();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState([100]);

  // Mock video data - in a real app this would be fetched based on the ID
  const videoData = {
    id: id,
    title: "Amazing Nature Documentary",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop",
    views: "1.2M",
    likes: "45K",
    description: "Explore the wonders of nature in this breathtaking documentary that takes you on a journey through the most beautiful landscapes on Earth.",
    uploadDate: "2024-01-15",
    channel: "Nature Explorer"
  };

  const relatedVideos = [
    {
      id: 2,
      title: "Ocean Mysteries",
      thumbnail: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300&h=200&fit=crop",
      duration: "15:42",
      views: "890K"
    },
    {
      id: 3,
      title: "Wildlife Safari",
      thumbnail: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=300&h=200&fit=crop",
      duration: "22:18",
      views: "1.1M"
    }
  ];

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value);
    if (videoRef.current) {
      videoRef.current.volume = value[0] / 100;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.addEventListener('timeupdate', handleTimeUpdate);
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      return () => {
        video.removeEventListener('timeupdate', handleTimeUpdate);
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      };
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center text-white hover:text-purple-400 transition-colors">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </Link>
              <div className="flex items-center space-x-2">
                <Play className="w-8 h-8 text-purple-400" />
                <h1 className="text-2xl font-bold text-white">StreamFlix</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Video Section */}
          <div className="lg:col-span-2">
            {/* Video Player */}
            <div className="relative bg-black rounded-lg overflow-hidden group">
              <video
                ref={videoRef}
                src={videoData.videoUrl}
                poster={videoData.thumbnail}
                className="w-full aspect-video"
                onClick={togglePlay}
              />
              
              {/* Video Controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center space-x-4">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={togglePlay}
                    className="text-white hover:bg-white/20"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </Button>
                  
                  <div className="flex items-center space-x-2 flex-1">
                    <span className="text-white text-sm">{formatTime(currentTime)}</span>
                    <div className="flex-1 mx-2">
                      <Slider
                        value={[currentTime]}
                        max={duration}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <span className="text-white text-sm">{formatTime(duration)}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={toggleMute}
                      className="text-white hover:bg-white/20"
                    >
                      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </Button>
                    <div className="w-20">
                      <Slider
                        value={volume}
                        max={100}
                        step={1}
                        onValueChange={handleVolumeChange}
                      />
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={toggleFullscreen}
                      className="text-white hover:bg-white/20"
                    >
                      <Maximize className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Info */}
            <div className="mt-6">
              <h1 className="text-2xl font-bold text-white mb-4">{videoData.title}</h1>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4 text-gray-400">
                  <span>{videoData.views} views</span>
                  <span>•</span>
                  <span>{videoData.uploadDate}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" className="text-white border-white/20 hover:bg-white/10">
                    <ThumbsUp className="w-4 h-4 mr-2" />
                    {videoData.likes}
                  </Button>
                  <Button variant="outline" size="sm" className="text-white border-white/20 hover:bg-white/10">
                    <ThumbsDown className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="text-white border-white/20 hover:bg-white/10">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{videoData.channel[0]}</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{videoData.channel}</h3>
                      <p className="text-gray-400 text-sm">125K subscribers</p>
                    </div>
                    <Button className="bg-purple-600 hover:bg-purple-700 ml-auto">
                      Subscribe
                    </Button>
                  </div>
                  <p className="text-gray-300">{videoData.description}</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Related Videos Sidebar */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Related Videos</h3>
            {relatedVideos.map((video) => (
              <Card key={video.id} className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-colors cursor-pointer">
                <CardContent className="p-3">
                  <Link to={`/watch/${video.id}`} className="flex space-x-3">
                    <div className="relative">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-24 h-16 object-cover rounded"
                      />
                      <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                        {video.duration}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white text-sm font-medium mb-1 line-clamp-2">
                        {video.title}
                      </h4>
                      <p className="text-gray-400 text-xs">{video.views} views</p>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Watch;
