import { type ResetPasswordFormValues, resetPasswordSchema } from "@/features/auth/schemas";
import { paths } from "@/routes/paths";
import authService from "@/services/authService";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, Button, IconButton, InputAdornment, Link, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams, Link as RouterLink } from "react-router-dom";


import LockResetRoundedIcon         from "@mui/icons-material/LockResetRounded";
import VisibilityRoundedIcon        from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon     from "@mui/icons-material/VisibilityOffRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ArrowBackRoundedIcon         from "@mui/icons-material/ArrowBackRounded";
import ErrorOutlineRoundedIcon      from "@mui/icons-material/ErrorOutlineRounded";


const ResetPasswordPage = () => {

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [sucess, setSuccess] = useState(false);

  const {register, handleSubmit, formState: {errors}} = useForm<ResetPasswordFormValues>({resolver: zodResolver(resetPasswordSchema)});

  if (!token) {
      return (
        <Stack spacing={3} sx={{alignItems: 'center', textAlign: 'center'}}>
          <Box 
            sx={{
              width: 72, height: 72, borderRadius: "50%",
            bgcolor: "error.light",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "1.5px solid", borderColor: "error.main",
            }}
          >
            <ErrorOutlineRoundedIcon  sx={{ fontSize: 36, color: "error.main" }} />
          </Box>

          <Stack spacing={0.5} sx={{ width: "100%" }}>
            <Typography variant="h5" sx={{fontWeight:600}}>Invalid reset link</Typography>
            <Typography variant="body2" color="text.secondary">
              This link is invalid or has expired. Request a new one.
            </Typography>
          </Stack>

          <Button
            component={RouterLink}
            to={paths.forgotPassword}
            variant="contained"
            fullWidth
            size="large"
            sx={{ borderRadius: 2 }}
          >
            Request new link
        </Button>
        </Stack>
      );
  }

  if (sucess) {
    return (
      <Stack spacing={4} sx={{ alignItems: "center", textAlign: "center" }}>
          <Box sx={{
            width: 72, height: 72, borderRadius: "50%",
            background: "linear-gradient(135deg, #e3f0ff 0%, #dbeafe 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "1.5px solid", borderColor: "primary.light",
          }}>
            <CheckCircleOutlineRoundedIcon sx={{ fontSize: 36, color: "primary.main" }} />
          </Box>
          
          <Stack spacing={0.5} sx={{ width: "100%" }}>
            <Typography variant="h5" sx={{fontWeight:600}}>Password reset!</Typography>
            <Typography variant="body2" color="text.secondary">
              Your password has been updated successfully. You can now sign in.
            </Typography>
          </Stack>
      
          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ borderRadius: 2 }}
            onClick={() => navigate(paths.login)}
          >
            Sign in
          </Button>
      </Stack>
    );
  }

  const onSubmit = async (values: ResetPasswordFormValues) => {
    try {
      setIsSubmitting(true);
      setServerError(null);
      await authService.resetPassword(token, values.password);
      setSuccess(true);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: { message?: string } } } };
      setServerError(error.response?.data?.error?.message ?? "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };


  return ( 
    <Stack spacing={3} sx={{ alignItems: "center" }}>
      <Box sx={{
        width: 52, height: 52, borderRadius: "50%",
        background: "linear-gradient(135deg, #e3f0ff 0%, #dbeafe 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        border: "1.5px solid", borderColor: "primary.light",
      }}>
        <LockResetRoundedIcon sx={{ fontSize: 26, color: "primary.main" }} />
      </Box>

      <Stack spacing={0.5} sx={{ width: "100%" }}>
        <Typography variant="h5" sx={{fontWeight:600}}>Reset your password</Typography>
        <Typography variant="body2" color="text.secondary">
          Enter a new password for your account.
        </Typography>
      </Stack>

      {serverError && <Alert severity="error" sx={{ width: "100%" }}>{serverError}</Alert>}

      <Stack spacing={2} component="form" onSubmit={handleSubmit(onSubmit)} sx={{ width: "100%" }}>
        <TextField
          label="New password"
          fullWidth
          autoFocus
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          error={!!errors.password}
          helperText={errors.password?.message}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowPassword((p) => !p)}>
                    {showPassword
                      ? <VisibilityOffRoundedIcon fontSize="small" />
                      : <VisibilityRoundedIcon fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          {...register("password")}
        />

        <TextField
          label="Confirm new password"
          fullWidth
          type={showConfirm ? "text" : "password"}
          autoComplete="new-password"
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowConfirm((p) => !p)}>
                    {showConfirm
                      ? <VisibilityOffRoundedIcon fontSize="small" />
                      : <VisibilityRoundedIcon fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
          {...register("confirmPassword")}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isSubmitting}
          sx={{ mt: 0.5, borderRadius: 2 }}
        >
          {isSubmitting ? "Resetting..." : "Reset password"}
        </Button>
      </Stack>

      <Link
        component={RouterLink}
        to={paths.login}
        variant="body2"
        sx={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 0.5 }}
      >
        <ArrowBackRoundedIcon sx={{ fontSize: 16 }} />
        Back to sign in
      </Link>
    </Stack>
   );
}
 
export default ResetPasswordPage;