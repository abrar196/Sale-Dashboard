import api from "./api";
import type { Customer, bookings, leads, monthlyRevenue } from "../models/types";

export interface DashboardData {
    customers: Customer[];
    leads: leads[];
    bookings: bookings[];
    monthlyRevenue: monthlyRevenue[];
}

export async function getDashboard(): Promise<DashboardData> {
    const [customers, leads, bookings, monthlyRevenue] = await Promise.all([
        api.get<Customer[]>("/customers"),
        api.get<leads[]>("/leads"),
        api.get<bookings[]>("/bookings"),
        api.get<monthlyRevenue[]>("/monthlyRevenue")
    ]);
    return {
        customers: customers.data,
        leads: leads.data,
        bookings: bookings.data,
        monthlyRevenue: monthlyRevenue.data
    };
}
