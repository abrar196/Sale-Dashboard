import { Card, CardContent, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  note: string;
  icon: ReactNode;
}

export default function StatCard({ title, value, note, icon }: StatCardProps) {
  return (
    <Card className="stat-card">
      <CardContent>
        <div className="stat-heading">
          <Typography color="text.secondary" variant="body2">{title}</Typography>
          <span className="stat-icon">{icon}</span>
        </div>
        <Typography variant="h4"  sx={{ mt: 1 }}>{value}</Typography>
        <Typography variant="caption" color="text.secondary">{note}</Typography>
      </CardContent>
    </Card>
  );
}