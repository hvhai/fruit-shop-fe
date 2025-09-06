import { Route, Routes } from 'react-router-dom';
import { Sidebar } from './components';
import {
  DashboardPage,
  OrderCreationPage,
  OrdersPage,
  ProductCreationPage,
  ProductsPage,
  UserCreationPage,
  UsersPage,
} from './pages';

const App = () => {
  return (
    <div className='bg-gray-100 min-h-screen flex'>
      <Sidebar />

      <main className='flex-1 p-8 overflow-y-auto'>
        <Routes>
          <Route path='/' element={<DashboardPage />} />
          <Route path='/orders' element={<OrdersPage />} />
          <Route path='/orders/create' element={<OrderCreationPage />} />
          <Route path='/users' element={<UsersPage />} />
          <Route path='/users/create' element={<UserCreationPage />} />
          <Route path='/products' element={<ProductsPage />} />
          <Route path='/products/create' element={<ProductCreationPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
