
import { useState } from "react";
import { Upload, Video, Trash2, Edit, Eye, Plus, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const Admin = () => {
  const { toast } = useToast();
  const [videos, setVideos] = useState([
    {
      id: 1,
      title: "Amazing Nature Documentary",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
      duration: "12:34",
      views: "1.2M",
      status: "Published",
      uploadDate: "2024-01-15"
    },
    {
      id: 2,
      title: "Tech Innovation Summit 2024",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop",
      duration: "45:12",
      views: "856K",
      status: "Published",
      uploadDate: "2024-01-10"
    },
    {
      id: 3,
      title: "Cooking Masterclass",
      thumbnail: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop",
      duration: "28:45",
      views: "2.1M",
      status: "Draft",
      uploadDate: "2024-01-08"
    }
  ]);

  const [uploadForm, setUploadForm] = useState({
    title: "",
    description: "",
    thumbnail: "",
    videoFile: null as File | null
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadForm({ ...uploadForm, videoFile: file });
    }
  };

  const handleUpload = () => {
    if (!uploadForm.title || !uploadForm.videoFile) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // In a real app, this would upload to a server
    const newVideo = {
      id: videos.length + 1,
      title: uploadForm.title,
      thumbnail: uploadForm.thumbnail || "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=300&h=200&fit=crop",
      duration: "00:00", // Would be calculated from actual video
      views: "0",
      status: "Processing",
      uploadDate: new Date().toISOString().split('T')[0]
    };

    setVideos([newVideo, ...videos]);
    setUploadForm({ title: "", description: "", thumbnail: "", videoFile: null });
    setIsUploadDialogOpen(false);
    
    toast({
      title: "Success",
      description: "Video uploaded successfully!"
    });
  };

  const handleDelete = (id: number) => {
    setVideos(videos.filter(video => video.id !== id));
    toast({
      title: "Success",
      description: "Video deleted successfully"
    });
  };

  const filteredVideos = videos.filter(video =>
    video.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-2 text-white hover:text-purple-400 transition-colors">
                <Video className="w-8 h-8 text-purple-400" />
                <h1 className="text-2xl font-bold">StreamFlix Admin</h1>
              </Link>
            </div>
            <Link to="/" className="text-white hover:text-purple-400 transition-colors">
              Back to Site
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Videos</p>
                  <p className="text-2xl font-bold text-white">{videos.length}</p>
                </div>
                <Video className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Views</p>
                  <p className="text-2xl font-bold text-white">4.2M</p>
                </div>
                <Eye className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Published</p>
                  <p className="text-2xl font-bold text-white">{videos.filter(v => v.status === 'Published').length}</p>
                </div>
                <Upload className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Drafts</p>
                  <p className="text-2xl font-bold text-white">{videos.filter(v => v.status === 'Draft').length}</p>
                </div>
                <Edit className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions Bar */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search videos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400"
              />
            </div>
          </div>
          
          <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Upload Video
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-white/20 text-white">
              <DialogHeader>
                <DialogTitle>Upload New Video</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={uploadForm.title}
                    onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="Enter video title"
                  />
                </div>
                
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={uploadForm.description}
                    onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="Enter video description"
                    rows={4}
                  />
                </div>
                
                <div>
                  <Label htmlFor="thumbnail">Thumbnail URL</Label>
                  <Input
                    id="thumbnail"
                    value={uploadForm.thumbnail}
                    onChange={(e) => setUploadForm({ ...uploadForm, thumbnail: e.target.value })}
                    className="bg-white/10 border-white/20 text-white"
                    placeholder="Enter thumbnail image URL"
                  />
                </div>
                
                <div>
                  <Label htmlFor="video">Video File *</Label>
                  <Input
                    id="video"
                    type="file"
                    accept="video/*"
                    onChange={handleFileUpload}
                    className="bg-white/10 border-white/20 text-white file:bg-purple-600 file:text-white file:border-0 file:rounded file:px-4 file:py-2"
                  />
                </div>
                
                <div className="flex justify-end space-x-2 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsUploadDialogOpen(false)}
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleUpload}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    Upload Video
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Videos Table */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Manage Videos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredVideos.map((video) => (
                <div key={video.id} className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-24 h-16 object-cover rounded"
                  />
                  
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-1">{video.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <span>{video.duration}</span>
                      <span>•</span>
                      <span>{video.views} views</span>
                      <span>•</span>
                      <span>{video.uploadDate}</span>
                      <span className={`px-2 py-1 rounded text-xs ${
                        video.status === 'Published' 
                          ? 'bg-green-600 text-white' 
                          : video.status === 'Draft'
                          ? 'bg-yellow-600 text-white'
                          : 'bg-blue-600 text-white'
                      }`}>
                        {video.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Link to={`/watch/${video.id}`}>
                      <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => handleDelete(video.id)}
                      className="border-red-400 text-red-400 hover:bg-red-400/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;
