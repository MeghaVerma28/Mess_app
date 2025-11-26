import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  isApproved: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Initialize demo accounts if needed
    initializeDemoAccounts();
    
    // Check for existing session
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const initializeDemoAccounts = () => {
    const existingUsers = localStorage.getItem('users');
    const users = existingUsers ? JSON.parse(existingUsers) : [];

    // Ensure admin exists
    if (!users.find((u: any) => u.email === 'admin@hostel.com')) {
      users.push({
        id: 'admin_1',
        name: 'Admin User',
        email: 'admin@hostel.com',
        password: btoa('admin123'),
        role: 'admin',
        isApproved: true,
      });
    }

    // Ensure demo user exists
    if (!users.find((u: any) => u.email === 'user@hostel.com')) {
      users.push({
        id: 'user_1',
        name: 'John Doe',
        email: 'user@hostel.com',
        password: btoa('user123'),
        role: 'user',
        isApproved: true,
      });
    }

    localStorage.setItem('users', JSON.stringify(users));

    // Initialize bill for demo user
    const existingBills = localStorage.getItem('bills');
    if (!existingBills) {
      const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      const bills = [
        {
          id: 'bill_1',
          userId: 'user_1',
          month: currentMonth,
          baseAmount: 3000,
          totalDeductions: 0,
          finalAmount: 3000,
        },
      ];
      localStorage.setItem('bills', JSON.stringify(bills));
    }
  };

  const register = async (name: string, email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (users.find((u: any) => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }

    const newUser = {
      id: `user_${Date.now()}`,
      name,
      email,
      password: btoa(password), // Simple encoding (in real app, use bcrypt)
      role: 'user' as const,
      isApproved: false,
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    return { success: true, message: 'Registration successful! Please wait for admin approval.' };
  };

  const login = async (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === btoa(password));

    if (!foundUser) {
      return { success: false, message: 'Invalid email or password' };
    }

    if (foundUser.role === 'user' && !foundUser.isApproved) {
      return { success: false, message: 'Your account is pending admin approval' };
    }

    const { password: _, ...userWithoutPassword } = foundUser;
    setUser(userWithoutPassword);
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));

    return { success: true, message: 'Login successful' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}