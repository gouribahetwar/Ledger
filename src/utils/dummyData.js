// small local DB-like helper using localStorage
const STORAGE_KEYS = {
  USERS: "ledger_users_v1",
  PACKAGES: "ledger_pkgs_v1",
  TRANSACTIONS: "ledger_txns_v1",
  WITHDRAWALS: "ledger_wd_v1",
};

const init = () => {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const users = [
      { 
        id: "admin", 
        name: "Admin User", 
        email: "admin@ledger.com", 
        mobile: "9999999999", 
        userId: "admin", 
        password: "admin123", 
        role: "admin", 
        investedAmount: 0, 
        earnings: { daily: 0, monthly: 0 } 
      },
      { 
        id: "u1", 
        name: "Amit Kumar", 
        email: "amit@gmail.com", 
        mobile: "9876543210", 
        userId: "amit", 
        password: "user123", 
        role: "user", 
        investedAmount: 15000, 
        earnings: { daily: 300, monthly: 9000 } 
      },
      { 
        id: "u2", 
        name: "Riya Sharma", 
        email: "riya@gmail.com", 
        mobile: "9876501234", 
        userId: "riya", 
        password: "user123", 
        role: "user", 
        investedAmount: 8000, 
        earnings: { daily: 160, monthly: 4800 } 
      },
      { 
        id: "u3", 
        name: "Rajesh Patel", 
        email: "rajesh@gmail.com", 
        mobile: "9876512345", 
        userId: "rajesh", 
        password: "user123", 
        role: "user", 
        investedAmount: 25000, 
        earnings: { daily: 500, monthly: 15000 } 
      },
      { 
        id: "u4", 
        name: "Priya Singh", 
        email: "priya@gmail.com", 
        mobile: "9876523456", 
        userId: "priya", 
        password: "user123", 
        role: "user", 
        investedAmount: 12000, 
        earnings: { daily: 240, monthly: 7200 } 
      }
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }
  if (!localStorage.getItem(STORAGE_KEYS.PACKAGES)) {
    const pkgs = [
      { id: "pkg1", name: "Starter Plan", amount: 5000, userShare: 60, adminShare: 40, timeFrame: 30 },
      { id: "pkg2", name: "Growth Plan", amount: 15000, userShare: 60, adminShare: 40, timeFrame: 60 },
      { id: "pkg3", name: "Premium Plan", amount: 25000, userShare: 65, adminShare: 35, timeFrame: 90 },
      { id: "pkg4", name: "Elite Plan", amount: 50000, userShare: 70, adminShare: 30, timeFrame: 120 },
    ];
    localStorage.setItem(STORAGE_KEYS.PACKAGES, JSON.stringify(pkgs));
  }
  if (!localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)) {
    const txns = [
      { id: "t1", userId: "amit", amount: 300, type: "credit", date: "2025-11-06", description: "Daily funds distribution (2%)" },
      { id: "t2", userId: "riya", amount: 160, type: "credit", date: "2025-11-06", description: "Daily funds distribution (2%)" },
      { id: "t3", userId: "rajesh", amount: 500, type: "credit", date: "2025-11-06", description: "Daily funds distribution (2%)" },
      { id: "t4", userId: "priya", amount: 240, type: "credit", date: "2025-11-06", description: "Daily funds distribution (2%)" },
      { id: "t5", userId: "amit", amount: 15000, type: "debit", date: "2025-11-01", description: "Investment in Growth Plan package" },
      { id: "t6", userId: "riya", amount: 8000, type: "debit", date: "2025-10-28", description: "Investment in Starter Plan package" },
      { id: "t7", userId: "rajesh", amount: 25000, type: "debit", date: "2025-10-25", description: "Investment in Premium Plan package" },
      { id: "t8", userId: "priya", amount: 12000, type: "debit", date: "2025-10-30", description: "Investment in Growth Plan package" },
    ];
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(txns));
  }
  if (!localStorage.getItem(STORAGE_KEYS.WITHDRAWALS)) {
    const wds = [
      { id: "w1", userId: "riya", amount: 1500, status: "pending", date: "2025-11-05" },
      { id: "w2", userId: "amit", amount: 2000, status: "approved", date: "2025-11-03", processedDate: "2025-11-04" },
      { id: "w3", userId: "rajesh", amount: 5000, status: "approved", date: "2025-11-01", processedDate: "2025-11-02" },
      { id: "w4", userId: "priya", amount: 1000, status: "rejected", date: "2025-10-30", processedDate: "2025-10-31" },
    ];
    localStorage.setItem(STORAGE_KEYS.WITHDRAWALS, JSON.stringify(wds));
  }
};

const read = (key) => JSON.parse(localStorage.getItem(STORAGE_KEYS[key]) || "null");
const write = (key, data) => localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(data));

export { init, read, write, STORAGE_KEYS };
