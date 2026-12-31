import { useContext } from "react";
import { UploadContext } from "./uploadContextValue";

export function useUploads() {
  return useContext(UploadContext);
}
