import { Box, Chip } from "@mui/material";

const clients = ["Apex", "Apex II", "Apex III", "GreenEnergy"];

export default function ClientSelector() {
  return (
    <Box mb={2}>
      {clients.map((client, i) => (
        <Chip
          key={i}
          label={client}
          sx={{ mr: 1, mb: 1 }}
          color={client === "GreenEnergy" ? "success" : "default"}
        />
      ))}
    </Box>
  );
}