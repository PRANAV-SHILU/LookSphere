import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./main.css";
import router from "./routes/router.jsx";

// Block casual drag-to-save and right-click save menus on images and videos
// without affecting intentional UI dragging (e.g., upload status cards).
const preventMediaSnatch = (event) => {
  if (event.target instanceof Element && event.target.closest("img, video")) {
    event.preventDefault();
  }
};
document.addEventListener("dragstart", preventMediaSnatch);
document.addEventListener("contextmenu", preventMediaSnatch);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
