export type CustomerStatus="Active"|"Inactive";

export interface Customer{
    id:string;
    name:string;
    email:string;
    phone:string;
    city:string;
    status:CustomerStatus
}

export type CustomerInput=Omit<Customer,"id">;

export interface leads{
    id: string;
      name: string;
      source: string;
      stage: string;
      value: number
}
export interface bookings{
     id: string;
      customerName: string;
      project: string;
      amount: number;
      status: string;
      date: string
}
export interface monthlyRevenue{
      id: string; 
      month: string; 
      revenue: number 
}

