import React from 'react';
import { Box, Container, Typography, Button, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';

const Resume = () => {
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

  const handleDownloadResume = () => {
    // Create a simple PDF or link to your resume file
    // Replace with your actual resume file URL or path
    const resumeUrl = '/resume.pdf'; // Place your resume.pdf in the public folder
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const experience = [
    {
      role: 'AI/ML Intern',
      company: 'TechStart Solutions',
      period: '2024 - Present',
      description: 'Developing machine learning models and contributing to AI-driven projects',
    },
    {
      role: 'Data Analysis Intern',
      company: 'Analytics Hub',
      period: '2023 - 2024',
      description: 'Performed data cleaning, analysis, and created visualizations for business insights',
    },
    {
      role: 'Freelance Python Developer',
      company: 'Self-Employed',
      period: '2023 - Present',
      description: 'Developed ML scripts and data analysis tools for clients and personal projects',
    },
  ];

  const education = [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      school: 'Nadar Saraswathi College of Engineering & Technology',
      year: 'Expected 2026',
      details: 'Artificial Intelligence & Data Science | CGPA: 7.4 (6th Semester)',
    },
    {
      degree: 'Higher Secondary (12th)',
      school: 'Padma Ramasamy Matric HSS, Andipatti',
      year: '2022',
      details: 'Percentage: 63%',
    },
    {
      degree: 'SSLC (10th)',
      school: 'Padma Ramasamy Matric HSS, Andipatti',
      year: '2020',
      details: 'Percentage: 83%',
    },
  ];

  return (
    <Box
      id="resume"
      sx={{
        py: { xs: 6, md: 10 },
        backgroundColor: '#1a1a1a',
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
                  mb: 3,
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
                Resume & Experience
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Button
                variant="contained"
                startIcon={<CloudDownloadIcon />}
                onClick={handleDownloadResume}
                sx={{
                  backgroundColor: '#1DB954',
                  color: '#000',
                  padding: '0.75rem 2rem',
                  fontSize: '1rem',
                  fontWeight: 600,
                  mt: 3,
                  '&:hover': {
                    backgroundColor: '#1ed760',
                    boxShadow: '0 0 30px rgba(29, 185, 84, 0.4)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Download Resume (PDF)
              </Button>
            </motion.div>
          </Box>

          <Grid container spacing={4}>
            {/* Experience Section */}
            <Grid item xs={12} md={6}>
              <motion.div variants={itemVariants}>
                <Box>
                  <Typography
                    variant="h4"
                    sx={{
                      color: '#1DB954',
                      fontWeight: 700,
                      mb: 3,
                    }}
                  >
                    💼 Experience
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {experience.map((exp, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Box
                          sx={{
                            padding: '1.5rem',
                            backgroundColor: '#0f0f0f',
                            borderLeft: '4px solid #1DB954',
                            borderRadius: '8px',
                            '&:hover': {
                              backgroundColor: '#191414',
                              boxShadow: '0 5px 20px rgba(29, 185, 84, 0.1)',
                            },
                            transition: 'all 0.3s ease',
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              color: '#1DB954',
                              fontWeight: 600,
                              mb: 0.5,
                            }}
                          >
                            {exp.role}
                          </Typography>
                          <Typography
                            sx={{
                              color: '#b0b0b0',
                              fontSize: '0.95rem',
                              mb: 0.5,
                            }}
                          >
                            {exp.company} • {exp.period}
                          </Typography>
                          <Typography
                            sx={{
                              color: '#999',
                              fontSize: '0.9rem',
                            }}
                          >
                            {exp.description}
                          </Typography>
                        </Box>
                      </motion.div>
                    ))}
                  </Box>
                </Box>
              </motion.div>
            </Grid>

            {/* Education Section */}
            <Grid item xs={12} md={6}>
              <motion.div variants={itemVariants}>
                <Box>
                  <Typography
                    variant="h4"
                    sx={{
                      color: '#1DB954',
                      fontWeight: 700,
                      mb: 3,
                    }}
                  >
                    🎓 Education
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {education.map((edu, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Box
                          sx={{
                            padding: '1.5rem',
                            backgroundColor: '#0f0f0f',
                            borderLeft: '4px solid #1DB954',
                            borderRadius: '8px',
                            '&:hover': {
                              backgroundColor: '#191414',
                              boxShadow: '0 5px 20px rgba(29, 185, 84, 0.1)',
                            },
                            transition: 'all 0.3s ease',
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              color: '#1DB954',
                              fontWeight: 600,
                              mb: 0.5,
                            }}
                          >
                            {edu.degree}
                          </Typography>
                          <Typography
                            sx={{
                              color: '#b0b0b0',
                              fontSize: '0.95rem',
                              mb: 0.5,
                            }}
                          >
                            {edu.school} • {edu.year}
                          </Typography>
                          <Typography
                            sx={{
                              color: '#999',
                              fontSize: '0.9rem',
                            }}
                          >
                            {edu.details}
                          </Typography>
                        </Box>
                      </motion.div>
                    ))}
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Resume;
