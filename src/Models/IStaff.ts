export type StaffRole = 'Waiter' | 'Chef' | 'Cashier' | 'Admin';

export interface IStaff {
  staffId: string;
  name: string;
  pinCode: string; // 6-digit PIN
  role: StaffRole;
}
