import { type RegisterFormValues, registerSchema } from "@/features/auth/schemas";
import { useAuth } from "@/hooks/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import VisibilityRoundedIcon    from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import { paths } from "@/routes/paths";
import { Alert, Button, IconButton, InputAdornment, Link, Stack, TextField, Typography } from "@mui/material";
import OAuthButtons from "@/components/ui/OAuthButtons";


export default function RegisterPage() {

  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: {errors} } = useForm<RegisterFormValues>({resolver: zodResolver(registerSchema)});

  const onSubmit = async ( values: RegisterFormValues) => {
    try {
      setIsSubmitting(true);
      setServerError(null);
      
      await registerUser(values.name, values.email, values.password);
      // after register the user needs to verify email — redirect to verify page
      navigate(paths.verifyEmail+ `?email=${encodeURIComponent(values.email)}`);
    }
    catch(err: unknown) {
      const error = err as { response?: { data?: { error?: { message?: string } } } };
      setServerError(error.response?.data?.error?.message ?? 'Something went wrong. Please try again.');
    }
    finally {
      setIsSubmitting(false);
    }
  }
  return (
    <Stack spacing={3}>
      {/* Header */}
      <Stack spacing={0.5}>
        <Typography variant="h5">Create your account</Typography>
        <Typography variant="body2" color="text.secondary">
          Already have an account?{' '}
          <Link component={RouterLink} to={paths.login} sx={{fontWeight: 600}}>Sign in</Link>
        </Typography>
      </Stack>

      {/* Server error */}
      {serverError && <Alert severity="error">{serverError}</Alert>}

      {/* Form */}
      <Stack spacing={2} component="form" onSubmit={handleSubmit(onSubmit)}>
        <TextField 
          label="Full Name"
          fullWidth
          autoFocus
          error={!!errors.name}
          helperText={errors.name?.message}
          {...register('name')}
        />

        <TextField 
          label="Email"
          fullWidth
          type="email"
          autoComplete="email"
          error={!!errors.email}
          helperText={errors.email?.message}
          {...register('email')}
        />

        <TextField 
          label="Password"
          fullWidth
          type={showPassword? 'text': 'password'}
          autoComplete="new-password"
          error={!!errors.password}
          helperText={errors.password?.message}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowPassword((p) => !p)}>
                    {showPassword ? <VisibilityOffRoundedIcon fontSize="small"/> : <VisibilityRoundedIcon fontSize="small"/>}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          {...register('password')}
        />

        <TextField 
          label="Confirm Password"
          fullWidth
          autoComplete="new-password"
          type={showConfirm? 'text': 'password'}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
          slotProps={{
            input:{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={()=> setShowConfirm((p)=>!p)}>
                    {showConfirm ? <VisibilityOffRoundedIcon fontSize="small"/> : <VisibilityRoundedIcon fontSize="small"/>}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          {...register('confirmPassword')}
        />

        <Button 
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isSubmitting}
          sx={{ mt: 0.5 }}
        >
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </Button>
      </Stack>


      {/* OAuth */}
      <OAuthButtons />
    </Stack>
  );
}