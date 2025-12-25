import React from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
} from '@mui/material';
import { motion } from 'framer-motion';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const Navigation = ({ navOpen, setNavOpen }) => {
  const navItems = ['Home', 'About', 'Education', 'Projects', 'Skills', 'Contact'];

  const desktopNav = (
    <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
      {navItems.map((item, idx) => (
        <motion.div
          key={item}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
        >
          <Button
            color="inherit"
            sx={{
              fontSize: '0.95rem',
              fontWeight: 500,
              position: 'relative',
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: '-4px',
                left: 0,
                width: '0%',
                height: '2px',
                backgroundColor: '#1DB954',
                transition: 'width 0.3s ease',
              },
              '&:hover::after': {
                width: '100%',
              },
            }}
            onClick={() => {
              const section = item.toLowerCase();
              const element = document.getElementById(section);
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            {item}
          </Button>
        </motion.div>
      ))}
    </Box>
  );

  const mobileNav = (
    <Drawer
      anchor="right"
      open={navOpen}
      onClose={() => setNavOpen(false)}
      sx={{
        '& .MuiDrawer-paper': {
          backgroundColor: '#191414',
          color: '#fff',
        },
      }}
    >
      <Box
        sx={{
          width: 250,
          p: 2,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <IconButton
          onClick={() => setNavOpen(false)}
          sx={{ alignSelf: 'flex-end', mb: 2 }}
        >
          <CloseIcon />
        </IconButton>
        <List>
          {navItems.map((item) => (
            <ListItem key={item} disablePadding>
              <ListItemButton
                sx={{
                  color: '#fff',
                  '&:hover': {
                    backgroundColor: '#1DB954',
                    color: '#000',
                  },
                  transition: 'all 0.3s ease',
                }}
                onClick={() => {
                  const section = item.toLowerCase();
                  const element = document.getElementById(section);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                  setNavOpen(false);
                }}
              >
                {item}
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: 'rgba(15, 15, 15, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(29, 185, 84, 0.2)',
      }}
    >
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '1rem 2rem',
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box
            sx={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: '#1DB954',
              cursor: 'pointer',
              letterSpacing: '0.05em',
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            PORTFOLIO
          </Box>
        </motion.div>

        {desktopNav}

        <IconButton
          color="inherit"
          onClick={() => setNavOpen(true)}
          sx={{ display: { xs: 'flex', md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {mobileNav}
    </AppBar>
  );
};

export default Navigation;
