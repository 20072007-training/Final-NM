import React from 'react';
import { ExpenseProvider } from "./ExpenseContext";
import Home from "./Home"; 
/**
 * Root component — wraps the entire app with ExpenseProvider (Context + localStorage)
 */
const App = () => (
  <ExpenseProvider>
    <Home />
  </ExpenseProvider>
);
 
export default App;
 
