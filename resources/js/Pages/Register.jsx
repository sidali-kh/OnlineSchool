import { useForm } from '@inertiajs/inertia-react';
import Layout from "@/Layouts/Layout";
import { Grid, TextField, Button, MenuItem, FormControl, InputLabel, Select, FormHelperText } from '@mui/material';
import { Head } from "@inertiajs/react"; // Ensure Head is imported

export default function SignUp() {
  // Initialize form state using useForm hook from Inertia
  const { data, setData, post, errors, processing } = useForm({
    username: '',
    email: '',
    password: '',
    password_confirmation: '',
    first_name: '',
    last_name: '',
    role: 'student',
    user_image: null,
  });

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData(name, value); // Update the form data
    
  };

  // Handle file upload separately
  const handleFileChange = (e) => {
    setData('user_image', e.target.files[0]); // Store file in form data
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Create FormData for file upload
    const formData = new FormData();

formData.append("username", data.username);
formData.append("email", data.email);
formData.append("password", data.password);
formData.append("password_confirmation", data.password_confirmation);
formData.append("first_name", data.first_name);
formData.append("last_name", data.last_name);
formData.append("role", data.role);

if (data.user_image instanceof File) {
  formData.append("user_image", data.user_image);
}
    
    post('/register', {
      data: formData,
    }); // Inertia POST request with image
  };

  return (
    <>
      <Head title="Sign Up" />
      <Layout>
        <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
          <h2 className="text-2xl font-semibold text-center mb-6">Sign Up</h2>

          {/* Display form errors */}
          {errors && Object.keys(errors).length > 0 && (
            <div className="text-red-600 mb-4">
              {Object.keys(errors).map((key) => (
                <div key={key}>{errors[key]}</div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <Grid container spacing={3}>
              {/* Username Field */}
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Username"
                  name="username"
                  value={data.username}
                  onChange={handleChange}
                  required
                  fullWidth
                  variant="outlined"
                  error={Boolean(errors.username)}
                  helperText={errors.username}
                />
              </Grid>

              

              
              {/* First Name Field */}
              <Grid item xs={12} sm={6}>
                <TextField
                  label="First Name"
                  name="first_name"
                  value={data.first_name}
                  onChange={handleChange}
                  required
                  fullWidth
                  variant="outlined"
                  error={Boolean(errors.first_name)}
                  helperText={errors.first_name}
                />
              </Grid>

              {/* Email Field */}
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Email"
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  required
                  fullWidth
                  variant="outlined"
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                />
              </Grid>

              {/* Last Name Field */}
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Last Name"
                  name="last_name"
                  value={data.last_name}
                  onChange={handleChange}
                  required
                  fullWidth
                  variant="outlined"
                  error={Boolean(errors.last_name)}
                  helperText={errors.last_name}
                />
              </Grid>

              {/* Password Field */}
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Password"
                  name="password"
                  value={data.password}
                  onChange={handleChange}
                  required
                  fullWidth
                  type="password"
                  variant="outlined"
                  error={Boolean(errors.password)}
                  helperText={errors.password}
                />
              </Grid>

              {/* Role Selection Field */}
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth variant="outlined" error={Boolean(errors.role)}>
                  <InputLabel>Role</InputLabel>
                  <Select
                    label="Role"
                    name="role"
                    value={data.role}
                    onChange={handleChange}
                    required
                  >
                    <MenuItem value="student">Student</MenuItem>
                    <MenuItem value="instructor">Instructor</MenuItem>
                  </Select>
                  <FormHelperText>{errors.role}</FormHelperText>
                </FormControl>
              </Grid>

              {/* Confirm Password Field */}
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Confirm Password"
                  name="password_confirmation"
                  value={data.password_confirmation}
                  onChange={handleChange}
                  required
                  fullWidth
                  type="password"
                  variant="outlined"
                  error={Boolean(errors.password_confirmation)}
                  helperText={errors.password_confirmation}
                />
              </Grid>


              {/* Profile Image Upload Field */}
              <Grid item xs={12} sm={6}>
                <input
                  type="file"
                  name="user_image"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="border rounded-md p-2 w-full"
                />
                {errors.user_image && <p className="text-red-600">{errors.user_image}</p>}
              </Grid>

              {/* Submit Button */}
              <Grid item xs={12}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="primary"
                  disabled={processing}
                >
                  {processing ? 'Signing Up...' : 'Sign Up'}
                </Button>
              </Grid>
            </Grid>
          </form>
        </div>
      </Layout>
    </>
  );
}
