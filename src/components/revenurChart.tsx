import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import type { monthlyRevenue } from "../models/types";

interface Props { data: monthlyRevenue[] }

export default function RevenueChart({ data }: Props) {
  const options: ApexOptions = {
    chart: { type: "area", toolbar: { show: false }, fontFamily: "Arial, sans-serif" },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 3 },
    xaxis: { categories: data.map((point) => point.month) },
    yaxis: { labels: { formatter: (value) => `৳${value}L` } },
    tooltip: { y: { formatter: (value) => `৳${value} lakh` } },
    fill: { opacity: 0.2 },
    noData: { text: "No revenue data available" }
  };
  const series = [{ name: "Revenue", data: data.map((point) => point.revenue) }];
  return <Chart options={options} series={series} type="area" height={300} />;
}