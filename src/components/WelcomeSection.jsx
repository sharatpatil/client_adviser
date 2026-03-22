import { Box, Typography } from "@mui/material";

export default function WelcomeSection() {
  return (
    <Box textAlign="center" mb={3}>
      <Typography variant="h5" fontWeight="bold">
        Hello! What Can I Help You Today?
      </Typography>
    </Box>
  );
}