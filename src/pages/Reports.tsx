import { useEffect, useState } from "react";
import { Alert, Box, Card, CardContent, Typography } from "@mui/material";
import RevenueChart from "../components/revenurChart";
import { getDashboard } from "../services/dashboardService";
import type { monthlyRevenue } from "../models/types";

export default function Reports() {
  const [revenue, setRevenue] = useState<monthlyRevenue[]>([]);
  const [error, setError] = useState("");
  useEffect(() => { getDashboard().then((data) => setRevenue(data.monthlyRevenue)).catch(() => setError("Could not load report data.")); }, []);
  return <Box><Typography variant="h4"  sx={{ mb: 2 }}>Reports</Typography>{error && <Alert severity="error">{error}</Alert>}<Card><CardContent><Typography variant="h6">Monthly revenue (BDT lakh)</Typography><RevenueChart data={revenue} /></CardContent></Card></Box>;
}