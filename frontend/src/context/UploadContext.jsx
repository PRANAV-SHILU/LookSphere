import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Loader2 } from "lucide-react";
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
  const visibleJobs = jobs.filter((job) => job.status !== "success");
  if (!visibleJobs.length) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 max-w-[calc(100vw-2rem)] space-y-2">
      {visibleJobs.map((job) => {
        const uploadLabel =
          job.caption?.trim() || job.altText?.trim() || job.file?.name;
        return (
          <div
            key={job.id}
            className="rounded-lg border p-3 shadow-lg"
            style={{
              backgroundColor: "var(--surface-card)",
              borderColor: "var(--border-normal)",
            }}
          >
            <div
              className="flex items-center justify-between gap-2 text-sm"
              style={{ color: "var(--text-primary)" }}
            >
              <div className="flex items-center gap-2">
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
                  className="btn btn-secondary text-xs"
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
                  className="mt-2 text-xs"
                  onClick={() => onRemove(job.id)}
                  style={{ color: "var(--text-muted)" }}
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
