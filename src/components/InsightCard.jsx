import { Card, CardContent, Typography, Button } from "@mui/material";

export default function InsightCard({ title }) {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="subtitle1" fontWeight="bold">
          {title}
        </Typography>

        <Typography variant="body2" mt={1}>
          Opportunity identified based on transaction patterns and cash flow insights.
        </Typography>

        <Typography mt={2} fontWeight="bold">
          Potential: $150k
        </Typography>

        <Button size="small" sx={{ mt: 2 }}>
          Deep Dive →
        </Button>
      </CardContent>
    </Card>
  );
}