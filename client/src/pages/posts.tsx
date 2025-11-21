import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Calendar, Edit, Trash2, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PostFormModal from "@/components/post-form-modal";
import { type Post } from "@shared/schema";
import { format } from "date-fns";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Posts() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const { toast } = useToast();

  const { data: posts, isLoading } = useQuery<Post[]>({
    queryKey: ["/api/posts"],
  });

  const deleteMutation = useMutation({
    mutationFn: (postId: string) => apiRequest("DELETE", `/api/posts/${postId}`, {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      toast({
        title: "Post deleted",
        description: "Your post has been deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete post",
        variant: "destructive",
      });
    },
  });

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setIsModalOpen(true);
  };

  const handleDelete = (postId: string) => {
    if (confirm("Are you sure you want to delete this post?")) {
      deleteMutation.mutate(postId);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingPost(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft":
        return "bg-muted text-muted-foreground";
      case "scheduled":
        return "bg-primary/10 text-primary";
      case "posted":
        return "bg-green-500/10 text-green-600 dark:text-green-400";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Instagram Posts</h1>
          <p className="text-muted-foreground">
            Manage, schedule, and publish your Instagram content
          </p>
        </div>
        <Button
          data-testid="button-create-post"
          onClick={() => setIsModalOpen(true)}
          size="lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create Post
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <div className="aspect-square bg-muted rounded-t-lg" />
              <CardContent className="p-4 space-y-3">
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : posts && posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card key={post.id} className="hover-elevate overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center relative" data-testid={`image-preview-${post.id}`}>
                {post.imageUrl ? (
                  <img
                    src={post.imageUrl}
                    alt="Post preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Instagram className="w-16 h-16 text-muted-foreground/50" />
                )}
              </div>
              <CardContent className="p-4 space-y-4">
                <p
                  data-testid={`text-caption-${post.id}`}
                  className="text-sm line-clamp-3 text-foreground"
                >
                  {post.caption}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(post.status)} data-testid={`badge-status-${post.id}`}>
                      {post.status}
                    </Badge>
                    {post.scheduledDate && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1" data-testid={`text-scheduled-date-${post.id}`}>
                        <Calendar className="w-3 h-3" />
                        {format(new Date(post.scheduledDate), "MMM d, h:mm a")}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    data-testid={`button-edit-${post.id}`}
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(post)}
                    className="flex-1"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    data-testid={`button-delete-${post.id}`}
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(post.id)}
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <Instagram className="w-16 h-16 text-muted-foreground" />
            <div>
              <h3 className="text-xl font-semibold mb-2" data-testid="heading-no-posts">
                No posts yet
              </h3>
              <p className="text-muted-foreground mb-4">
                Create your first Instagram post to get started
              </p>
              <Button data-testid="button-create-first-post" onClick={() => setIsModalOpen(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Post
              </Button>
            </div>
          </div>
        </Card>
      )}

      <PostFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        post={editingPost}
      />
    </div>
  );
}
