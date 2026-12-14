import { useMemo } from "react";
import { Link } from "react-router-dom";
import useDocumentMetadata from "../hooks/useDocumentMetadata";
import {
  createDeveloperProfileStructuredData,
} from "../utils/seoMetadata.js";
import { DEVELOPER_IDENTITY } from "../utils/developerIdentity.js";

const TECHNOLOGIES = [
  "React",
  "Vite",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
];

export default function DeveloperProfile() {
  const structuredData = useMemo(
    () =>
      createDeveloperProfileStructuredData(
        DEVELOPER_IDENTITY,
        window.location.origin,
      ),
    [],
  );

  useDocumentMetadata(
    `${DEVELOPER_IDENTITY.name} - ${DEVELOPER_IDENTITY.role}`,
    DEVELOPER_IDENTITY.biography,
    false,
    {
      image: DEVELOPER_IDENTITY.profileImagePath,
      imageAlt: DEVELOPER_IDENTITY.profileImageAlt,
      structuredData,
    },
  );

  return (
    <article className="mx-auto my-8 w-full max-w-4xl">
      <header className="liquid-glass rounded-2xl p-6 text-center sm:p-10">
        <img
          src={DEVELOPER_IDENTITY.profileImagePath}
          alt={DEVELOPER_IDENTITY.profileImageAlt}
          width="256"
          height="256"
          fetchPriority="high"
          className="mx-auto mb-5 h-24 w-24 rounded-full object-cover shadow-xl ring-2 ring-(--primary-500) sm:h-28 sm:w-28"
        />
        <h1 className="mb-3 text-3xl font-extrabold text-(--text-primary) sm:text-5xl">
          {DEVELOPER_IDENTITY.name}
        </h1>
        <p className="mb-5 text-lg font-semibold text-(--primary-500) sm:text-xl">
          {DEVELOPER_IDENTITY.role}
        </p>
        <p className="mx-auto max-w-2xl leading-relaxed text-(--text-secondary)">
          {DEVELOPER_IDENTITY.biography}
        </p>
        <nav
          aria-label="Pranav Shilu profile links"
          className="mt-6 flex flex-wrap justify-center gap-3"
        >
          <a
            href={DEVELOPER_IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-(--border-normal) px-4 py-2 text-sm font-semibold text-(--text-primary) no-underline hover:text-(--primary-500)"
          >
            GitHub
          </a>
          <a
            href={DEVELOPER_IDENTITY.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-(--border-normal) px-4 py-2 text-sm font-semibold text-(--text-primary) no-underline hover:text-(--primary-500)"
          >
            LinkedIn
          </a>
          <a
            href={DEVELOPER_IDENTITY.lookSphereReadmeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-(--border-normal) px-4 py-2 text-sm font-semibold text-(--text-primary) no-underline hover:text-(--primary-500)"
          >
            LookSphere on GitHub
          </a>
          <a
            href={DEVELOPER_IDENTITY.email}
            className="rounded-lg border border-(--border-normal) px-4 py-2 text-sm font-semibold text-(--text-primary) no-underline hover:text-(--primary-500)"
          >
            Contact
          </a>
        </nav>
      </header>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <section className="liquid-glass rounded-2xl p-6">
          <h2 className="mb-3 text-xl font-bold text-(--text-primary)">
            Building LookSphere
          </h2>
          <p className="leading-relaxed text-(--text-secondary)">
            LookSphere grew from a small authentication project into a full-stack
            social platform. It brings together media sharing, creator
            discovery, post interactions, and account support in one React
            application backed by a Node.js API.
          </p>
          <p className="mt-3 leading-relaxed text-(--text-secondary)">
            The project is a practical way to explore product design, frontend
            architecture, API development, data handling, and privacy-conscious
            features together.
          </p>
        </section>

        <section className="liquid-glass rounded-2xl p-6">
          <h2 className="mb-3 text-xl font-bold text-(--text-primary)">
            Technologies
          </h2>
          <p className="mb-4 leading-relaxed text-(--text-secondary)">
            LookSphere uses a React and Vite frontend with an Express and
            MongoDB backend.
          </p>
          <ul className="flex flex-wrap gap-2">
            {TECHNOLOGIES.map((technology) => (
              <li
                key={technology}
                className="list-none rounded-full border border-(--border-normal) px-3 py-1 text-sm text-(--text-secondary)"
              >
                {technology}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <nav
        aria-label="Related LookSphere pages"
        className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold"
      >
        <Link
          to="/"
          className="text-(--primary-500) hover:underline"
        >
          Visit LookSphere
        </Link>
        <Link
          to="/about-us"
          className="text-(--primary-500) hover:underline"
        >
          About the project
        </Link>
        <Link
          to="/roadmap"
          className="text-(--primary-500) hover:underline"
        >
          Project roadmap
        </Link>
        <Link
          to="/articles"
          className="text-(--primary-500) hover:underline"
        >
          Technical articles
        </Link>
      </nav>
    </article>
  );
}
