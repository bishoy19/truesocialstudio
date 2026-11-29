import { Component, Suspense, lazy } from "react";

class ChunkErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto w-[min(1240px,calc(100%-40px))] py-[70px] md:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]">
          <p className="text-studio-error">
            Unable to load this studio view. Refresh to retry.
          </p>
        </main>
      );
    }
    return this.props.children;
  }
}

function lazyPage(importer) {
  const LazyComponent = lazy(importer);
  return function RouteChunk(props) {
    return (
      <ChunkErrorBoundary>
        <Suspense
          fallback={
            <main className="mx-auto w-[min(1240px,calc(100%-40px))] py-[70px] text-studio-fine md:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]">
              Loading studio view…
            </main>
          }
        >
          <LazyComponent {...props} />
        </Suspense>
      </ChunkErrorBoundary>
    );
  };
}

const HomePage = lazyPage(() => import("../pages/private/home/HomePage.jsx"));
const WorkListPage = lazyPage(() => import("../pages/private/work/WorkListPage.jsx"));
const WorkDetailPage = lazyPage(() => import("../pages/private/work/WorkDetailPage.jsx"));
const ServicesListPage = lazyPage(() => import("../pages/private/services/ServicesListPage.jsx"));
const ServiceDetailPage = lazyPage(() => import("../pages/private/services/ServiceDetailPage.jsx"));
const MixLabPage = lazyPage(() => import("../pages/private/mix/MixLabPage.jsx"));
const JournalListPage = lazyPage(() => import("../pages/private/journal/JournalListPage.jsx"));
const JournalDetailPage = lazyPage(() => import("../pages/private/journal/JournalDetailPage.jsx"));
const AboutPage = lazyPage(() => import("../pages/private/studio/AboutPage.jsx"));
const PrivacyPage = lazyPage(() => import("../pages/private/studio/PrivacyPage.jsx"));
const NotFoundPage = lazyPage(() => import("../pages/private/studio/NotFoundPage.jsx"));

/** Resolves the lazy-loaded page chunk matching the active hash route. */
export function renderRoutePage({ path, query, catalog, source }) {
  if (path === "/") {
    return <HomePage catalog={catalog} />;
  }
  if (path === "/work") {
    return <WorkListPage catalog={catalog} source={source} />;
  }
  if (path.startsWith("/work/")) {
    return <WorkDetailPage path={path} catalog={catalog} />;
  }
  if (path === "/services") {
    return <ServicesListPage catalog={catalog} source={source} />;
  }
  if (path.startsWith("/services/")) {
    return <ServiceDetailPage path={path} catalog={catalog} />;
  }
  if (path === "/mix") {
    return <MixLabPage query={query} catalog={catalog} source={source} />;
  }
  if (path === "/journal") {
    return <JournalListPage catalog={catalog} />;
  }
  if (path.startsWith("/journal/")) {
    return <JournalDetailPage path={path} catalog={catalog} />;
  }
  if (path === "/about") {
    return <AboutPage />;
  }
  if (path === "/privacy") {
    return <PrivacyPage />;
  }
  return <NotFoundPage />;
}
