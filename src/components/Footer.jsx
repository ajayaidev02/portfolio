import React from 'react';
import { Box, Container, Typography, Link, Divider } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: GitHubIcon, href: '#', label: 'GitHub' },
    { icon: LinkedInIcon, href: '#', label: 'LinkedIn' },
    { icon: TwitterIcon, href: '#', label: 'Twitter' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#0f0f0f',
        borderTop: '1px solid rgba(29, 185, 84, 0.2)',
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Box sx={{ mb: 3, textAlign: 'center' }}>
            <motion.div variants={itemVariants}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mb: 2 }}>
                {socialLinks.map((social, idx) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Link
                        href={social.href}
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(29, 185, 84, 0.1)',
                          color: '#1DB954',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            backgroundColor: '#1DB954',
                            color: '#000',
                          },
                        }}
                      >
                        <IconComponent />
                      </Link>
                    </motion.div>
                  );
                })}
              </Box>
            </motion.div>
          </Box>

          <Divider sx={{ backgroundColor: 'rgba(29, 185, 84, 0.2)', my: 2 }} />

          <motion.div variants={itemVariants}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Typography sx={{ color: '#b0b0b0', fontSize: '0.9rem' }}>
                © {currentYear} All rights reserved. Created with ❤️ by Portfolio.
              </Typography>

              <Box sx={{ display: 'flex', gap: 3 }}>
                <Link
                  href="#"
                  sx={{
                    color: '#b0b0b0',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    transition: 'color 0.3s ease',
                    '&:hover': {
                      color: '#1DB954',
                    },
                  }}
                >
                  Privacy Policy
                </Link>
                <Link
                  href="#"
                  sx={{
                    color: '#b0b0b0',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    transition: 'color 0.3s ease',
                    '&:hover': {
                      color: '#1DB954',
                    },
                  }}
                >
                  Terms of Service
                </Link>
              </Box>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Footer;
