import { useEffect } from "react";
import { Outlet, useLocation, useNavigation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ToastContainer, toast } from "react-toastify";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { ContactFormProvider } from "../context/ContactFormContext";
import { UploadProvider } from "../context/UploadContext";
import "react-toastify/dist/ReactToastify.css";

export default function AppLayout() {
  const location = useLocation();
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname, location.search]);

  // Global connectivity & unhandled rejection listeners
  useEffect(() => {
    const handleOffline = () => {
      toast.error("You are offline. Please check your internet connection.", {
        toastId: "app-offline",
      });
    };
    const handleOnline = () => {
      toast.success("Back online! Connection restored.", {
        toastId: "app-online",
      });
    };
    const handleUnhandledRejection = (event) => {
      console.warn(
        "Unhandled async rejection:",
        event.reason?.message || event.reason,
      );
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener(
        "unhandledrejection",
        handleUnhandledRejection,
      );
    };
  }, []);


  return (
    <UploadProvider>
      <ContactFormProvider>
        <div className="flex-col min-h-screen app-container flex">
          {isLoading && <div className="top-loading-bar" />}
          <Header />
          <main
            className="px-0 main-content grow"
          >
            <Outlet key={location.pathname} />
          </main>
          <Footer />
          <ToastContainer
            position="top-right"
            autoClose={1700}
            limit={1}
            theme="dark"
          />
          <Analytics />
          <SpeedInsights />
        </div>
      </ContactFormProvider>
    </UploadProvider>
  );
}
