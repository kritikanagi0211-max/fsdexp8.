import React, { useState } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  IconButton,
  InputAdornment,
  Alert,
  Paper,
  Fade,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useForm } from "react-hook-form";

function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    setLoading(true);
    setStatus("");

    setTimeout(() => {
      setLoading(false);

      if (
        data.email === "admin@gmail.com" &&
        data.password === "123456"
      ) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    }, 1500);
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(circle at top, #667eea, #764ba2, #1a1a2e)",
      }}
    >
      <Fade in={true} timeout={800}>
        <Paper
          elevation={10}
          sx={{
            width: 360,
            p: 4,
            borderRadius: 4,
            textAlign: "center",
            backdropFilter: "blur(10px)",
          }}
        >
          <Typography variant="h4" fontWeight="bold" mb={1}>
            🔐 Welcome
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={2}>
            Secure Login System
          </Typography>

          {status === "success" && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Login Successful 🎉
            </Alert>
          )}

          {status === "error" && (
            <Alert severity="error" sx={{ mb: 2 }}>
              Invalid Credentials ❌
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
              fullWidth
              label="Email"
              margin="normal"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Enter valid email",
                },
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <TextField
              fullWidth
              label="Password"
              margin="normal"
              type={showPassword ? "text" : "password"}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Min 6 characters required",
                },
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                mt: 2,
                py: 1.2,
                borderRadius: 3,
                background: "linear-gradient(to right, #667eea, #764ba2)",
                fontWeight: "bold",
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.05)",
                },
              }}
            >
              {loading ? "Logging in..." : "Login 🚀"}
            </Button>
          </form>
        </Paper>
      </Fade>
    </Box>
  );
}

export default App;