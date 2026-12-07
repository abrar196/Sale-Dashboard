import api from './api';
import type { Customer,CustomerInput } from '../models/types';

export async function getCustomer():Promise<Customer[]> {
    const response=await api.get<Customer[]>("/customers");
    return response.data;
}
export async function createCustomer(input:CustomerInput):Promise<Customer> {
    const response=await api.post<Customer>("/customers",input);
    return response.data;
}
export async function updateCustomer(id:string,input:CustomerInput):Promise<Customer> {
    const response=await api.put<Customer>(`/customers/${id}`,{id,...input});
    return response.data;
}
export async function deleteCustomer(id:string):Promise<void> {
    await api.delete<Customer>(`/customers/${id}`)
    
}
