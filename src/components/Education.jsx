import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { motion } from 'framer-motion';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Technology',
      field: 'Artificial Intelligence & Data Science',
      institution: 'Nadar Saraswathi College of Engineering & Technology',
      location: 'Theni, Tamil Nadu',
      period: '2022 – 2026',
      status: '6th Semester',
      cgpa: '7.4 CGPA',
      icon: '🎓',
    },
    {
      degree: 'Higher Secondary (12th)',
      institution: 'Padma Ramasamy Matric Higher Secondary School',
      location: 'Andipatti',
      period: '2021 – 2022',
      percentage: '63%',
      icon: '📚',
    },
    {
      degree: 'SSLC (10th)',
      institution: 'Padma Ramasamy Matric Higher Secondary School',
      location: 'Andipatti',
      period: '2019 – 2020',
      percentage: '83%',
      icon: '📖',
    },
  ];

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
      id="education"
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
          <Box sx={{ mb: 6, textAlign: 'center' }}>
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
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '60px',
                    height: '4px',
                    backgroundColor: '#1DB954',
                  },
                }}
              >
                Education
              </Typography>
            </motion.div>
          </Box>

          <Grid container spacing={3}>
            {educationData.map((edu, idx) => (
              <Grid item xs={12} md={edu.degree === 'Bachelor of Technology' ? 12 : 6} key={idx}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    sx={{
                      backgroundColor: '#1a1a2e',
                      border: '2px solid rgba(29, 185, 84, 0.2)',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      height: '100%',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 15px 40px rgba(29, 185, 84, 0.2)',
                        borderColor: '#1DB954',
                        backgroundColor: '#191414',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', mb: 2 }}>
                        <Box sx={{ fontSize: '2rem' }}>{edu.icon}</Box>
                        <Box>
                          <Typography
                            variant="h5"
                            sx={{
                              color: '#1DB954',
                              fontWeight: 700,
                              mb: 0.5,
                            }}
                          >
                            {edu.degree}
                          </Typography>
                          {edu.field && (
                            <Typography
                              sx={{
                                color: '#fff',
                                fontWeight: 600,
                                fontSize: '1rem',
                                mb: 0.5,
                              }}
                            >
                              {edu.field}
                            </Typography>
                          )}
                        </Box>
                      </Box>

                      <Typography
                        sx={{
                          color: '#b0b0b0',
                          fontSize: '0.95rem',
                          mb: 0.5,
                          fontWeight: 500,
                        }}
                      >
                        {edu.institution}
                      </Typography>

                      <Typography
                        sx={{
                          color: '#888',
                          fontSize: '0.85rem',
                          mb: 1,
                        }}
                      >
                        📍 {edu.location}
                      </Typography>

                      <Box
                        sx={{
                          display: 'flex',
                          gap: 2,
                          flexWrap: 'wrap',
                          mb: 2,
                          paddingTop: '1rem',
                          borderTop: '1px solid rgba(29, 185, 84, 0.1)',
                        }}
                      >
                        <Typography
                          sx={{
                            color: '#1DB954',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                          }}
                        >
                          📅 {edu.period}
                        </Typography>
                        {edu.status && (
                          <Typography
                            sx={{
                              backgroundColor: 'rgba(29, 185, 84, 0.2)',
                              color: '#1DB954',
                              px: 1.5,
                              py: 0.5,
                              borderRadius: '20px',
                              fontSize: '0.85rem',
                              fontWeight: 600,
                            }}
                          >
                            {edu.status}
                          </Typography>
                        )}
                        {edu.cgpa && (
                          <Typography
                            sx={{
                              backgroundColor: 'rgba(29, 185, 84, 0.2)',
                              color: '#1DB954',
                              px: 1.5,
                              py: 0.5,
                              borderRadius: '20px',
                              fontSize: '0.85rem',
                              fontWeight: 600,
                            }}
                          >
                            {edu.cgpa}
                          </Typography>
                        )}
                        {edu.percentage && (
                          <Typography
                            sx={{
                              backgroundColor: 'rgba(29, 185, 84, 0.2)',
                              color: '#1DB954',
                              px: 1.5,
                              py: 0.5,
                              borderRadius: '20px',
                              fontSize: '0.85rem',
                              fontWeight: 600,
                            }}
                          >
                            {edu.percentage}
                          </Typography>
                        )}
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Education;
