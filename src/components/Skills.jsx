import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import BuildIcon from '@mui/icons-material/Build';

const Skills = () => {
  const skillsData = [
    {
      category: 'Programming & Core Languages',
      icon: '💻',
      skills: [
        { name: 'Python', emoji: '🐍' },
        { name: 'JavaScript', emoji: '⚡' },
        { name: 'SQL', emoji: '🗄️' },
        { name: 'Data Structures', emoji: '🏗️' },
        { name: 'OOP', emoji: '🎯' },
        { name: 'Algorithms', emoji: '📊' },
      ],
    },
    {
      category: 'Machine Learning & AI',
      icon: '🤖',
      skills: [
        { name: 'Machine Learning', emoji: '🧠' },
        { name: 'Deep Learning', emoji: '🔗' },
        { name: 'NLP', emoji: '💬' },
        { name: 'Scikit-learn', emoji: '📈' },
        { name: 'TensorFlow', emoji: '⚙️' },
        { name: 'Pandas & NumPy', emoji: '📊' },
      ],
    },
    {
      category: 'Data & Analysis',
      icon: '📊',
      skills: [
        { name: 'Data Analysis', emoji: '📈' },
        { name: 'Data Visualization', emoji: '📉' },
        { name: 'Matplotlib', emoji: '🎨' },
        { name: 'Statistical Analysis', emoji: '📐' },
        { name: 'Feature Engineering', emoji: '🔧' },
        { name: 'Model Evaluation', emoji: '✅' },
      ],
    },
    {
      category: 'Tools & Version Control',
      icon: '🛠️',
      skills: [
        { name: 'Git & GitHub', emoji: '🐙' },
        { name: 'Jupyter Notebook', emoji: '📓' },
        { name: 'VS Code', emoji: '💻' },
        { name: 'Linux/Terminal', emoji: '🖥️' },
        { name: 'API Development', emoji: '🔌' },
        { name: 'MySQL', emoji: '🗄️' },
      ],
    },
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

  const categoryVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <Box
      id="skills"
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
              Skills & Expertise
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {skillsData.map((category, catIdx) => (
              <Grid item xs={12} key={catIdx}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: catIdx * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Box sx={{ mb: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                      <Box sx={{ fontSize: '2.5rem' }}>{category.icon}</Box>
                      <Typography
                        variant="h4"
                        sx={{
                          color: '#1DB954',
                          fontWeight: 700,
                        }}
                      >
                        {category.category}
                      </Typography>
                    </Box>

                    <Grid container spacing={3}>
                      {category.skills.map((skill, skillIdx) => (
                        <Grid item xs={6} sm={4} md={2} key={skillIdx}>
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: skillIdx * 0.1 }}
                            whileHover={{ scale: 1.15, rotate: 5 }}
                            viewport={{ once: true }}
                          >
                            <Box
                              sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '2rem 1rem',
                                backgroundColor: 'rgba(29, 185, 84, 0.1)',
                                border: '2px solid rgba(29, 185, 84, 0.3)',
                                borderRadius: '12px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                minHeight: '140px',
                                '&:hover': {
                                  backgroundColor: 'rgba(29, 185, 84, 0.2)',
                                  borderColor: '#1DB954',
                                  boxShadow: '0 10px 30px rgba(29, 185, 84, 0.3)',
                                },
                              }}
                            >
                              <Box
                                sx={{
                                  fontSize: '3.5rem',
                                  mb: 1,
                                  textAlign: 'center',
                                }}
                              >
                                {skill.emoji}
                              </Box>
                              <Typography
                                sx={{
                                  color: '#fff',
                                  fontWeight: 600,
                                  fontSize: '0.9rem',
                                  textAlign: 'center',
                                  lineHeight: 1.3,
                                }}
                              >
                                {skill.name}
                              </Typography>
                            </Box>
                          </motion.div>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Skills;
