import OAuthButtons from "@/components/ui/OAuthButtons";
import { type LoginFormValues, loginSchema } from "@/features/auth/schemas";
import { useAuth } from "@/hooks/useAuth";
import { paths } from "@/routes/paths";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Button, IconButton, InputAdornment, Link, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";

const LoginPage = () => {

  const { login } = useAuth();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {register, handleSubmit, formState: {errors}} = useForm<LoginFormValues>({resolver: zodResolver(loginSchema)});
  
  const onSubmit = async (values: LoginFormValues) => {
    try {
      setIsSubmitting(true);
      setServerError(null);
  
      await login(values.email, values.password);
      
      navigate(paths.dashboard);
    }
    catch (err: unknown) {
      const error = err as { response?: { data?: { error?: { message?: string } } } };
      setServerError(
      error.response?.data?.error?.message ?? "Something went wrong. Please try again."
      );
    }
    finally {
      setIsSubmitting(false);
    }
  }
  return ( 
    <Stack spacing={3}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Sign into your account</Typography>
        <Typography variant="body2" color="text.secondary">
          Don't have an account?{' '}
          <Link component={RouterLink} to={paths.register} sx={{fontWeight: 600}}>Create One</Link>
        </Typography>
      </Stack>

      {serverError && <Alert severity="error" >{serverError}</Alert>}

      <Stack spacing={2} component='form' onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="Email"
          fullWidth
          autoFocus
          type="email"
          autoComplete="email"
          error={!!errors.email}
          helperText={errors?.email?.message}
          {...register("email")}
        />

        <TextField 
          label="password"
          fullWidth
          type={showPassword? 'text': 'password'}
          autoComplete="current-password"
          error={!!errors.password}
          helperText={errors.password?.message}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowPassword((p) => !p)}>
                    {showPassword ? (<VisibilityOffRoundedIcon fontSize="small" />) : (<VisibilityRoundedIcon fontSize="small" />)}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          {...register('password')}
        />

        <Link component={RouterLink} to={paths.forgotPassword} variant="body2" sx={{fontWeight: 600, alignSelf: 'flex-end', mt: -1}}>
            Forgot Password?
        </Link> 
        <Button variant="contained" type="submit" fullWidth size="large" disabled={isSubmitting} sx={{ mt: 0.5 }}>
            {isSubmitting? "Signing in ...": "Sign In"}
        </Button>
      </Stack>
      
      <OAuthButtons />

    </Stack>
   );
}
 
export default LoginPage;