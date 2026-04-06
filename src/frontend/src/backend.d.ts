import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuOrder {
    name: string;
    menuItem: string;
    message: string;
    phone: string;
}
export interface ContactMessage {
    name: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllOrders(): Promise<Array<MenuOrder>>;
    getOrder(name: string): Promise<MenuOrder>;
    submitContactMessage(name: string, phone: string, message: string): Promise<void>;
    submitOrder(name: string, phone: string, menuItem: string, message: string): Promise<void>;
}
