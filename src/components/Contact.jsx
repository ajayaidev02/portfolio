import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Alert,
  Grid,
} from '@mui/material';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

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

  const contactInfo = [
    {
      icon: EmailIcon,
      title: 'Email',
      content: 'ajays@example.com',
    },
    {
      icon: LocationOnIcon,
      title: 'Location',
      content: 'Andipatti, Tamil Nadu, India',
    },
    {
      icon: PhoneIcon,
      title: 'Phone',
      content: '+91 XXXXXXXXXX',
    },
  ];

  return (
    <Box
      id="contact"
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
              Get In Touch
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {/* Contact Information */}
            <Grid item xs={12} md={5}>
              <motion.div variants={itemVariants}>
                <Typography
                  sx={{
                    color: '#b0b0b0',
                    fontSize: '1.1rem',
                    lineHeight: 1.8,
                    mb: 4,
                  }}
                >
                  I'd love to hear from you! Whether you have a question or just want to say
                  hi, feel free to get in touch. I'll respond as soon as possible.
                </Typography>
              </motion.div>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {contactInfo.map((info, idx) => {
                  const IconComponent = info.icon;
                  return (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      whileHover={{ x: 10 }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          gap: 2,
                          alignItems: 'center',
                        }}
                      >
                        <Box
                          sx={{
                            width: '50px',
                            height: '50px',
                            backgroundColor: 'rgba(29, 185, 84, 0.1)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid rgba(29, 185, 84, 0.3)',
                          }}
                        >
                          <IconComponent sx={{ color: '#1DB954' }} />
                        </Box>
                        <Box>
                          <Typography
                            sx={{
                              color: '#1DB954',
                              fontWeight: 600,
                              fontSize: '0.9rem',
                            }}
                          >
                            {info.title}
                          </Typography>
                          <Typography sx={{ color: '#b0b0b0' }}>
                            {info.content}
                          </Typography>
                        </Box>
                      </Box>
                    </motion.div>
                  );
                })}
              </Box>
            </Grid>

            {/* Contact Form */}
            <Grid item xs={12} md={7}>
              <motion.div variants={itemVariants}>
                <Box
                  component="form"
                  onSubmit={handleSubmit}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2.5,
                  }}
                >
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <Alert severity="success" sx={{ backgroundColor: '#1DB954', color: '#000' }}>
                        Thanks for your message! I'll get back to you soon.
                      </Alert>
                    </motion.div>
                  )}

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    viewport={{ once: true }}
                  >
                    <TextField
                      fullWidth
                      label="Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': {
                            borderColor: 'rgba(29, 185, 84, 0.3)',
                          },
                          '&:hover fieldset': {
                            borderColor: '#1DB954',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#1DB954',
                          },
                        },
                        '& .MuiInputBase-input::placeholder': {
                          color: '#666',
                          opacity: 1,
                        },
                        '& .MuiInputLabel-root': {
                          color: '#b0b0b0',
                          '&.Mui-focused': {
                            color: '#1DB954',
                          },
                        },
                      }}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <TextField
                      fullWidth
                      label="Email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': {
                            borderColor: 'rgba(29, 185, 84, 0.3)',
                          },
                          '&:hover fieldset': {
                            borderColor: '#1DB954',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#1DB954',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: '#b0b0b0',
                          '&.Mui-focused': {
                            color: '#1DB954',
                          },
                        },
                      }}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <TextField
                      fullWidth
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': {
                            borderColor: 'rgba(29, 185, 84, 0.3)',
                          },
                          '&:hover fieldset': {
                            borderColor: '#1DB954',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#1DB954',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: '#b0b0b0',
                          '&.Mui-focused': {
                            color: '#1DB954',
                          },
                        },
                      }}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <TextField
                      fullWidth
                      label="Message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      multiline
                      rows={5}
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': {
                            borderColor: 'rgba(29, 185, 84, 0.3)',
                          },
                          '&:hover fieldset': {
                            borderColor: '#1DB954',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: '#1DB954',
                          },
                        },
                        '& .MuiInputLabel-root': {
                          color: '#b0b0b0',
                          '&.Mui-focused': {
                            color: '#1DB954',
                          },
                        },
                      }}
                    />
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      sx={{
                        backgroundColor: '#1DB954',
                        color: '#000',
                        padding: '1rem',
                        fontSize: '1rem',
                        fontWeight: 600,
                        '&:hover': {
                          backgroundColor: '#1ed760',
                          boxShadow: '0 0 30px rgba(29, 185, 84, 0.4)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      Send Message
                    </Button>
                  </motion.div>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Contact;
