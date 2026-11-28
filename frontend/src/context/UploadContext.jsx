import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { GripVertical, Loader2 } from "lucide-react";
import { uploadUserPost } from "../services/postService";
import { UploadContext } from "./uploadContextValue";

export function UploadProvider({ children }) {
  const [jobs, setJobs] = useState([]);
  const hasPendingUpload = jobs.some((job) => job.status !== "success");

  useEffect(() => {
    if (!hasPendingUpload) return;

    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasPendingUpload]);

  const updateJob = (id, changes) =>
    setJobs((current) =>
      current.map((job) => (job.id === id ? { ...job, ...changes } : job)),
    );
  const runUpload = (job) => {
    const payload = new FormData();
    payload.append("media", job.file);
    payload.append("mediaType", job.mediaType);
    payload.append("caption", job.caption);
    payload.append("altText", job.altText);
    updateJob(job.id, { status: "uploading" });
    uploadUserPost(payload)
      .then(() => {
        updateJob(job.id, { status: "success" });
        job.onSuccess?.();
        toast.success("Post uploaded successfully!");
      })
      .catch((error) =>
        updateJob(job.id, { status: "failed", error: error.message }),
      );
  };
  const startUpload = (details) => {
    const job = {
      ...details,
      id: crypto.randomUUID(),
      status: "queued",
    };
    setJobs((current) => [...current, job]);
    runUpload(job);
  };
  const removeUpload = (id) =>
    setJobs((current) => current.filter((job) => job.id !== id));

  return (
    <UploadContext.Provider
      value={{ startUpload, retryUpload: runUpload, removeUpload }}
    >
      {children}
      <UploadStatus jobs={jobs} onRetry={runUpload} onRemove={removeUpload} />
    </UploadContext.Provider>
  );
}

function UploadStatus({ jobs, onRetry, onRemove }) {
  const [cardPositions, setCardPositions] = useState({});
  const [draggingId, setDraggingId] = useState(null);
  const cardRefs = useRef(new Map());
  const dragRef = useRef(null);
  const visibleJobs = jobs.filter((job) => job.status !== "success");

  const handlePointerDown = (event, id) => {
    if (event.button !== 0 || event.target.closest("button")) return;

    const card = cardRefs.current.get(id);
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    const position = cardPositions[id] || { x: 0, y: 0 };
    dragRef.current = {
      id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
      baseLeft: bounds.left - position.x,
      baseTop: bounds.top - position.y,
      width: bounds.width,
      height: bounds.height,
    };
    setDraggingId(id);
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event, id) => {
    const drag = dragRef.current;
    if (drag?.id !== id || drag.pointerId !== event.pointerId) return;

    const minX = 8 - drag.baseLeft;
    const maxX = window.innerWidth - 8 - drag.baseLeft - drag.width;
    const minY = 8 - drag.baseTop;
    const maxY = window.innerHeight - 8 - drag.baseTop - drag.height;
    const x = drag.originX + event.clientX - drag.startX;
    const y = drag.originY + event.clientY - drag.startY;
    setCardPositions((current) => ({
      ...current,
      [id]: {
        x: Math.max(minX, Math.min(maxX, x)),
        y: Math.max(minY, Math.min(maxY, y)),
      },
    }));
  };

  const handlePointerUp = (event, id) => {
    if (
      dragRef.current?.id === id &&
      dragRef.current.pointerId === event.pointerId
    ) {
      dragRef.current = null;
      setDraggingId(null);
    }
  };

  if (!visibleJobs.length) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 max-w-[calc(100vw-2rem)] space-y-2">
      {visibleJobs.map((job) => {
        const uploadLabel =
          job.caption?.trim() || job.altText?.trim() || job.file?.name;
        return (
          <div
            ref={(element) => {
              if (element) cardRefs.current.set(job.id, element);
              else cardRefs.current.delete(job.id);
            }}
            key={job.id}
            className="relative rounded-lg border p-3 shadow-lg"
            style={{
              backgroundColor: "var(--surface-card)",
              borderColor: "var(--border-normal)",
              transform: cardPositions[job.id]
                ? `translate(${cardPositions[job.id].x}px, ${cardPositions[job.id].y}px)`
                : undefined,
              zIndex: draggingId === job.id ? 1 : undefined,
            }}
          >
            <div
              className="flex touch-none select-none items-center justify-between gap-2 text-sm cursor-grab active:cursor-grabbing"
              style={{ color: "var(--text-primary)" }}
              onPointerDown={(event) => handlePointerDown(event, job.id)}
              onPointerMove={(event) => handlePointerMove(event, job.id)}
              onPointerUp={(event) => handlePointerUp(event, job.id)}
              onPointerCancel={(event) => handlePointerUp(event, job.id)}
              title="Drag to move upload status"
            >
              <div className="flex min-w-0 items-center gap-2">
                <GripVertical
                  size={14}
                  className="shrink-0"
                  style={{ color: "var(--text-muted)" }}
                  aria-hidden="true"
                />
                {job.status !== "failed" && (
                  <Loader2
                    size={14}
                    className="shrink-0 animate-spin motion-reduce:animate-none"
                    style={{ color: "var(--primary-500)" }}
                    aria-hidden="true"
                  />
                )}
                <span>
                  {job.status === "failed" ? "Upload failed" : "Uploading post"}
                </span>
              </div>
              {job.status === "failed" && (
                <button
                  className="btn btn-secondary upload-retry-button cursor-pointer text-xs transition-colors hover:text-(--primary-500)"
                  onClick={() => onRetry(job)}
                >
                  Retry
                </button>
              )}
            </div>
            {uploadLabel && (
              <p
                className="mt-1 truncate text-xs"
                style={{ color: "var(--text-muted)" }}
                title={uploadLabel}
              >
                {uploadLabel}
              </p>
            )}
            {job.status === "failed" ? (
              <>
                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--status-error)" }}
                >
                  {job.error}
                </p>
                <button
                  className="mt-2 cursor-pointer text-xs text-(--text-muted) transition-colors hover:text-red-500"
                  onClick={() => onRemove(job.id)}
                >
                  Remove
                </button>
              </>
            ) : (
              <>
                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  Please wait while your post uploads.
                </p>
                <div
                  className="mt-2 h-1 overflow-hidden rounded-full bg-gray-300/50"
                  role="progressbar"
                  aria-label="Upload in progress"
                  aria-valuetext="Upload progress is indeterminate"
                >
                  <div className="upload-indeterminate-bar h-full w-1/3 rounded-full bg-blue-500" />
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
