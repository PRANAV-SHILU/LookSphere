import React, { useState, useRef, memo } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, User } from "lucide-react";
import PostDetailModal from "../../modals/PostDetailModal";
import { trackPostImpression } from "../../services/postService";
import {
  getOptimizedVideoUrl,
  getVideoPosterUrl,
} from "../../utils/cloudinaryOptimizer";
import {
  syncPostInteraction,
  applyPostInteraction,
} from "../../utils/interactionUtils";

const DashboardVideoCard = memo(function DashboardVideoCard({ post }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = () => {
    setIsPlaying(true);
    requestAnimationFrame(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    });
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
  };

  return (
    <div 
      className="w-full h-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isPlaying ? (
        <video
          ref={videoRef}
          aria-label={post.altText || post.caption || "Video post - LookSphere"}
          src={`${getOptimizedVideoUrl(post.mediaUrl, { maxResolution: 1080 })}#t=1.0`}
          className="w-full h-full object-cover"
          muted
          loop
          playsInline
          autoPlay
        />
      ) : (
        <img
          src={getVideoPosterUrl(post.mediaUrl, 300)}
          alt={post.altText || "Video thumbnail"}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
});

function formatTimeAgo(dateString, now) {
  if (!dateString) return "";
  const diff = now - new Date(dateString).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function LatestPostsTab({ latestPosts: initialPosts, now }) {
  const navigate = useNavigate();
  const [prevInitialPosts, setPrevInitialPosts] = useState(initialPosts);
  const [posts, setPosts] = useState(initialPosts);
  const [selectedPost, setSelectedPost] = useState(null);
  const [hoveredPostUser, setHoveredPostUser] = useState(null);

  if (initialPosts !== prevInitialPosts) {
    setPrevInitialPosts(initialPosts);
    setPosts(initialPosts);
  }

  const handleInteraction = (postId, updatedData) => {
    syncPostInteraction([setSelectedPost, setPosts], postId, updatedData);
  };

  const handlePostClick = (post) => {
    // Open modal with incremented impression count instantly
    const updatedData = {
      counts: { impression: (post.counts?.impression ?? 0) + 1 },
    };
    setSelectedPost(applyPostInteraction(post, post._id, updatedData));

    if (post._id) {
      // Increment the impression count in local list state immediately
      setPosts((prevPosts) =>
        applyPostInteraction(prevPosts, post._id, updatedData)
      );

      // Fire async impression tracking in background without awaiting
      trackPostImpression(post._id).catch((err) => {
        console.error("Failed to track post impression:", err);
      });
    }
  };

  return (
    <div
      className="rounded-2xl p-6 md:p-8 overflow-hidden shadow-lg border"
      style={{
        backgroundColor: "var(--surface-card)",
        borderColor: "var(--border-normal)",
      }}
    >
      <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
        Latest Posts — Last 7 Days
      </h2>
      <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
        {posts.length} post{posts.length !== 1 ? "s" : ""} published recently
      </p>

      {posts.length === 0 ? (
        <div className="text-center py-16 text-lg font-medium" style={{ color: "var(--text-muted)" }}>
          No posts in the last 7 days.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {posts.map((post, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-1 cursor-pointer"
              onClick={() => handlePostClick(post)}
              style={{
                backgroundColor: "var(--surface-input)",
                border: "1px solid var(--border-light)",
              }}
            >
              {/* Media preview */}
              <div className="relative aspect-square bg-black/10 overflow-hidden">
                {post.mediaType === "Video" ? (
                  <DashboardVideoCard post={post} />
                ) : (
                  <img
                    src={post.mediaUrl}
                    alt={post.altText || "Post media - LookSphere"}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                )}
                {/* Media type badge */}
                <div
                  className="absolute top-2 right-2 text-xs font-bold px-2 py-0.5 rounded-md"
                  style={{
                    backgroundColor: post.mediaType === "Video" ? "rgba(245,158,11,0.9)" : "rgba(16,185,129,0.9)",
                    color: "#fff",
                  }}
                >
                  {post.mediaType}
                </div>
              </div>

              {/* Post info */}
              <div className="p-3">
                {/* Author */}
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "var(--surface-card)" }}
                  >
                    {post.userId?.profileImage ? (
                      <img src={post.userId.profileImage} alt={`Profile image: ${post.userId.username}${post.userId.tagline ? ' - ' + post.userId.tagline : ''}`} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                    ) : (
                      <User size={12} style={{ color: "var(--text-muted)" }} />
                    )}
                  </div>
                  <span
                    className="text-xs font-bold truncate cursor-pointer transition-colors"
                    style={{ color: hoveredPostUser === post._id ? "var(--primary-500)" : "var(--text-primary)" }}
                    onMouseEnter={() => setHoveredPostUser(post._id)}
                    onMouseLeave={() => setHoveredPostUser(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (post.userId?.username) navigate(`/profile/${post.userId.username}`);
                    }}
                  >
                    {post.userId?.username || "Unknown"}
                  </span>
                </div>

                {/* Caption */}
                {post.caption && (
                  <p className="text-xs line-clamp-2 mb-2" style={{ color: "var(--text-secondary)" }}>
                    {post.caption}
                  </p>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between">
                  {(post.counts?.impression ?? 0) > 0 ? (
                    <div className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
                      <Eye size={12} />
                      {post.counts.impression}
                    </div>
                  ) : <div />}
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {formatTimeAgo(post.createdAt, now)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedPost && (
        <PostDetailModal
          key={selectedPost._id}
          isOpen={!!selectedPost}
          onClose={() => setSelectedPost(null)}
          post={selectedPost}
          onInteraction={handleInteraction}
        />
      )}
    </div>
  );
}

