import { Typography, AppBar, Toolbar } from '@mui/material';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <AppBar position="sticky" className="bg-blue-600 shadow-md" elevation={0}>
      <Toolbar className="flex justify-between items-center">
        <Typography variant="h6" component="h1" className="font-semibold">
          My Application
        </Typography>
      </Toolbar>
      <Toolbar className="bg-white-600 flex justify-start items-center">
        <Link to="/" className="text-black no-underline mx-4">
          Home
        </Link>
        <Link to="/about" className="text-black no-underline mx-4">
          About
        </Link>
        <Link to="/charts" className="text-black no-underline mx-4">
          Charts
        </Link>
        <Link to="/contact" className="text-black no-underline mx-4">
          Contact
        </Link>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
