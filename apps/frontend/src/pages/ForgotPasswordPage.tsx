import { type ForgotPasswordFormValues, forgotPasswordSchema } from "@/features/auth/schemas";
import authService from "@/services/authService";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, Button, Link, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link as RouterLink} from "react-router-dom"
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import { paths } from "@/routes/paths";


const ForgotPasswordPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {register, handleSubmit, formState: {errors}} = useForm<ForgotPasswordFormValues>({resolver: zodResolver(forgotPasswordSchema)});
  
  const onSubmit = async (values: ForgotPasswordFormValues) => {
    try {
      setIsSubmitting(true);
      setServerError(null);
      await authService.forgotPassword(values.email);
      setSubmittedEmail(values.email);
      setSubmitted(true);
    } catch (err: unknown) {
      const error = err as {response?: { data?: { error?: { message?: string}}}};
      setServerError(error.response?.data?.error?.message ?? "Something went wrong. please try again");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <Stack spacing={4} sx={{alignItems: 'center', textAlign:'center', mt:1}}>
        <Box 
          sx={{
            width: 72, height: 72, borderRadius: '50%', background: "linear-gradient(135deg, #e3f0ff 0%, #dbeafe 100%)",
            display: 'flex', justifyContent: 'center', alignItems: 'center', border: '1.5px solid', borderColor: "primary.light"
        }}>
          <CheckCircleOutlineRoundedIcon sx={{fontSize: 36, color:'primary.main'}} />
        </Box>

        <Stack spacing={1}>
          <Typography variant="h5" sx={{fontWeight: 600}}>Check your inbox</Typography>
          <Typography variant="body2" color="text.secondary" sx={{fontWeight: 600, maxWidth: 320}}>
            We sent password reset instructions to
          </Typography>
          <Typography variant="body2" color="divider" sx={{fontWeight: 600}}>
            {submittedEmail}
          </Typography>
        </Stack>

        <Box 
          sx={{
            width: "100%", p:2, borderRadius:2, bgcolor: 'action.hover', 
            border: "1px dashed", borderColor: 'divider' 
          }}
        >
          <Typography variant="caption" color="text.secondary">
            Didn't get it? Check your spam folder. The link expires in 1 hour.
          </Typography>
        </Box>

        <Button component={RouterLink} to={paths.login} variant="outlined" fullWidth size="large" startIcon={<ArrowBackRoundedIcon/>} sx={{borderRadius:2}}>
          Back to sign in
        </Button>
      </Stack>
    );
  }
    return (
      <Stack spacing={3} sx={{ alignItems: 'center' }}>
        <Stack spacing={0.5} sx={{ alignItems: 'center', width: "100%" }}>
          <Box 
            sx={{
              width: 52, height: 52, borderRadius: "50%", mb: 1, background: "linear-gradient(135deg, #e3f0ff 0%, #dbeafe 100%)",
              display: 'flex', justifyContent: 'center', alignItems: 'center', border: "1.5px solid", borderColor: 'primary.light'
            }}
          >
            <MailOutlineRoundedIcon sx={{fontSize: 26, color: "primary.main"}} />
          </Box>

          <Typography variant="h5" sx={{fontWeight: 600}}>Forgot your password?</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
            No worries — enter your email and we'll send you reset instructions.
          </Typography>

        </Stack>

        {serverError && <Alert severity="error">{serverError}</Alert>}

        <Stack spacing={3} component={"form"} onSubmit={handleSubmit(onSubmit)} sx={{width: "100%"}}>
            <TextField 
              label="Email"
              fullWidth
              autoComplete="email"
              autoFocus
              type="email"
              error={!!errors.email}
              helperText={errors.email?.message}
              {...register("email")}
            />

            <Button type="submit" variant="contained" fullWidth size="large" disabled={isSubmitting} sx={{mt: 0.5, borderRadius:2}}>
              {isSubmitting ? "Sending..." : "Send reset instructions"}
            </Button>
        </Stack>

        <Link 
          component={RouterLink}
          to={paths.login}
          variant="body2"
          sx={{fontWeight:600, display: 'flex', alignItems: 'center', gap: 0.5, alignSelf: 'center'}}
        >
          <ArrowBackRoundedIcon sx={{fontSize: 16}} />
          Back To sign in
        </Link>
      </Stack>
    );
  }
 
export default ForgotPasswordPage;