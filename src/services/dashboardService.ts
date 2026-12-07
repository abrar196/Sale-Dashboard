import api from "./api";





export async function getDashboard() {
    const[leads,bookings,monthlyRevenue]=await Promise.all([
        api.get("/leads"),
        api.get("/bookings"),
        api.get("/monthlyRevenue")
    ]);
    return{
        leads:leads.data,
        bookings:bookings.data,
        monthlyRevenue:monthlyRevenue.data
    }
}