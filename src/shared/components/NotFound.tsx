import { Typography, Box } from '@mui/material';

const NotFound = () => {
  return (
    <Box className="flex flex-col items-center justify-center min-h-[60vh]">
      <Typography variant="h4" component="h2" gutterBottom>
        404 - Página no encontrada
      </Typography>
      <Typography variant="body1">La ruta que buscas no existe.</Typography>
    </Box>
  );
};

export default NotFound;
