import { useState } from "react";
import { toast } from "react-toastify";
import { uploadUserPost } from "../services/postService";
import { UploadContext } from "./uploadContextValue";

export function UploadProvider({ children }) {
  const [jobs, setJobs] = useState([]);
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
    updateJob(job.id, { status: "uploading", progress: 0 });
    uploadUserPost(payload, {
      onProgress: (progress) => updateJob(job.id, { progress }),
    })
      .then(() => {
        updateJob(job.id, { status: "success", progress: 100 });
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
      progress: 0,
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
      {visibleJobs.map((job) => (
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
            <span>
              {job.status === "failed"
                ? "Upload failed"
                : `Uploading ${job.progress}%`}
            </span>
            {job.status === "failed" && (
              <button
                className="btn btn-secondary text-xs"
                onClick={() => onRetry(job)}
              >
                Retry
              </button>
            )}
          </div>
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
            <div className="mt-2 h-1 overflow-hidden rounded bg-gray-300">
              <div
                className="h-full bg-blue-500 transition-all"
                style={{ width: `${job.progress}%` }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
