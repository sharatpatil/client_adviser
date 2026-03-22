import { Grid, Card, CardContent, Typography } from "@mui/material";

const actions = [
  { title: "Prepare briefing notes" },
  { title: "Prepare meeting" },
  { title: "Prepare RFP" },
];

export default function ActionCards() {
  return (
    <Grid container spacing={2} mb={3}>
      {actions.map((item, index) => (
        <Grid item xs={12} md={4} key={index}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold">
                {item.title}
              </Typography>
              <Typography variant="body2">
                Get simple explanations for complex market instruments.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}