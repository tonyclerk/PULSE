import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import Header from './components/Header';
import Dashboard from './screens/Dashboard';

const App = () => {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
        <Header />
        <Dashboard />
      </div>
    </Provider>
    // <div>Hello darling</div>
  );
};

export default App;
