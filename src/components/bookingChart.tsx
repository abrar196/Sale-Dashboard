import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import type { bookings } from "../models/types";

interface Props { bookings: bookings[] }

export default function BookingChart({ bookings }: Props) {
  const confirmed = bookings.filter((item) => item.status === "Confirmed").length;
  const pending = bookings.filter((item) => item.status === "Pending").length;
  const cancelled = bookings.filter((item) => item.status === "Cancelled").length;
  const options: ApexOptions = {
    chart: { type: "donut" },
    labels: ["Confirmed", "Pending", "Cancelled"],
    legend: { position: "bottom" },
    noData: { text: "No booking data" }
  };
  return <Chart options={options} series={[confirmed, pending, cancelled]} type="donut" height={300} />;
}