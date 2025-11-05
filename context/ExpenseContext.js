import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  getDocs
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from './AuthContext';
import { sendBudgetExceededNotification } from '../utils/notifications';

const ExpenseContext = createContext();

export const useExpenses = () => {
  return useContext(ExpenseContext);
};

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const { currentUser, userData } = useAuth();

  // Get current month's expenses
  const getCurrentMonthExpenses = () => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    
    return expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate >= startOfMonth && expenseDate <= endOfMonth;
    });
  };

  // Calculate total expenses for current month
  const getTotalExpenses = () => {
    const currentMonthExpenses = getCurrentMonthExpenses();
    return currentMonthExpenses.reduce((total, expense) => total + expense.amount, 0);
  };

  // Calculate remaining budget (never goes negative)
  const getRemainingBudget = () => {
    if (!userData || !userData.monthlyBudget) return 0;
    const remaining = userData.monthlyBudget - getTotalExpenses();
    return Math.max(0, remaining); // Return 0 if budget is exceeded
  };

  // Get expenses by category
  const getExpensesByCategory = () => {
    const currentMonthExpenses = getCurrentMonthExpenses();
    const categoryTotals = {};
    
    currentMonthExpenses.forEach(expense => {
      if (categoryTotals[expense.category]) {
        categoryTotals[expense.category] += expense.amount;
      } else {
        categoryTotals[expense.category] = expense.amount;
      }
    });
    
    return Object.entries(categoryTotals).map(([category, amount]) => ({
      category,
      amount
    }));
  };

  // Add expense
  const addExpense = async (expenseData) => {
    if (!currentUser) throw new Error('User not authenticated');
    
    try {
      setLoading(true);
      const docRef = await addDoc(collection(db, 'expenses'), {
        ...expenseData,
        userId: currentUser.uid,
        createdAt: new Date().toISOString()
      });

      // Check if budget is exceeded after adding expense
      const newTotal = getTotalExpenses() + expenseData.amount;
      if (userData && userData.monthlyBudget && newTotal > userData.monthlyBudget) {
        await sendBudgetExceededNotification();
      }

      return docRef.id;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Update expense
  const updateExpense = async (expenseId, expenseData) => {
    try {
      setLoading(true);
      await updateDoc(doc(db, 'expenses', expenseId), {
        ...expenseData,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Delete expense
  const deleteExpense = async (expenseId) => {
    try {
      setLoading(true);
      await deleteDoc(doc(db, 'expenses', expenseId));
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Listen to expenses changes
  useEffect(() => {
    if (!currentUser) {
      setExpenses([]);
      return;
    }

    const q = query(
      collection(db, 'expenses'),
      where('userId', '==', currentUser.uid),
      orderBy('date', 'desc')
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const expensesData = [];
      querySnapshot.forEach((doc) => {
        expensesData.push({
          id: doc.id,
          ...doc.data()
        });
      });
      setExpenses(expensesData);
    });

    return unsubscribe;
  }, [currentUser]);

  const value = {
    expenses,
    loading,
    addExpense,
    updateExpense,
    deleteExpense,
    getCurrentMonthExpenses,
    getTotalExpenses,
    getRemainingBudget,
    getExpensesByCategory
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
};
