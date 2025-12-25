import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

const Projects = () => {
  const projects = [
    {
      title: 'Email Spam Classifier',
      description: 'ML-based email spam detection using Naive Bayes and SVM algorithms with 94% accuracy. Preprocessed text data, implemented feature extraction, and evaluated multiple classifiers.',
      tags: ['Python', 'Scikit-learn', 'NLP'],
      github: '#',
      live: '#',
    },
    {
      title: 'Customer Churn Prediction',
      description: 'Deep learning model to predict customer churn using neural networks. Performed EDA, feature engineering, and hyperparameter tuning achieving 87% accuracy.',
      tags: ['Python', 'TensorFlow', 'Pandas'],
      github: '#',
      live: '#',
    },
    {
      title: 'House Price Prediction',
      description: 'Regression model using multiple algorithms (Linear Regression, Random Forest) to predict house prices. Implemented data cleaning and feature scaling with R² score of 0.92.',
      tags: ['Python', 'Scikit-learn', 'Matplotlib'],
      github: '#',
      live: '#',
    },
    {
      title: 'Sentiment Analysis on Twitter Data',
      description: 'NLP project analyzing tweet sentiment using VADER and TextBlob. Visualized sentiment distribution and created word clouds for positive/negative tweets.',
      tags: ['Python', 'NLP', 'Data Visualization'],
      github: '#',
      live: '#',
    },
    {
      title: 'Iris Flower Classification',
      description: 'Classic ML classification project using KNN and Decision Trees. Demonstrated data preprocessing, model training, and evaluation techniques.',
      tags: ['Python', 'Scikit-learn', 'NumPy'],
      github: '#',
      live: '#',
    },
    {
      title: 'Movie Recommendation System',
      description: 'Collaborative filtering-based recommendation engine using matrix factorization. Implemented content-based and user-based recommendations for personalized suggestions.',
      tags: ['Python', 'Pandas', 'ML'],
      github: '#',
      live: '#',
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <Box
      id="projects"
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
              Featured Projects
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {projects.map((project, idx) => (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <motion.div
                  variants={cardVariants}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    sx={{
                      backgroundColor: '#191414',
                      border: '1px solid rgba(29, 185, 84, 0.2)',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 15px 40px rgba(29, 185, 84, 0.2)',
                        borderColor: '#1DB954',
                      },
                    }}
                  >
    {
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Box
                        sx={{
                          width: '100%',
                          height: '200px',
                          backgroundColor: 'rgba(29, 185, 84, 0.1)',
                          borderBottom: '2px solid rgba(29, 185, 84, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '3rem',
                        }}
                      >
                        📱
                      </Box>
                    </motion.div>
                  }

                    <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                      <Typography
                        gutterBottom
                        variant="h6"
                        sx={{
                          color: '#fff',
                          fontWeight: 600,
                          mb: 1,
                        }}
                      >
                        {project.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: '#b0b0b0',
                          mb: 2,
                          minHeight: '50px',
                        }}
                      >
                        {project.description}
                      </Typography>

                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                        {project.tags.map((tag, i) => (
                          <Typography
                            key={i}
                            variant="caption"
                            sx={{
                              backgroundColor: 'rgba(29, 185, 84, 0.2)',
                              color: '#1DB954',
                              px: 1,
                              py: 0.5,
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                            }}
                          >
                            {tag}
                          </Typography>
                        ))}
                      </Box>

                      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            size="small"
                            sx={{
                              color: '#1DB954',
                              '&:hover': {
                                backgroundColor: 'rgba(29, 185, 84, 0.1)',
                              },
                            }}
                          >
                            <GitHubIcon sx={{ fontSize: '1.2rem' }} />
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            size="small"
                            sx={{
                              color: '#1DB954',
                              '&:hover': {
                                backgroundColor: 'rgba(29, 185, 84, 0.1)',
                              },
                            }}
                          >
                            <OpenInNewIcon sx={{ fontSize: '1.2rem' }} />
                          </Button>
                        </motion.div>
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

export default Projects;
