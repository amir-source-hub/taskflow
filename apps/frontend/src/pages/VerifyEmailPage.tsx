import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import authService from "@/services/authService";
import { Alert, Box, Button, CircularProgress, Stack, Typography } from "@mui/material";
import { paths } from "@/routes/paths";

import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";

type Status = "pending" | "verifying" | "success" | "error";

export default function VerifyEmailPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token");
    const email = searchParams.get("email");

    const [status, setStatus] = useState<Status>(token? "verifying" : "pending");
    const [serverError, setServerError] = useState<string | null>(null);
    const [isResending, setIsResending] = useState(false);
    const [resendSuccess, setResendSuccess] = useState(false);
    const hasRun = useRef(false);

    useEffect(() => {
        if (!token) return;
        if (hasRun.current) return;
        hasRun.current = true;

        const verify = async () => {
            try {
                await authService.verifyEmail(token);
                setStatus("success");
            } catch (err: unknown) {
                const error = err as { response?: { data?: { error?: { message?: string } } } };
                setServerError(error.response?.data?.error?.message ?? "Verification failed. The link may have expired.");
                setStatus("error");
            }
        };

        verify();
    }, [token]);

    const handleResend = async () => {
        if (!email) return;
        try {
            setIsResending(true);
            await authService.resendVerification(email);
            setResendSuccess(true);
        } catch (err: unknown) {
            const error = err as { response?: { data?: { error?: { message?: string } } } };
            setServerError(error.response?.data?.error?.message ?? "Failed to resend. Please try again.");
        } finally {
            setIsResending(false);
        }
    };

    return (
  <Stack spacing={4} sx={{ alignItems: "center", textAlign: "center", width: "100%", mt:2 }}>

    {status === "pending" && (
      <Stack spacing={3} sx={{ alignItems: "center", width: "100%" }}>
        <Box
          sx={{
            width: 72, height: 72, borderRadius: "50%",
            background: "linear-gradient(135deg, #e3f0ff 0%, #dbeafe 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "1.5px solid", borderColor: "primary.light",
          }}
        >
          <MailOutlineRoundedIcon sx={{ fontSize: 34, color: "primary.main" }} />
        </Box>

        <Stack spacing={1}>
          <Typography variant="h5" sx={{fontWeight:600}}>Check your inbox</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 320 }}>
            We sent a verification link to
          </Typography>
          <Typography variant="body2" sx={{fontWeight:600}} color="primary.main">
            {email}
          </Typography>
        </Stack>

        <Box
          sx={{
            width: "100%", p: 2, borderRadius: 2,
            bgcolor: "action.hover",
            border: "1px dashed", borderColor: "divider",
          }}
        >
          <Typography variant="caption" color="text.secondary">
            Didn't get it? Check your spam folder or resend below.
          </Typography>
        </Box>

        {resendSuccess ? (
          <Alert severity="success" sx={{ width: "100%", borderRadius: 2 }}>
            A new link has been sent — check your inbox.
          </Alert>
        ) : (
          <Stack spacing={1.5} sx={{ width: "100%" }}>
            <Button
              variant="contained" fullWidth size="large"
              disabled={isResending} onClick={handleResend}
              sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600 }}
            >
              {isResending ? "Sending..." : "Resend verification email"}
            </Button>
            <Button
              variant="text" size="small" onClick={() => navigate(paths.login)}
              sx={{ color: "text.secondary", textTransform: "none" }}
            >
              Back to sign in
            </Button>
          </Stack>
        )}
      </Stack>
    )}

    {status === "verifying" && (
      <Stack spacing={3} sx={{ alignItems: "center", py: 2 }}>
        <Box sx={{ position: "relative", display: "inline-flex" }}>
          <CircularProgress size={64} thickness={2} />
          <Box sx={{
            position: "absolute", inset: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <MailOutlineRoundedIcon sx={{ fontSize: 26, color: "primary.main" }} />
          </Box>
        </Box>
        <Stack spacing={0.5}>
          <Typography variant="h5" sx={{fontWeight:600}}>Verifying your email</Typography>
          <Typography variant="body2" color="text.secondary">Just a moment...</Typography>
        </Stack>
      </Stack>
    )}

    {status === "success" && (
      <Stack spacing={3} sx={{ alignItems: "center", width: "100%" }}>
        <Box
          sx={{
            width: 72, height: 72, borderRadius: "50%",
            bgcolor: "success.light", opacity: 0.9,
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "1.5px solid", borderColor: "success.main",
          }}
        >
          <CheckCircleOutlineRoundedIcon sx={{ fontSize: 36, color: "success.main" }} />
        </Box>

        <Stack spacing={0.5}>
          <Typography variant="h5" sx={{fontWeight:600}}>You're verified!</Typography>
          <Typography variant="body2" color="text.secondary">
            Your account is ready. Welcome aboard.
          </Typography>
        </Stack>

        <Button
          variant="contained" fullWidth size="large"
          onClick={() => navigate(paths.login)}
          sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600 }}
        >
          Sign in to your account
        </Button>
      </Stack>
    )}

    {status === "error" && (
      <Stack spacing={3} sx={{ alignItems: "center", width: "100%" }}>
        <Box
          sx={{
            width: 72, height: 72, borderRadius: "50%",
            bgcolor: "error.light", opacity: 0.85,
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "1.5px solid", borderColor: "error.main",
          }}
        >
          <ErrorOutlineRoundedIcon sx={{ fontSize: 36, color: "error.main" }} />
        </Box>

        <Stack spacing={0.5}>
          <Typography variant="h5" sx={{fontWeight:600}}>Verification failed</Typography>
          <Typography variant="body2" color="text.secondary">
            {serverError ?? "The link may have expired or already been used."}
          </Typography>
        </Stack>

        {resendSuccess ? (
          <Alert severity="success" sx={{ width: "100%", borderRadius: 2 }}>
            A new verification link has been sent.
          </Alert>
        ) : (
          <Stack spacing={1.5} sx={{ width: "100%" }}>
            {email && (
              <Button
                variant="contained" fullWidth size="large"
                disabled={isResending} onClick={handleResend}
                sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600 }}
              >
                {isResending ? "Sending..." : "Resend verification email"}
              </Button>
            )}
            <Button
              variant="outlined" fullWidth size="large"
              onClick={() => navigate(paths.login)}
              sx={{ borderRadius: 2, textTransform: "none" }}
            >
              Back to sign in
            </Button>
          </Stack>
        )}
      </Stack>
    )}

  </Stack>
);
}