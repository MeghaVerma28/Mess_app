// Seed initial data for demo purposes
export function seedInitialData() {
  const existingUsers = localStorage.getItem('users');
  
  // Create demo users if they don't exist
  const demoUsers = [
    {
      id: 'admin_1',
      name: 'Admin User',
      email: 'admin@hostel.com',
      password: btoa('admin123'),
      role: 'admin',
      isApproved: true,
    },
    {
      id: 'user_1',
      name: 'John Doe',
      email: 'user@hostel.com',
      password: btoa('user123'),
      role: 'user',
      isApproved: true,
    },
  ];

  if (!existingUsers) {
    // No users exist, create demo accounts
    localStorage.setItem('users', JSON.stringify(demoUsers));
  } else {
    // Users exist, ensure demo accounts are present
    const users = JSON.parse(existingUsers);
    let needsUpdate = false;

    // Check if admin exists
    if (!users.find((u: any) => u.email === 'admin@hostel.com')) {
      users.push(demoUsers[0]);
      needsUpdate = true;
    }

    // Check if demo user exists
    if (!users.find((u: any) => u.email === 'user@hostel.com')) {
      users.push(demoUsers[1]);
      needsUpdate = true;
    }

    if (needsUpdate) {
      localStorage.setItem('users', JSON.stringify(users));
    }
  }

  // Create initial bill for approved user if not exists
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
}

// Call seed function on page load
if (typeof window !== 'undefined') {
  seedInitialData();
}