import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const scrollToProjects = () => {
    const projects = document.getElementById('projects');
    if (projects) {
      projects.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="home"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background circles */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(29, 185, 84, 0.1)',
          filter: 'blur(100px)',
          top: '-100px',
          right: '-100px',
        }}
      />

      <Container maxWidth="lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Box sx={{ textAlign: 'center', zIndex: 1, position: 'relative' }}>
            <motion.div variants={itemVariants}>
              <Typography
                sx={{
                  fontSize: { xs: '1rem', sm: '1.2rem', md: '1.3rem' },
                  color: '#1DB954',
                  marginBottom: '1rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                }}
              >
                Hello, I'm
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                sx={{
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                  fontWeight: 700,
                  color: '#fff',
                  marginBottom: '0.5rem',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                }}
              >
                Ajay S
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                sx={{
                  fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.8rem' },
                  color: '#1DB954',
                  marginBottom: '1.5rem',
                  fontWeight: 600,
                }}
              >
                AI & Data Science Developer
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                sx={{
                  fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.15rem' },
                  color: '#b0b0b0',
                  marginBottom: '2rem',
                  fontWeight: 300,
                  maxWidth: '700px',
                  margin: '0 auto 2rem',
                  lineHeight: 1.6,
                }}
              >
                Passionate about building AI-driven applications and intelligent automation systems. 
                Specializing in Machine Learning, NLP, and Python to solve real-world problems with scalable solutions.
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: '#1DB954',
                      color: '#000',
                      padding: '0.75rem 2rem',
                      fontSize: '1rem',
                      fontWeight: 600,
                      '&:hover': {
                        backgroundColor: '#1ed760',
                        boxShadow: '0 0 30px rgba(29, 185, 84, 0.4)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                    onClick={scrollToProjects}
                  >
                    View My Work
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outlined"
                    sx={{
                      borderColor: '#1DB954',
                      color: '#1DB954',
                      padding: '0.75rem 2rem',
                      fontSize: '1rem',
                      fontWeight: 600,
                      '&:hover': {
                        borderColor: '#1ed760',
                        backgroundColor: 'rgba(29, 185, 84, 0.1)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Download CV
                  </Button>
                </motion.div>
              </Box>
            </motion.div>
          </Box>
        </motion.div>
      </Container>

      {/* Animated scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        <ArrowDownwardIcon
          sx={{
            color: '#1DB954',
            fontSize: '2rem',
            opacity: 0.7,
          }}
        />
      </motion.div>
    </Box>
  );
};

export default Hero;
