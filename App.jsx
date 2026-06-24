import React from 'react';
import { ExpenseProvider } from './context/ExpenseContext';
import Home from './pages/Home';
 
/**
 * Root component — wraps the entire app with ExpenseProvider (Context + localStorage)
 */
const App = () => (
  <ExpenseProvider>
    <Home />
  </ExpenseProvider>
);
 
export default App;
 