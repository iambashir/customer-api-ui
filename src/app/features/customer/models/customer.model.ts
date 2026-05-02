export interface Customer {
  id?: number;
  fullName: string;
  phoneNumber: string;
  email: string;
  birthDate: string;          // 'YYYY-MM-DD' format (perfect for <input type="date">)
  salary: number;
  maritalStatus: boolean;
  gender: string;
  city: string;
  zipCode: number;
  address: string;
}