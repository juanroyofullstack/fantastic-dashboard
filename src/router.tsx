import { createBrowserRouter } from 'react-router-dom';
import HomePageView from './features/homepage/views/HomePageView';
import NotFound from './shared/components/NotFound';
import RouteErrorBoundary from './shared/components/RouteErrorBoundary';
import App from './App';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        index: true,
        element: <HomePageView />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
