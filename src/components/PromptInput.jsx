import { Box, TextField, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

export default function PromptInput() {
  return (
    <Box display="flex" alignItems="center" mb={3}>
      <TextField
        fullWidth
        placeholder="Ask anything..."
        variant="outlined"
      />
      <IconButton color="primary">
        <SendIcon />
      </IconButton>
    </Box>
  );
}