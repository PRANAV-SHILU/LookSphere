<div align="right">Last Modified: 18-Nov-2006</div>

# File Tree: LookSphere

**Root Path:** `LookSphere`

```text
├── 📁 .github
│   ├── 📁 ISSUE_TEMPLATE
│   │   ├── 📝 bug_report.md
│   │   ├── ⚙️ config.yml
│   │   └── 📝 feature_request.md
│   ├── 📝 PULL_REQUEST_TEMPLATE.md
│   └── 📝 SUPPORT.md
├── ⚙️ .gitignore
├── 🧠 Algorithms.md
├── 📁 Backend
│   ├── ⚙️ .env.example
│   ├── ⚙️ .gitignore
│   ├── ⚙️ .node-version
│   ├── 📝 APIs.md
│   ├── 📝 File_Tree.md
│   ├── ⚙️ package-lock.json
│   ├── ⚙️ package.json
│   ├── 📝 Readme.md
│   └── 📁 src
│       ├── 📁 config
│       │   ├── 📄 cloudinaryConfig.js
│       │   └── 📄 db.js
│       ├── 📁 controllers
│       │   ├── 📄 admin.controller.js
│       │   ├── 📄 auth.controller.js
│       │   ├── 📄 contact.controller.js
│       │   ├── 📄 interaction.controller.js
│       │   ├── 📄 post.controller.js
│       │   └── 📄 user.controller.js
│       ├── 📄 index.js
│       ├── 📁 middlewares
│       │   ├── 📄 auth.middleware.js
│       │   └── 📄 upload.middleware.js
│       ├── 📁 models
│       │   ├── 📄 contact.model.js
│       │   ├── 📄 interaction.model.js
│       │   ├── 📄 posts.model.js
│       │   └── 📄 users.model.js
│       ├── 📁 routes
│       │   ├── 📄 admin.route.js
│       │   ├── 📄 auth.routes.js
│       │   ├── 📄 contact.route.js
│       │   ├── 📄 interaction.route.js
│       │   ├── 📄 post.routes.js
│       │   └── 📄 user.routes.js
│       ├── 📁 utils
│       │   ├── 📄 asyncHandler.js
│       │   ├── 📄 cloudinaryUpload.js
│       │   ├── 📄 errorHandler.js
│       │   └── 📄 postHelper.js
│       └── 📁 validators
│           ├── 📄 auth.validator.js
│           ├── 📄 contact.validator.js
│           ├── 📄 post.validator.js
│           └── 📄 user.validator.js
├── 📜 CODE_OF_CONDUCT.md
├── 🤝 CONTRIBUTING.md
├── 🛡️ Error_Handling.md
├── 📝 File_Tree.md
├── 📁 frontend
│   ├── ⚙️ .env.example
│   ├── ⚙️ .gitignore
│   ├── 📁 api
│   │   └── 📄 seo.js
│   ├── 📝 Design.md
│   ├── 📄 eslint.config.js
│   ├── 📝 File_Tree.md
│   ├── 🌐 index.html
│   ├── ⚙️ package-lock.json
│   ├── ⚙️ package.json
│   ├── 📁 public
│   │   ├── 🖼️ developer-avatar.png
│   │   ├── 🖼️ favicon.png
│   │   ├── 📄 manifest.json
│   │   ├── 🖼️ og-image.jpg
│   │   └── 📄 robots.txt
│   ├── 📝 README.md
│   ├── 📁 src
│   │   ├── 📁 actions
│   │   │   ├── 📄 changeEmailAction.jsx
│   │   │   ├── 📄 changePasswordAction.jsx
│   │   │   ├── 📄 contactAction.jsx
│   │   │   ├── 📄 editProfileAction.jsx
│   │   │   ├── 📄 loginAction.jsx
│   │   │   ├── 📄 logoutAction.jsx
│   │   │   ├── 📄 registerAction.jsx
│   │   │   └── 📄 uploadAction.jsx
│   │   ├── 📁 components
│   │   │   ├── 📁 about
│   │   │   │   ├── 📄 AboutDeveloper.jsx
│   │   │   │   ├── 📄 AboutFeatures.jsx
│   │   │   │   ├── 📄 AboutHero.jsx
│   │   │   │   ├── 📄 AboutJourney.jsx
│   │   │   │   └── 📄 AboutTechStack.jsx
│   │   │   ├── 📁 admin
│   │   │   │   ├── 📄 AdminSidebar.jsx
│   │   │   │   └── 📄 ContactCard.jsx
│   │   │   ├── 📁 dashboard
│   │   │   │   ├── 📄 LatestPostsTab.jsx
│   │   │   │   ├── 📄 MetricsTab.jsx
│   │   │   │   └── 📄 RecentActivityTab.jsx
│   │   │   ├── 📄 ErrorBoundary.jsx
│   │   │   ├── 📄 Footer.jsx
│   │   │   ├── 📄 Header.jsx
│   │   │   ├── 📁 home
│   │   │   │   ├── 📄 ActivityFeed.jsx
│   │   │   │   ├── 📄 AppShowcase.jsx
│   │   │   │   ├── 📄 CTASection.jsx
│   │   │   │   ├── 📄 FeaturedArticles.jsx
│   │   │   │   ├── 📄 HeroSection.jsx
│   │   │   │   ├── 📄 HowItWorks.jsx
│   │   │   │   ├── 📄 ReleasesAndVision.jsx
│   │   │   │   ├── 📄 SecurityPrivacy.jsx
│   │   │   │   ├── 📄 SupportAndPolicies.jsx
│   │   │   │   ├── 📄 TechStack.jsx
│   │   │   │   ├── 📄 ThemePreview.jsx
│   │   │   │   ├── 📄 WhatYouCanDo.jsx
│   │   │   │   └── 📄 WhyLookSphere.jsx
│   │   │   ├── 📄 PageNotFound.jsx
│   │   │   ├── 📁 post
│   │   │   │   └── 📄 PostInteractions.jsx
│   │   │   └── 📁 profile
│   │   │       └── 📄 ProfileTabGrid.jsx
│   │   ├── 📁 context
│   │   │   ├── 📄 ContactFormContext.jsx
│   │   │   ├── 📄 UploadContext.jsx
│   │   │   ├── 📄 uploadContextValue.js
│   │   │   └── 📄 useUploads.js
│   │   ├── 📁 hooks
│   │   │   └── 📄 useDocumentMetadata.js
│   │   ├── 📁 Layout
│   │   │   └── 📄 AppLayout.jsx
│   │   ├── 📁 loaders
│   │   │   ├── 📄 adminContactLoader.jsx
│   │   │   ├── 📄 authLoader.js
│   │   │   ├── 📄 creatorsLoader.jsx
│   │   │   ├── 📄 dashboardLoader.jsx
│   │   │   ├── 📄 editProfileLoader.jsx
│   │   │   ├── 📄 feedLoader.jsx
│   │   │   ├── 📄 myInquiriesLoader.jsx
│   │   │   ├── 📄 postDetailLoader.jsx
│   │   │   ├── 📄 profileLoader.jsx
│   │   │   └── 📄 redirectIfAuthenticated.jsx
│   │   ├── 🎨 main.css
│   │   ├── 📄 main.jsx
│   │   ├── 📁 modals
│   │   │   ├── 📄 ConfirmationModal.jsx
│   │   │   ├── 📄 ImageModal.jsx
│   │   │   ├── 📄 InteractionsListModal.jsx
│   │   │   ├── 📄 PostDetailModal.jsx
│   │   │   └── 📄 UploadMediaModal.jsx
│   │   ├── 📁 network
│   │   │   ├── 📄 adminApi.js
│   │   │   ├── 📄 apiClient.js
│   │   │   ├── 📄 authApi.js
│   │   │   ├── 📄 cacheInterceptor.js
│   │   │   ├── 📄 contactApi.js
│   │   │   ├── 📄 endpoints.js
│   │   │   ├── 📄 interactionApi.js
│   │   │   ├── 📄 postApi.js
│   │   │   └── 📄 userApi.js
│   │   ├── 📁 pages
│   │   │   ├── 📄 About.jsx
│   │   │   ├── 📄 AdminContact.jsx
│   │   │   ├── 📄 ChangeEmail.jsx
│   │   │   ├── 📄 ChangePassword.jsx
│   │   │   ├── 📄 ContactUs.jsx
│   │   │   ├── 📄 Creators.jsx
│   │   │   ├── 📄 Dashboard.jsx
│   │   │   ├── 📄 EditProfile.jsx
│   │   │   ├── 📄 Explore.jsx
│   │   │   ├── 📄 FAQ.jsx
│   │   │   ├── 📄 Feed.jsx
│   │   │   ├── 📄 Home.jsx
│   │   │   ├── 📄 Login.jsx
│   │   │   ├── 📄 MyInquiries.jsx
│   │   │   ├── 📄 PostDetail.jsx
│   │   │   ├── 📄 PrivacyPolicy.jsx
│   │   │   ├── 📄 Profile.jsx
│   │   │   ├── 📄 Register.jsx
│   │   │   ├── 📄 Roadmap.jsx
│   │   │   ├── 📄 Settings.jsx
│   │   │   ├── 📄 TechnicalArticle.jsx
│   │   │   ├── 📄 TechnicalArticles.jsx
│   │   │   ├── 📄 TermsAndConditions.jsx
│   │   │   └── 📄 WhatsNew.jsx
│   │   ├── 📁 routes
│   │   │   └── 📄 router.jsx
│   │   ├── 📁 schema
│   │   │   ├── 📄 contactSchema.jsx
│   │   │   ├── 📄 editProfileSchema.jsx
│   │   │   ├── 📄 postSchema.jsx
│   │   │   └── 📄 registerSchema.jsx
│   │   ├── 📁 services
│   │   │   ├── 📄 adminService.js
│   │   │   ├── 📄 authService.js
│   │   │   ├── 📄 contactService.js
│   │   │   ├── 📄 interactionService.js
│   │   │   ├── 📄 postService.js
│   │   │   └── 📄 userService.js
│   │   ├── 📁 shared-components
│   │   │   ├── 📄 DataErrorState.jsx
│   │   │   ├── 📄 LegalDocument.jsx
│   │   │   ├── 📄 shared-components.jsx
│   │   │   └── 📄 SharedHomeComponents.jsx
│   │   ├── 📁 skeletons
│   │   │   ├── 📄 CreatorsSkeleton.jsx
│   │   │   ├── 📄 ExploreSkeleton.jsx
│   │   │   ├── 📄 FeedSkeleton.jsx
│   │   │   ├── 📄 MyInquiriesSkeleton.jsx
│   │   │   └── 📄 ProfileSkeleton.jsx
│   │   └── 📁 utils
│   │       ├── 📄 aboutData.js
│   │       ├── 📄 cloudinaryOptimizer.js
│   │       ├── 📄 developerIdentity.js
│   │       ├── 📄 faqData.jsx
│   │       ├── 📄 feedRefresher.js
│   │       ├── 📄 HomeStaticData.jsx
│   │       ├── 📄 imageCompressor.js
│   │       ├── 📄 interactionUtils.js
│   │       ├── 📄 seoMetadata.js
│   │       ├── 📄 seoPageContent.js
│   │       ├── 📄 seoRoutes.js
│   │       ├── 📄 shareLink.js
│   │       ├── 📄 staticPageData.jsx
│   │       ├── 📄 styles.js
│   │       ├── 📄 technicalArticles.js
│   │       └── 📄 whatsNewData.js
│   ├── ⚙️ vercel.json
│   └── 📄 vite.config.js
├── 💡 improvement.md
├── ⚖️ LICENSE.md
├── 🚀 Performance_Optimization.md
├── 📝 Readme.md
├── ✅ Resolved_Issues.md
├── 🔮 Roadmap.md
└── 🛡️ SECURITY.md
```

---

_Generated by Antigravity IDE_

<br>
<br>

---

**📚 LookSphere Documentation Index:**
- **Core Documentation:** [Main Readme](./Readme.md) | [Algorithms](./Algorithms.md) | [Performance Optimization](./Performance_Optimization.md) | [Error Handling](./Error_Handling.md) | [Roadmap](./Roadmap.md) | [Resolved Issues](./Resolved_Issues.md) | [File Tree](./File_Tree.md) | [Improvements](./improvement.md)
- **Governance & Policies:** [Contributing Guidelines](./CONTRIBUTING.md) | [Code of Conduct](./CODE_OF_CONDUCT.md) | [Security Policy](./SECURITY.md) | [License](./LICENSE.md)
- **Community & Templates:** [Support Desk](./.github/SUPPORT.md) | [PR Template](./.github/PULL_REQUEST_TEMPLATE.md) | [Bug Report](./.github/ISSUE_TEMPLATE/bug_report.md) | [Feature Request](./.github/ISSUE_TEMPLATE/feature_request.md)
- **Frontend Architecture:** [Frontend Readme](./frontend/README.md) | [Design System](./frontend/Design.md) | [Frontend File Tree](./frontend/File_Tree.md)
- **Backend Architecture:** [Backend Readme](./Backend/Readme.md) | [API Documentation](./Backend/APIs.md) | [Backend File Tree](./Backend/File_Tree.md)
- **Live Platform & Articles:** [LookSphere App](https://looksphere.vercel.app/) | [Technical Articles](https://looksphere.vercel.app/articles) | [What's New](https://looksphere.vercel.app/whats-new) | [Roadmap](https://looksphere.vercel.app/roadmap) | [GitHub](https://github.com/PRANAV-SHILU) | [LinkedIn](https://www.linkedin.com/in/pranavshilu/)

---

<div align="center">

**LookSphere Engineering Documentation**  
*A structured, transparent, and modular full-stack codebase overview.*

</div>
<div align="center">
  <b>© 2026 LookSphere. Built by <a href="https://www.linkedin.com/in/pranavshilu/">Pranav Shilu</a>. All rights reserved.</b>
</div>
