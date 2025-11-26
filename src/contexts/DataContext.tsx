import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export interface MenuItem {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
}

export interface Bill {
  id: string;
  userId: string;
  month: string;
  baseAmount: number;
  totalDeductions: number;
  finalAmount: number;
}

export interface MessOffRequest {
  id: string;
  userId: string;
  userName: string;
  mealType: 'breakfast' | 'lunch' | 'dinner';
  date: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  deductionAmount: number;
}

export interface MealRates {
  breakfast: number;
  lunch: number;
  dinner: number;
}

interface DataContextType {
  menu: MenuItem[];
  bills: Bill[];
  messOffRequests: MessOffRequest[];
  mealRates: MealRates;
  users: any[];
  updateMenu: (menu: MenuItem[]) => void;
  updateBill: (bill: Bill) => void;
  createMessOffRequest: (request: Omit<MessOffRequest, 'id' | 'status' | 'userName'>) => void;
  approveMessOffRequest: (id: string) => void;
  rejectMessOffRequest: (id: string) => void;
  approveUser: (userId: string) => void;
  rejectUser: (userId: string) => void;
  updateMealRates: (rates: MealRates) => void;
  getUsers: () => any[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const initialMenu: MenuItem[] = [
  { day: 'Monday', breakfast: 'Poha, Tea', lunch: 'Rice, Dal, Sabji, Roti', dinner: 'Rice, Rajma, Roti' },
  { day: 'Tuesday', breakfast: 'Idli, Sambar, Coffee', lunch: 'Rice, Sambar, Sabji, Roti', dinner: 'Rice, Paneer, Roti' },
  { day: 'Wednesday', breakfast: 'Paratha, Curd, Tea', lunch: 'Rice, Dal, Aloo, Roti', dinner: 'Rice, Chana, Roti' },
  { day: 'Thursday', breakfast: 'Upma, Tea', lunch: 'Rice, Kadhi, Sabji, Roti', dinner: 'Rice, Dal Makhani, Roti' },
  { day: 'Friday', breakfast: 'Dosa, Chutney, Coffee', lunch: 'Chole Bhature, Rice', dinner: 'Pulao, Raita, Papad' },
  { day: 'Saturday', breakfast: 'Poori, Sabji, Tea', lunch: 'Rice, Dal, Mix Veg, Roti', dinner: 'Fried Rice, Manchurian' },
  { day: 'Sunday', breakfast: 'Bread, Butter, Jam, Tea', lunch: 'Special Thali', dinner: 'Rice, Rajma, Roti, Sweet' },
];

const defaultMealRates: MealRates = {
  breakfast: 30,
  lunch: 60,
  dinner: 50,
};

export function DataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [messOffRequests, setMessOffRequests] = useState<MessOffRequest[]>([]);
  const [mealRates, setMealRates] = useState<MealRates>(defaultMealRates);

  useEffect(() => {
    // Initialize menu
    const storedMenu = localStorage.getItem('menu');
    setMenu(storedMenu ? JSON.parse(storedMenu) : initialMenu);

    // Initialize bills
    const storedBills = localStorage.getItem('bills');
    setBills(storedBills ? JSON.parse(storedBills) : []);

    // Initialize mess-off requests
    const storedRequests = localStorage.getItem('messOffRequests');
    setMessOffRequests(storedRequests ? JSON.parse(storedRequests) : []);

    // Initialize meal rates
    const storedRates = localStorage.getItem('mealRates');
    setMealRates(storedRates ? JSON.parse(storedRates) : defaultMealRates);
  }, []);

  const getUsers = () => {
    return JSON.parse(localStorage.getItem('users') || '[]');
  };

  const updateMenu = (newMenu: MenuItem[]) => {
    setMenu(newMenu);
    localStorage.setItem('menu', JSON.stringify(newMenu));
  };

  const updateBill = (bill: Bill) => {
    const updatedBills = bills.filter(b => b.id !== bill.id);
    updatedBills.push(bill);
    setBills(updatedBills);
    localStorage.setItem('bills', JSON.stringify(updatedBills));
  };

  const createMessOffRequest = (request: Omit<MessOffRequest, 'id' | 'status' | 'userName'>) => {
    const users = getUsers();
    const user = users.find(u => u.id === request.userId);
    
    const newRequest: MessOffRequest = {
      ...request,
      id: `req_${Date.now()}`,
      userName: user?.name || 'Unknown',
      status: 'pending',
    };

    const updated = [...messOffRequests, newRequest];
    setMessOffRequests(updated);
    localStorage.setItem('messOffRequests', JSON.stringify(updated));
  };

  const approveMessOffRequest = (id: string) => {
    const request = messOffRequests.find(r => r.id === id);
    if (!request) return;

    // Update request status
    const updatedRequests = messOffRequests.map(r =>
      r.id === id ? { ...r, status: 'approved' as const } : r
    );
    setMessOffRequests(updatedRequests);
    localStorage.setItem('messOffRequests', JSON.stringify(updatedRequests));

    // Update user's bill
    const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const userBill = bills.find(b => b.userId === request.userId && b.month === currentMonth);
    
    if (userBill) {
      const updatedBill = {
        ...userBill,
        totalDeductions: userBill.totalDeductions + request.deductionAmount,
        finalAmount: userBill.finalAmount - request.deductionAmount,
      };
      updateBill(updatedBill);
    }
  };

  const rejectMessOffRequest = (id: string) => {
    const updatedRequests = messOffRequests.map(r =>
      r.id === id ? { ...r, status: 'rejected' as const } : r
    );
    setMessOffRequests(updatedRequests);
    localStorage.setItem('messOffRequests', JSON.stringify(updatedRequests));
  };

  const approveUser = (userId: string) => {
    const users = getUsers();
    const updatedUsers = users.map(u =>
      u.id === userId ? { ...u, isApproved: true } : u
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    // Create initial bill for the user
    const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const baseAmount = 3000; // Default monthly amount
    const newBill: Bill = {
      id: `bill_${Date.now()}`,
      userId,
      month: currentMonth,
      baseAmount,
      totalDeductions: 0,
      finalAmount: baseAmount,
    };
    updateBill(newBill);
  };

  const rejectUser = (userId: string) => {
    const users = getUsers();
    const updatedUsers = users.filter(u => u.id !== userId);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  };

  const updateMealRates = (rates: MealRates) => {
    setMealRates(rates);
    localStorage.setItem('mealRates', JSON.stringify(rates));
  };

  return (
    <DataContext.Provider
      value={{
        menu,
        bills,
        messOffRequests,
        mealRates,
        users: getUsers(),
        updateMenu,
        updateBill,
        createMessOffRequest,
        approveMessOffRequest,
        rejectMessOffRequest,
        approveUser,
        rejectUser,
        updateMealRates,
        getUsers,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
