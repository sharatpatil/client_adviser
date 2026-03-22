import { Typography, Grid } from "@mui/material";
import InsightCard from "./InsightCard";

export default function InsightsSection() {
  return (
    <>
      <Typography variant="h6" mb={2}>
        Top AI Insights
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <InsightCard title="Emerging Liquidity Pressure" />
        </Grid>
        <Grid item xs={12} md={6}>
          <InsightCard title="High FX Conversion" />
        </Grid>
      </Grid>
    </>
  );
}