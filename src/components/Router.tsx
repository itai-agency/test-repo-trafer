import { MemberProvider } from '@/integrations';
import { createBrowserRouter, RouterProvider, Navigate, Outlet } from 'react-router-dom';
import { ScrollToTop } from '@/lib/scroll-to-top';
import ErrorPage from '@/integrations/errorHandlers/ErrorPage';
import HomePage from '@/components/pages/HomePage';
import AboutPage from '@/components/pages/AboutPage';
import ServicesPage from '@/components/pages/ServicesPage';
import BlogPage from '@/components/pages/BlogPage';
import BlogPostPage from '@/components/pages/BlogPostPage';
import FinancialProvidersPage from '@/components/pages/FinancialProvidersPage';
import BlogListPage from '@/components/pages/BlogListPage';
import BlogDetailPage from '@/components/pages/BlogDetailPage';

// Layout component that includes ScrollToTop
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

const routes: any[] = [
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        routeMetadata: {
          pageIdentifier: 'home',
        },
      },
      {
        path: "about",
        element: <AboutPage />,
        routeMetadata: {
          pageIdentifier: 'about',
        },
      },
      {
        path: "services",
        element: <ServicesPage />,
        routeMetadata: { pageIdentifier: 'services' },
      },
      {
        path: "financial-providers",
        element: <FinancialProvidersPage />,
        routeMetadata: { pageIdentifier: 'financial-providers' },
      },
      {
        path: "blog",
        element: <BlogPage />,
        routeMetadata: {
          pageIdentifier: 'blog',
        },
      },
      {
        path: "blog/:slug",
        element: <BlogPostPage />,
        routeMetadata: {
          pageIdentifier: 'blog-post',
        },
      },
      {
        path: "blog-cms",
        element: <BlogListPage />,
        routeMetadata: {
          pageIdentifier: 'blog-cms',
        },
      },
      {
        path: "blog-cms/:slug",
        element: <BlogDetailPage />,
        routeMetadata: {
          pageIdentifier: 'blog-cms-detail',
        },
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
];

const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_NAME,
});

export default function AppRouter() {
  return (
    <MemberProvider>
      <RouterProvider router={router} />
    </MemberProvider>
  );
}
