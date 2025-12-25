import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: '#0f0f0f',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Box sx={{ mb: 6 }}>
            <motion.div variants={itemVariants}>
              <Typography
                variant="h2"
                sx={{
                  color: '#fff',
                  mb: 1,
                  position: 'relative',
                  display: 'inline-block',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: '-10px',
                    left: 0,
                    width: '60px',
                    height: '4px',
                    backgroundColor: '#1DB954',
                  },
                }}
              >
                About Me
              </Typography>
            </motion.div>
          </Box>

          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div variants={itemVariants}>
                <Box
                  sx={{
                    backgroundColor: '#1a1a2e',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    boxShadow: '0 10px 40px rgba(29, 185, 84, 0.1)',
                    border: '1px solid rgba(29, 185, 84, 0.2)',
                    padding: '3rem 2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '400px',
                  }}
                >
                  <Box
                    sx={{
                      fontSize: '4rem',
                      textAlign: 'center',
                    }}
                  >
                    💻
                  </Box>
                </Box>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={6}>
              <motion.div variants={itemVariants}>
                <Typography
                  sx={{
                    fontSize: '1.1rem',
                    color: '#b0b0b0',
                    lineHeight: 1.8,
                    mb: 2,
                  }}
                >
                  I'm an AI & Data Science undergraduate student at Nadar Saraswathi College of Engineering & Technology, 
                  passionate about building AI-driven applications and intelligent automation systems. I specialize in 
                  Machine Learning, Natural Language Processing, and Python to develop scalable, efficient solutions that 
                  solve real-world problems.
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Typography
                  sx={{
                    fontSize: '1.1rem',
                    color: '#b0b0b0',
                    lineHeight: 1.8,
                    mb: 3,
                  }}
                >
                  My approach combines technical expertise with creative problem-solving. I'm committed to continuous learning,
                  hands-on project development, and contributing to innovative solutions that create real-world impact. 
                  I'm actively seeking internship opportunities and fresher roles in AI/ML development.
                </Typography>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  {['6th', '10+', 'AI-Driven'].map((stat, idx) => (
                    <motion.div
                      key={stat}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.2 }}
                      viewport={{ once: true }}
                    >
                      <Box>
                        <Typography
                          variant="h4"
                          sx={{
                            color: '#1DB954',
                            fontWeight: 700,
                          }}
                        >
                          {stat}
                        </Typography>
                        <Typography sx={{ color: '#b0b0b0' }}>
                          {idx === 0 ? 'Semester' : idx === 1 ? 'Projects' : 'Solutions'}
                        </Typography>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default About;
