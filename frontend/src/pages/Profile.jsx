import React, { useState, Suspense, useEffect } from "react";
import {
  useLoaderData,
  useParams,
  NavLink,
  Await,
  useRevalidator,
  useNavigate,
} from "react-router-dom";
import { toast } from "react-toastify";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import {
  createUserProfileStructuredData,
  getCanonicalUrl,
  resolveMetadataImage,
} from "../utils/seoMetadata.js";
import ProfileSkeleton from "../skeletons/ProfileSkeleton";
import { ArrowLeft, User, Link as LinkIcon, Check } from "lucide-react";
import DataErrorState from "../shared-components/DataErrorState";
import UploadMediaModal from "../modals/UploadMediaModal";
import PostDetailModal from "../modals/PostDetailModal";
import ImageModal from "../modals/ImageModal";
import { trackPostImpression } from "../services/postService";
import {
  syncPostInteraction,
  applyPostInteraction,
} from "../utils/interactionUtils";
import { interactionService } from "../services/interactionService";
import ProfileTabGrid from "../components/profile/ProfileTabGrid";
import { useUploads } from "../context/useUploads";

function Bio({ bio, className }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const textRef = React.useRef(null);

  useEffect(() => {
    const checkOverflow = () => {
      if (textRef.current) {
        const prev = textRef.current.style.WebkitLineClamp;
        textRef.current.style.WebkitLineClamp = 4;
        const isOverflowing =
          textRef.current.scrollHeight > textRef.current.clientHeight;
        setShowButton(isOverflowing);
        textRef.current.style.WebkitLineClamp = prev;
      }
    };
    checkOverflow();
    const timeoutId = setTimeout(checkOverflow, 50);
    window.addEventListener("resize", checkOverflow);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", checkOverflow);
    };
  }, [bio]);

  if (!bio) return null;

  return (
    <div className={className}>
      <p
        ref={textRef}
        style={{
          color: "var(--text-secondary)",
          whiteSpace: "pre-wrap",
          display: "-webkit-box",
          WebkitLineClamp: isExpanded ? "unset" : 4,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          margin: 0,
        }}
      >
        {bio}
      </p>
      {showButton && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-1 p-0 text-sm font-semibold border-none bg-transparent text-blue-400 hover:opacity-80 transition-opacity cursor-pointer"
        >
          {isExpanded ? "View less" : "View more"}
        </button>
      )}
    </div>
  );
}

const ProfileStats = React.memo(function ProfileStats({
  postCount = 0,
  profileViewCount = 0,
  totalPostImpressions = 0,
  isMobile = false,
}) {
  const stats = [
    { value: postCount, label: "posts" },
    { value: profileViewCount, label: "profile views" },
    {
      value: totalPostImpressions,
      label:
        totalPostImpressions === 1 ? "post impression" : "post impressions",
    },
  ];

  if (isMobile) {
    return (
      <div
        className="mb-1 w-full justify-center sm:hidden flex"
        style={{ color: "var(--text-primary)" }}
      >
        {stats.map(({ value, label }) => (
          <div key={label} className="flex-col flex-1 flex items-center">
            <strong className="font-bold text-base sm:text-lg">{value}</strong>
            <span
              className="mt-0.5 text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className="my-4 gap-4 text-sm hidden sm:flex 4xl:my-6 md:text-base 4xl:text-xl md:gap-6 4xl:gap-10"
      style={{ color: "var(--text-primary)" }}
    >
      {stats.map(({ value, label }) => (
        <span key={label}>
          <strong className="font-semibold">{value}</strong> {label}
        </span>
      ))}
    </div>
  );
});

function ProfileContent({ data, username, isLoadingPosts = false }) {
  console.log("Profile", data);
  const navigate = useNavigate();
  const profileDataObj = data?.data || data || {};
  const { user, images = [], videos = [] } = profileDataObj;
  const [imgErr, setImgErr] = useState(false);

  const [prevImages, setPrevImages] = useState(images);
  const [imagesList, setImagesList] = useState(images);
  const [prevVideos, setPrevVideos] = useState(videos);
  const [videosList, setVideosList] = useState(videos);
  const [resharesList, setResharesList] = useState([]);
  const [hasFetchedReshares, setHasFetchedReshares] = useState(false);
  const [isResharesLoading, setIsResharesLoading] = useState(false);
  const [resharesError, setResharesError] = useState(null);
  const [sparksList, setSparksList] = useState([]);
  const [hasFetchedSparks, setHasFetchedSparks] = useState(false);
  const [isSparksLoading, setIsSparksLoading] = useState(false);
  const [sparksError, setSparksError] = useState(null);
  const [archiveList, setArchiveList] = useState([]);
  const [hasFetchedArchive, setHasFetchedArchive] = useState(false);
  const [isArchiveLoading, setIsArchiveLoading] = useState(false);
  const [archiveError, setArchiveError] = useState(null);

  if (images !== prevImages) {
    setPrevImages(images);
    setImagesList(images);
  }

  console.log("[Profile Content Render] Lists:", {
    imagesCount: imagesList.length,
    videosCount: videosList.length,
    resharesCount: resharesList.length,
    sparksCount: sparksList.length,
    archiveCount: archiveList.length,
    imagesList,
    videosList,
    resharesList,
    sparksList,
    archiveList,
  });

  if (videos !== prevVideos) {
    setPrevVideos(videos);
    setVideosList(videos);
  }

  /**
   * Cross-Tab Interaction Synchronization
   *
   * Step 1: Takes updated interaction counts & flags from PostInteractions / PostDetailModal.
   * Step 2: Uses syncPostInteraction() to simultaneously broadcast the update to:
   *         - selectedPost (keeps open PostDetailModal in sync)
   *         - imagesList   (keeps Images tab in sync)
   *         - videosList   (keeps Videos tab in sync)
   *         - resharesList (keeps Reshares tab in sync)
   *         - archiveList  (keeps Archived tab in sync)
   * Step 3: Guarantees consistent status without needing a page refresh or refetch.
   */
  const handleInteraction = (postId, updatedData) => {
    syncPostInteraction(
      [
        setSelectedPost,
        setImagesList,
        setVideosList,
        setResharesList,
        setSparksList,
        setArchiveList,
      ],
      postId,
      updatedData,
    );
  };

  const profileDescription =
    (typeof user?.tagline === "string" ? user.tagline.trim() : "") ||
    (user?.username
      ? `Discover @${user.username}'s public profile on LookSphere.`
      : "View your LookSphere profile and manage your personal media.");
  const profileImage = resolveMetadataImage(
    user?.profileImage,
    window.location.origin,
  );
  const profileStructuredData = createUserProfileStructuredData(
    user || {},
    getCanonicalUrl(window.location),
    profileDescription,
    profileImage,
  );

  useDocumentMetadata(
    user?.username ? `@${user.username}'s profile` : "Profile",
    profileDescription,
    true,
    {
      image: user?.profileImage,
      imageAlt: user?.profileImage
        ? `Profile image for @${user.username}`
        : undefined,
      openGraphType: "profile",
      structuredData: profileStructuredData,
    },
  );

  const storedUser = localStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;
  const isOwnProfile =
    !username || (currentUser && currentUser.username === username);

  const [activeTab, setActiveTab] = useState("images"); // "images" or "videos"
  const [mediaType, setMediaType] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);
  const [showProfileImage, setShowProfileImage] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const { startUpload } = useUploads();
  const revalidator = useRevalidator();

  const handleCopyProfileLink = () => {
    const profileUrl = `${window.location.origin}/profile/${user.username}`;
    navigator.clipboard
      .writeText(profileUrl)
      .then(() => {
        setLinkCopied(true);
        toast.success("Profile link copied to clipboard!");
        setTimeout(() => setLinkCopied(false), 2000);
      })
      .catch(() => {
        toast.error("Failed to copy profile link.");
      });
  };

  const handleTriggerUpload = (type) => {
    setMediaType(type);
    setIsModalOpen(true);
  };

  const handleModalSubmit = ({ file, caption, altText }) => {
    startUpload({
      file,
      mediaType,
      caption,
      altText,
      onSuccess: () => revalidator.revalidate(),
    });
    setIsModalOpen(false);
  };

  const fetchReshares = async (force = false) => {
    if (!user?._id) return;
    if (hasFetchedReshares && !force) return;

    setIsResharesLoading(true);
    setResharesError(null);
    try {
      const response = await interactionService.getUserInteractions(
        user._id,
        "reshare",
      );
      console.log("[Profile] Raw reshares API response:", response);
      const items = response?.data || [];
      // Flatten populated postId objects to conform to post structure
      const formattedPosts = items
        .map((item) => {
          if (!item.postId) return null;
          return {
            ...item.postId,
            resharedAt: item.createdAt,
            has: {
              sparked: Boolean(item.postId.has?.sparked),
              archived: Boolean(item.postId.has?.archived),
              reshared: Boolean(item.postId.has?.reshared),
              // If viewing own profile, user definitely reshared this item
              ...(isOwnProfile ? { reshared: true } : {}),
            },
          };
        })
        .filter(Boolean);

      setResharesList(formattedPosts);
      setHasFetchedReshares(true);
    } catch (err) {
      console.error("Failed to fetch reshares:", err);
      setResharesError(err?.message || "Could not load reshared posts");
    } finally {
      setIsResharesLoading(false);
    }
  };

  const fetchSparks = async (force = false) => {
    if (!user?._id) return;
    if (hasFetchedSparks && !force) return;

    setIsSparksLoading(true);
    setSparksError(null);
    try {
      const response = await interactionService.getUserInteractions(
        user._id,
        "spark",
      );
      console.log("[Profile] Raw sparks API response:", response);
      const items = response?.data || [];
      const formattedPosts = items
        .map((item) => {
          if (!item.postId) return null;
          return {
            ...item.postId,
            sparkedAt: item.createdAt,
            has: {
              sparked: true,
              archived: Boolean(item.postId.has?.archived),
              reshared: Boolean(item.postId.has?.reshared),
            },
          };
        })
        .filter(Boolean);

      setSparksList(formattedPosts);
      setHasFetchedSparks(true);
    } catch (err) {
      console.error("Failed to fetch sparked posts:", err);
      setSparksError(err?.message || "Could not load sparked posts");
    } finally {
      setIsSparksLoading(false);
    }
  };

  const fetchArchive = async (force = false) => {
    if (!user?._id) return;
    if (hasFetchedArchive && !force) return;

    setIsArchiveLoading(true);
    setArchiveError(null);
    try {
      const response = await interactionService.getUserInteractions(
        user._id,
        "archive",
      );
      console.log("[Profile] Raw archive API response:", response);
      const items = response?.data || [];
      const formattedPosts = items
        .map((item) => {
          if (!item.postId) return null;
          return {
            ...item.postId,
            archivedAt: item.createdAt,
            has: {
              sparked: Boolean(item.postId.has?.sparked),
              reshared: Boolean(item.postId.has?.reshared),
              archived: true,
            },
          };
        })
        .filter(Boolean);

      setArchiveList(formattedPosts);
      setHasFetchedArchive(true);
    } catch (err) {
      console.error("Failed to fetch archived posts:", err);
      setArchiveError(err?.message || "Could not load archived posts");
    } finally {
      setIsArchiveLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === "reshare" && !hasFetchedReshares) {
      fetchReshares();
    } else if (tab === "sparked" && !hasFetchedSparks) {
      fetchSparks();
    } else if (tab === "archive" && !hasFetchedArchive) {
      fetchArchive();
    }
  };

  const handlePostClick = (post) => {
    const postAuthorId =
      post?.userId?._id || post?.userId || post?.author?._id || post?.author;
    const isCurrentUserAuthor =
      currentUser?._id &&
      postAuthorId &&
      String(postAuthorId) === String(currentUser._id);

    if (!isCurrentUserAuthor && post._id) {
      // Optimistically update impression count locally so modal opens instantly
      const updatedData = {
        counts: { impression: (post.counts?.impression ?? 0) + 1 },
      };
      setSelectedPost(applyPostInteraction(post, post._id, updatedData));
      setImagesList((prev) =>
        applyPostInteraction(prev, post._id, updatedData),
      );
      setVideosList((prev) =>
        applyPostInteraction(prev, post._id, updatedData),
      );
      setResharesList((prev) =>
        applyPostInteraction(prev, post._id, updatedData),
      );
      setSparksList((prev) =>
        applyPostInteraction(prev, post._id, updatedData),
      );
      setArchiveList((prev) =>
        applyPostInteraction(prev, post._id, updatedData),
      );

      // Passive fire-and-forget impression tracking in background
      trackPostImpression(post._id).catch(() => {});
    } else {
      setSelectedPost(post);
    }
  };

  if (!data) return <ProfileSkeleton />;

  if (!user) {
    return (
      <div className="flex-col pb-24 px-4 w-full mx-auto justify-center text-center flex items-center">
        <div
          className="mb-4 w-20 h-20 rounded-full justify-center shadow-sm flex items-center"
          style={{
            backgroundColor: "var(--surface-input)",
            border: "1px solid var(--border-normal)",
          }}
        >
          <User size={38} style={{ color: "var(--text-muted)" }} />
        </div>
        <h2
          className="mb-2 text-xl font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          User Not Found
        </h2>
        <p
          className="mb-6 text-sm max-w-sm leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          The profile you are looking for doesn't exist or has been removed.
        </p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="group inline-flex cursor-pointer items-center gap-2 border-none bg-transparent text-sm font-semibold transition-colors"
          style={{ color: "white" }}
          onMouseEnter={(event) =>
            (event.currentTarget.style.color = "var(--primary-500)")
          }
          onMouseLeave={(event) => (event.currentTarget.style.color = "white")}
          onFocus={(event) =>
            (event.currentTarget.style.color = "var(--primary-500)")
          }
          onBlur={(event) => (event.currentTarget.style.color = "white")}
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
          Back
        </button>
      </div>
    );
  }

  return (
    <>
      <main className="w-full mx-auto pb-16">
        {/* --- Profile Header --- */}
        <section className="max-w-170 4xl:max-w-250 mx-auto flex flex-col items-start gap-3 sm:gap-6 justify-center">
          <h1 className="sr-only">{user.username}</h1>
          <div className="flex w-full justify-between items-center sm:mb-2">
            <div className="hidden sm:flex items-center gap-2">
              <div
                aria-hidden="true"
                className="text-2xl md:text-3xl 4xl:text-5xl font-bold tracking-wide"
                style={{ color: "var(--text-primary)" }}
              >
                {user.username}
              </div>
              <button
                onClick={handleCopyProfileLink}
                className="shrink-0 flex items-center justify-center rounded-lg transition-all hover:opacity-80 cursor-pointer"
                style={{
                  color: linkCopied
                    ? "var(--success, #22c55e)"
                    : "var(--primary-500)",
                }}
                title={linkCopied ? "Copied!" : "Copy profile link"}
              >
                {linkCopied ? <Check size={18} /> : <LinkIcon size={18} />}
              </button>
            </div>

            {/* --- Back Button --- */}

            <div className="shrink-0 ml-auto">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="group inline-flex cursor-pointer items-center gap-2 border-none bg-transparent text-sm font-semibold transition-colors"
                style={{ color: "white" }}
                onMouseEnter={(event) =>
                  (event.currentTarget.style.color = "var(--primary-500)")
                }
                onMouseLeave={(event) =>
                  (event.currentTarget.style.color = "white")
                }
                onFocus={(event) =>
                  (event.currentTarget.style.color = "var(--primary-500)")
                }
                onBlur={(event) =>
                  (event.currentTarget.style.color = "white")
                }
              >
                <ArrowLeft
                  size={16}
                  className="transition-transform duration-200 group-hover:-translate-x-1"
                />
                Back
              </button>
            </div>
          </div>

          <div className="flex flex-row items-start sm:items-start w-full mb-2 4xl:mb-6">
            {/* Profile Image */}
            <div
              className="flex items-center justify-center overflow-hidden border shadow-sm shrink-0 sm:w-37.5 sm:h-37.5 4xl:w-55 4xl:h-55 w-22.5 h-22.5 sm:mr-7 mr-4 4xl:mr-12"
              style={{
                backgroundColor: "var(--bg-primary)",
                borderColor: "var(--border-strong)",
                borderRadius: "56%",
                cursor: user.profileImage && !imgErr ? "pointer" : "default",
              }}
              onClick={() =>
                user.profileImage && !imgErr && setShowProfileImage(true)
              }
            >
              {user.profileImage && !imgErr ? (
                <img
                  src={user.profileImage}
                  onError={() => setImgErr(true)}
                  alt={`Profile image: ${user.username}${user.tagline ? " - " + user.tagline : ""}`}
                  className="w-full"
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  style={{
                    borderRadius: "100%",
                    objectFit: "cover",
                    height: "100%",
                  }}
                />
              ) : (
                <User size={40} style={{ color: "var(--text-muted)" }} />
              )}
            </div>

            {/* Profile Info */}
            <div className="flex flex-col items-start text-left gap-2 sm:gap-0 mt-1.5 sm:mt-2 4xl:mt-4 4xl:gap-2">
              <div className="sm:hidden flex items-center gap-1.5">
                <div
                  aria-hidden="true"
                  className="text-xl font-bold tracking-wide"
                  style={{ color: "var(--text-primary)" }}
                >
                  {user.username}
                </div>
                <button
                  onClick={handleCopyProfileLink}
                  className="shrink-0 flex items-center justify-center rounded-lg transition-all hover:opacity-80 cursor-pointer"
                  style={{
                    color: linkCopied
                      ? "var(--success, #22c55e)"
                      : "var(--primary-500)",
                  }}
                  title={linkCopied ? "Copied!" : "Copy profile link"}
                >
                  {linkCopied ? <Check size={16} /> : <LinkIcon size={16} />}
                </button>
              </div>
              <div
                className="text-sm sm:text-base md:text-lg 4xl:text-2xl font-medium sm:font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                {user.tagline}
              </div>

              <ProfileStats
                postCount={user.postCount}
                profileViewCount={user.profileViewCount}
                totalPostImpressions={user.totalPostImpressions || 0}
              />

              <Bio
                bio={user.bio}
                className="hidden sm:flex flex-col items-start text-sm md:text-base 4xl:text-xl leading-relaxed 4xl:leading-loose"
              />
            </div>
          </div>

          <ProfileStats
            postCount={user.postCount}
            profileViewCount={user.profileViewCount}
            totalPostImpressions={user.totalPostImpressions || 0}
            isMobile={true}
          />

          <Bio
            bio={user.bio}
            className="block sm:hidden text-sm md:text-base leading-relaxed"
          />

          {/* Edit Profile Button */}
          {isOwnProfile && (
            <NavLink
              to="/edit-profile"
              className="btn btn-secondary w-[50%] md:w-full mt-4 max-w-62.5"
              style={{ fontSize: "20px", fontWeight: 500, padding: "0" }}
            >
              Edit Profile
            </NavLink>
          )}
        </section>

        <hr className="mt-8" style={{ borderColor: "var(--border-normal)" }} />

        {/* --- Feed Tabs --- */}
        <section className="tab-container profile-tab-gap mx-auto px-1 py-0.5 sm:py-1 mt-3 sm:mt-5 mb-6 sm:mb-8 4xl:mt-8 4xl:mb-12">
          {[
            { id: "images", label: "Images" },
            { id: "videos", label: "Videos" },
            { id: "reshare", label: "Reshare" },
            ...(isOwnProfile ? [{ id: "archive", label: "Archived" }] : []),
            ...(isOwnProfile ? [{ id: "sparked", label: "Sparks" }] : []),
          ].map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleTabChange(id)}
              className={`tab-btn py-0.5 sm:py-2 px-2 sm:px-5 ${isOwnProfile ? "text-[13.5px]" : "text-[20px]"} sm:text-xl 4xl:px-10 4xl:py-4 4xl:text-3xl ${activeTab === id ? "active" : ""}`}
            >
              {label}
            </button>
          ))}
        </section>

        {/* --- Feed Content --- */}
        <section className="w-full">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-1 profile-grid">
            <ProfileTabGrid
              tabType={activeTab}
              items={
                activeTab === "images"
                  ? imagesList
                  : activeTab === "videos"
                    ? videosList
                    : activeTab === "reshare"
                      ? resharesList
                      : activeTab === "archive"
                        ? archiveList
                        : activeTab === "sparked"
                          ? sparksList
                          : []
              }
              isLoading={
                (isLoadingPosts &&
                  (activeTab === "images" || activeTab === "videos")) ||
                (activeTab === "reshare" && isResharesLoading) ||
                (activeTab === "archive" && isArchiveLoading) ||
                (activeTab === "sparked" && isSparksLoading)
              }
              error={
                activeTab === "reshare"
                  ? resharesError
                  : activeTab === "archive"
                    ? archiveError
                    : activeTab === "sparked"
                      ? sparksError
                      : null
              }
              user={user}
              isOwnProfile={isOwnProfile}
              onPostClick={handlePostClick}
              onTriggerUpload={handleTriggerUpload}
              onRetry={() => {
                if (activeTab === "reshare") fetchReshares(true);
                else if (activeTab === "archive") fetchArchive(true);
                else if (activeTab === "sparked") fetchSparks(true);
              }}
            />
          </div>
        </section>

        {isOwnProfile && (
          <UploadMediaModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            mediaType={mediaType}
            onSubmit={handleModalSubmit}
          />
        )}

        <PostDetailModal
          key={selectedPost?._id}
          isOpen={!!selectedPost}
          onClose={() => setSelectedPost(null)}
          post={selectedPost}
          profileUser={user}
          onInteraction={handleInteraction}
        />

        <ImageModal
          isOpen={showProfileImage}
          imageUrl={user?.profileImage}
          alt={user?.username ? `Profile image: ${user.username}` : "Profile"}
          onClose={() => setShowProfileImage(false)}
        />
      </main>
    </>
  );
}

export default function Profile() {
  const { username } = useParams();
  const { profileData, cachedUser } = useLoaderData();
  const revalidator = useRevalidator();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [username]);

  // Loading fallback: If own profile and cached user is in localStorage, show profile immediately with cached details
  const fallbackElement = cachedUser ? (
    <ProfileContent
      data={{ data: { user: cachedUser, images: [], videos: [] } }}
      username={username}
      isLoadingPosts={true}
    />
  ) : (
    <ProfileSkeleton />
  );

  return (
    <Suspense fallback={fallbackElement}>
      <Await
        resolve={profileData}
        errorElement={
          cachedUser ? (
            <ProfileContent
              data={{ data: { user: cachedUser, images: [], videos: [] } }}
              username={username}
            />
          ) : (
            <DataErrorState
              skeleton={ProfileSkeleton}
              message="Failed to load profile. Check your network or try again."
              onRetry={() => revalidator.revalidate()}
            />
          )
        }
      >
        {(data) => (
          <ProfileContent
            key={data?.data?.user?._id || data?.user?._id || username || "self"}
            data={data}
            username={username}
          />
        )}
      </Await>
    </Suspense>
  );
}
