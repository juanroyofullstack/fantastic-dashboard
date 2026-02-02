import { Box, Typography } from '@mui/material';
import useRouteErrorDetails from '../hooks/useRouteErrorDetails';

const RouteErrorBoundary = () => {
  const { title, message } = useRouteErrorDetails();

  return (
    <Box className="flex flex-col items-center justify-center min-h-[60vh]">
      <Typography variant="h4" component="h2" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body1">{message}</Typography>
    </Box>
  );
};

export default RouteErrorBoundary;
