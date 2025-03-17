import { useForm } from '@inertiajs/inertia-react';
import Layout from "@/Layouts/Layout";
import { Grid, TextField, Button } from '@mui/material';
import { Head } from "@inertiajs/react";

export default function Login() {
  // Initialize form state using useForm hook from Inertia
  const { data, setData, post, errors, processing } = useForm({
    email: '',
    password: '',
  });

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData(name, value); // Update the form data
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    post('/login'); // Inertia POST request to the backend
  };

  return (
    <>
      <Head title="Login" />
      <Layout>
        <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
          <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>

          {/* Display form errors */}
          {errors && Object.keys(errors).length > 0 && (
            <div className="text-red-600 mb-4">
              {Object.keys(errors).map((key) => (
                <div key={key}>{errors[key]}</div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* Email Field */}
              <Grid item xs={12}>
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

              {/* Password Field */}
              <Grid item xs={12}>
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

              {/* Submit Button */}
              <Grid item xs={12}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="primary"
                  disabled={processing}
                >
                  {processing ? 'Logging In...' : 'Log In'}
                </Button>
              </Grid>
            </Grid>
          </form>
        </div>
      </Layout>
    </>
  );
}
