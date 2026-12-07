import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  CircularProgress
} from "@mui/material";

import {
  Users,
  UserPlus,
  Calendar,
  DollarSign
} from "react-feather";

import StatCard from "../components/statCard";
import RevenueChart from "../components/revenurChart"
import BookingChart from "../components/bookingChart";

import { getDashboard } from "../services/dashboardService";

import type {
  leads,
  bookings,
  monthlyRevenue
} from "../models/types";

export default function Dashboard() {

  const [leads, setLeads] = useState<leads[]>([]);
  const [bookings, setBookings] = useState<bookings[]>([]);
  const [revenue, setRevenue] = useState<monthlyRevenue[]>([]);
  const [customerCount, setCustomerCount] = useState(0);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    let active = true;

    async function loadDashboard() {

      try {

        setLoading(true);
        setError("");

        // Get data from API
        const data = await getDashboard();

        if (!active) return;

        // Set API response into state
        setLeads(data.leads);
        setBookings(data.bookings);
        setRevenue(data.monthlyRevenue);
        setCustomerCount(data.customers.length);

      } catch (err) {

        console.error("Dashboard API Error:", err);

        if (active) {
          setError(
            "Could not load dashboard data. Please check JSON Server."
          );
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }
    }

    loadDashboard();

    return () => {
      active = false;
    };

  }, []);

  // Confirmed bookings
  const confirmedBookings = bookings.filter(
    item => item.status === "Confirmed"
  ).length;

  // Total confirmed revenue
  const totalRevenue = bookings
    .filter(item => item.status === "Confirmed")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (

    <Box>

      <Typography variant="h4" >
        Dashboard
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Here is what is happening in your sales team.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2}>

        {/* Total Leads */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Leads"
            value={String(leads.length)}
            note="Leads in the pipeline"
            icon={<UserPlus size={20} />}
          />
        </Grid>

        {/* Total Bookings */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Bookings"
            value={String(bookings.length)}
            note={`${confirmedBookings} confirmed`}
            icon={<Calendar size={20} />}
          />
        </Grid>

        {/* Customers */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Customers"
            value={String(customerCount)}
            note="Registered customers"
            icon={<Users size={20} />}
          />
        </Grid>

        {/* Confirmed Revenue */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Confirmed value"
            value={`৳${(totalRevenue / 10000000).toFixed(2)} Cr`}
            note="From confirmed bookings"
            icon={<DollarSign size={20} />}
          />
        </Grid>

        {/* Revenue Chart */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Revenue Trend
              </Typography>

              <RevenueChart data={revenue} />

            </CardContent>
          </Card>
        </Grid>

        {/* Booking Chart */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Booking Status
              </Typography>

              <BookingChart bookings={bookings} />

            </CardContent>
          </Card>
        </Grid>

      </Grid>

    </Box>
  );
}