import { useRouteError, isRouteErrorResponse } from 'react-router-dom';

interface RouteErrorDetails {
  title: string;
  message: string;
}

const useRouteErrorDetails = (): RouteErrorDetails => {
  const error = useRouteError();

  let title = 'Ha ocurrido un error';
  let message = 'Algo salió mal al cargar esta página.';

  if (isRouteErrorResponse(error)) {
    title = `Error ${error.status}`;
    message = error.statusText || message;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return { title, message };
};

export default useRouteErrorDetails;
