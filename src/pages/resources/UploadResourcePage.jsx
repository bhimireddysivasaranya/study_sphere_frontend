import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Paper,
  Alert,
  CircularProgress,
  Grid,
} from '@mui/material';
import { Upload as UploadIcon } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { resourcesAPI } from '../../services/api';

// Sample data - replace with actual data from your backend
const subjects = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Computer Science',
  'Electronics',
  'Mechanical',
  'Civil',
];

const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

const validationSchema = Yup.object({
  title: Yup.string().required('Title is required'),
  description: Yup.string().required('Description is required'),
  subject: Yup.string().required('Subject is required'),
  semester: Yup.number().required('Semester is required'),
  file: Yup.mixed()
    .required('A file is required')
    .test(
      'fileSize',
      'File size is too large (max 10MB)',
      (value) => !value || (value && value.size <= 10 * 1024 * 1024)
    ),
});

const UploadResourcePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: '',
      description: '',
      subject: '',
      semester: '',
      file: null,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setIsLoading(true);
        setError('');

        const formData = new FormData();
        formData.append('title', values.title);
        formData.append('description', values.description);
        formData.append('subject', values.subject);
        formData.append('semester', values.semester);
        formData.append('file', values.file);
        formData.append('uploadedBy', user._id);
        formData.append('college', user.college);
        formData.append('department', user.department);
        formData.append('section', user.section);

        const response = await resourcesAPI.uploadResource(formData);
        
        if (response.success) {
          navigate('/resources');
        } else {
          setError(response.error || 'Failed to upload resource');
        }
      } catch (error) {
        console.error('Upload error:', error);
        setError('An error occurred while uploading. Please try again.');
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Upload Resource
      </Typography>
      
      <Paper elevation={3} sx={{ p: 4, mt: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                id="title"
                name="title"
                label="Title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.title && Boolean(formik.errors.title)}
                helperText={formik.touched.title && formik.errors.title}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                id="description"
                name="description"
                label="Description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.description && Boolean(formik.errors.description)}
                helperText={formik.touched.description && formik.errors.description}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={formik.touched.subject && Boolean(formik.errors.subject)}>
                <InputLabel id="subject-label">Subject *</InputLabel>
                <Select
                  labelId="subject-label"
                  id="subject"
                  name="subject"
                  value={formik.values.subject}
                  label="Subject *"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                >
                  {subjects.map((subject) => (
                    <MenuItem key={subject} value={subject}>
                      {subject}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.subject && formik.errors.subject && (
                  <FormHelperText>{formik.errors.subject}</FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={formik.touched.semester && Boolean(formik.errors.semester)}>
                <InputLabel id="semester-label">Semester *</InputLabel>
                <Select
                  labelId="semester-label"
                  id="semester"
                  name="semester"
                  value={formik.values.semester}
                  label="Semester *"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                >
                  {semesters.map((sem) => (
                    <MenuItem key={sem} value={sem}>
                      Semester {sem}
                    </MenuItem>
                  ))}
                </Select>
                {formik.touched.semester && formik.errors.semester && (
                  <FormHelperText>{formik.errors.semester}</FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <input
                accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                style={{ display: 'none' }}
                id="file-upload"
                type="file"
                onChange={(event) => {
                  formik.setFieldValue('file', event.currentTarget.files[0]);
                }}
              />
              <label htmlFor="file-upload">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<UploadIcon />}
                  fullWidth
                  sx={{ py: 2 }}
                >
                  {formik.values.file ? formik.values.file.name : 'Choose File'}
                </Button>
              </label>
              {formik.touched.file && formik.errors.file && (
                <FormHelperText error>{formik.errors.file}</FormHelperText>
              )}
              <Typography variant="caption" display="block" sx={{ mt: 1, color: 'text.secondary' }}>
                Supported formats: PDF, DOC, DOCX, PPT, PPTX, TXT (Max 10MB)
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Button
                color="primary"
                variant="contained"
                fullWidth
                type="submit"
                disabled={isLoading}
                startIcon={isLoading ? <CircularProgress size={20} /> : <UploadIcon />}
                sx={{ py: 1.5 }}
              >
                {isLoading ? 'Uploading...' : 'Upload Resource'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default UploadResourcePage;
