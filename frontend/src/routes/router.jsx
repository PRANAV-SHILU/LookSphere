import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import AppLayout from "../Layout/AppLayout.jsx";
import PageNotFound from "../components/PageNotFound.jsx";
import ErrorBoundary from "../components/ErrorBoundary.jsx";

const Home = lazy(() => import("../pages/Home.jsx"));
const Login = lazy(() => import("../pages/Login.jsx"));
const Register = lazy(() => import("../pages/Register.jsx"));
const EditProfile = lazy(() => import("../pages/EditProfile.jsx"));
// Static imports for core feed/discovery pages to prevent layout shifts & missing headers on initial load/refresh:
// Lazy alternatives:
// const Creators = lazy(() => import("../pages/Creators.jsx"));
// const Feed = lazy(() => import("../pages/Feed.jsx"));
// const Explore = lazy(() => import("../pages/Explore.jsx"));
// const MyInquiries = lazy(() => import("../pages/MyInquiries.jsx"));
import Creators from "../pages/Creators.jsx";
import Feed from "../pages/Feed.jsx";
import Explore from "../pages/Explore.jsx";
import MyInquiries from "../pages/MyInquiries.jsx";
const Profile = lazy(() => import("../pages/Profile.jsx"));
const Dashboard = lazy(() => import("../pages/Dashboard.jsx"));
const PrivacyPolicy = lazy(() => import("../pages/PrivacyPolicy.jsx"));
const TermsAndConditions = lazy(
  () => import("../pages/TermsAndConditions.jsx"),
);
const WhatsNew = lazy(() => import("../pages/WhatsNew.jsx"));
const FAQ = lazy(() => import("../pages/FAQ.jsx"));
const About = lazy(() => import("../pages/About.jsx"));
const Roadmap = lazy(() => import("../pages/Roadmap.jsx"));
const ContactUs = lazy(() => import("../pages/ContactUs.jsx"));
const DeveloperProfile = lazy(() => import("../pages/DeveloperProfile.jsx"));
const AdminContact = lazy(() => import("../pages/AdminContact.jsx"));
const Settings = lazy(() => import("../pages/Settings.jsx"));
const ChangePassword = lazy(() => import("../pages/ChangePassword.jsx"));
const ChangeEmail = lazy(() => import("../pages/ChangeEmail.jsx"));
const PostDetail = lazy(() => import("../pages/PostDetail.jsx"));
const TechnicalArticles = lazy(() => import("../pages/TechnicalArticles.jsx"));
const TechnicalArticle = lazy(() => import("../pages/TechnicalArticle.jsx"));

import FeedSkeleton from "../skeletons/FeedSkeleton.jsx";
import ExploreSkeleton from "../skeletons/ExploreSkeleton.jsx";
import ProfileSkeleton from "../skeletons/ProfileSkeleton.jsx";
import CreatorsSkeleton from "../skeletons/CreatorsSkeleton.jsx";
import MyInquiriesSkeleton from "../skeletons/MyInquiriesSkeleton.jsx";
import { PageLoader } from "../shared-components/shared-components.jsx";

import { registerAction } from "../actions/registerAction";
import { loginAction } from "../actions/loginAction";
import { logoutAction } from "../actions/logoutAction.jsx";
import { editProfileAction } from "../actions/editProfileAction.jsx";
import { uploadAction } from "../actions/uploadAction.jsx";
import { contactAction } from "../actions/contactAction.jsx";
import { changePasswordAction } from "../actions/changePasswordAction.jsx";
import { changeEmailAction } from "../actions/changeEmailAction.jsx";

import { authLoader } from "../loaders/authLoader.js";
import { SEO_ROUTES } from "../utils/seoRoutes.js";
import { profileLoader } from "../loaders/profileLoader.jsx";
import { creatorsLoader } from "../loaders/creatorsLoader.jsx";
import { feedLoader } from "../loaders/feedLoader.jsx";
import { editProfileLoader } from "../loaders/editProfileLoader.jsx";
import { redirectIfAuthenticated } from "../loaders/redirectIfAuthenticated.jsx";
import { dashboardLoader } from "../loaders/dashboardLoader.jsx";
import { adminContactLoader } from "../loaders/adminContactLoader.jsx";
import { myInquiriesLoader } from "../loaders/myInquiriesLoader.jsx";
import { postDetailLoader } from "../loaders/postDetailLoader.jsx";

const router = createBrowserRouter([
  {
    id: "root",
    path: "/",
    Component: AppLayout,
    loader: authLoader,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        handle: { seo: SEO_ROUTES.home },
        element: (
          <Suspense fallback={<PageLoader />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "register",
        handle: { seo: SEO_ROUTES.register },
        element: (
          <Suspense fallback={<PageLoader />}>
            <Register />
          </Suspense>
        ),
        loader: redirectIfAuthenticated,
        action: registerAction,
      },
      {
        path: "login",
        handle: { seo: SEO_ROUTES.login },
        element: (
          <Suspense fallback={<PageLoader />}>
            <Login />
          </Suspense>
        ),
        loader: redirectIfAuthenticated,
        action: loginAction,
      },
      {
        path: "logout",
        handle: { seo: SEO_ROUTES.logout },
        action: logoutAction,
      },
      {
        path: "creators",
        handle: { seo: SEO_ROUTES.creators },
        element: <Creators />,
        // Lazy element alternative:
        // element: (
        //   <Suspense fallback={<CreatorsSkeleton />}>
        //     <Creators />
        //   </Suspense>
        // ),
        loader: creatorsLoader,
      },
      {
        path: "feed",
        handle: { seo: SEO_ROUTES.feed },
        element: <Feed />,
        // Lazy element alternative:
        // element: (
        //   <Suspense fallback={<FeedSkeleton />}>
        //     <Feed />
        //   </Suspense>
        // ),
        loader: feedLoader(10),
      },
      {
        path: "posts/:id",
        handle: { seo: SEO_ROUTES.post },
        element: (
          <Suspense fallback={<PageLoader />}>
            <PostDetail />
          </Suspense>
        ),
        loader: postDetailLoader,
      },
      {
        path: "articles",
        handle: { seo: SEO_ROUTES.articles },
        element: (
          <Suspense fallback={<PageLoader />}>
            <TechnicalArticles />
          </Suspense>
        ),
      },
      {
        path: "articles/:id",
        handle: { seo: SEO_ROUTES.article },
        element: (
          <Suspense fallback={<PageLoader />}>
            <TechnicalArticle />
          </Suspense>
        ),
      },
      {
        path: "admin/dashboard",
        handle: { seo: SEO_ROUTES.adminDashboard },
        element: (
          <Suspense fallback={<PageLoader />}>
            <Dashboard />
          </Suspense>
        ),
        loader: dashboardLoader,
      },
      {
        path: "admin/contact",
        handle: { seo: SEO_ROUTES.adminContact },
        element: (
          <Suspense fallback={<PageLoader />}>
            <AdminContact />
          </Suspense>
        ),
        loader: adminContactLoader,
      },
      {
        path: "explore",
        handle: { seo: SEO_ROUTES.explore },
        element: <Explore />,
        // Lazy element alternative:
        // element: (
        //   <Suspense fallback={<ExploreSkeleton />}>
        //     <Explore />
        //   </Suspense>
        // ),
        loader: feedLoader(20),
      },
      {
        path: "profile",
        handle: { seo: SEO_ROUTES.profile },
        element: (
          <Suspense fallback={<ProfileSkeleton />}>
            <Profile />
          </Suspense>
        ),
        loader: profileLoader,
        action: uploadAction,
      },
      {
        path: "profile/:username",
        handle: { seo: SEO_ROUTES.publicProfile },
        element: (
          <Suspense fallback={<ProfileSkeleton />}>
            <Profile />
          </Suspense>
        ),
        loader: profileLoader,
        action: uploadAction,
      },
      {
        path: "edit-profile",
        handle: { seo: SEO_ROUTES.editProfile },
        element: (
          <Suspense fallback={<PageLoader />}>
            <EditProfile />
          </Suspense>
        ),
        loader: editProfileLoader,
        action: editProfileAction,
      },
      {
        path: "privacy-policy",
        handle: { seo: SEO_ROUTES.privacyPolicy },
        element: (
          <Suspense fallback={<PageLoader />}>
            <PrivacyPolicy />
          </Suspense>
        ),
      },
      {
        path: "terms-and-conditions",
        handle: { seo: SEO_ROUTES.terms },
        element: (
          <Suspense fallback={<PageLoader />}>
            <TermsAndConditions />
          </Suspense>
        ),
      },
      {
        path: "faq",
        handle: { seo: SEO_ROUTES.faq },
        element: (
          <Suspense fallback={<PageLoader />}>
            <FAQ />
          </Suspense>
        ),
      },
      {
        path: "about-us",
        handle: { seo: SEO_ROUTES.about },
        element: (
          <Suspense fallback={<PageLoader />}>
            <About />
          </Suspense>
        ),
      },
      {
        path: "pranav-shilu",
        handle: { seo: SEO_ROUTES.developer },
        element: (
          <Suspense fallback={<PageLoader />}>
            <DeveloperProfile />
          </Suspense>
        ),
      },
      {
        path: "whats-new",
        handle: { seo: SEO_ROUTES.whatsNew },
        element: (
          <Suspense fallback={<PageLoader />}>
            <WhatsNew />
          </Suspense>
        ),
      },
      {
        path: "roadmap",
        handle: { seo: SEO_ROUTES.roadmap },
        element: (
          <Suspense fallback={<PageLoader />}>
            <Roadmap />
          </Suspense>
        ),
      },
      {
        path: "contact-us",
        handle: { seo: SEO_ROUTES.contact },
        element: (
          <Suspense fallback={<PageLoader />}>
            <ContactUs />
          </Suspense>
        ),
        action: contactAction,
      },
      {
        path: "my-inquiries",
        handle: { seo: SEO_ROUTES.myInquiries },
        element: <MyInquiries />,
        // Lazy element alternative:
        // element: (
        //   <Suspense fallback={<MyInquiriesSkeleton />}>
        //     <MyInquiries />
        //   </Suspense>
        // ),
        loader: myInquiriesLoader,
      },
      {
        path: "settings",
        handle: { seo: SEO_ROUTES.settings },
        element: (
          <Suspense fallback={<PageLoader />}>
            <Settings />
          </Suspense>
        ),
      },
      {
        path: "settings/change-password",
        handle: { seo: SEO_ROUTES.changePassword },
        element: (
          <Suspense fallback={<PageLoader />}>
            <ChangePassword />
          </Suspense>
        ),
        action: changePasswordAction,
      },
      {
        path: "settings/change-email",
        handle: { seo: SEO_ROUTES.changeEmail },
        element: (
          <Suspense fallback={<PageLoader />}>
            <ChangeEmail />
          </Suspense>
        ),
        action: changeEmailAction,
      },
    ],
  },
  {
    path: "*",
    Component: PageNotFound,
    handle: { seo: SEO_ROUTES.notFound },
  },
]);

export default router;
