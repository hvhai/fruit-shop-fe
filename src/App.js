import { Route, Routes } from 'react-router-dom';
import { Sidebar } from './components';
import {
  DashboardPage,
  OrderCreationPage,
  OrderDetailsPage,
  OrdersPage,
  ProductCreationPage,
  ProductDetailsPage,
  ProductsPage,
  UserCreationPage,
  UserDetailsPage,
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
          <Route path='/orders/:id' element={<OrderDetailsPage />} />
          <Route path='/users' element={<UsersPage />} />
          <Route path='/users/create' element={<UserCreationPage />} />
          <Route path='/users/:id' element={<UserDetailsPage />} />
          <Route path='/products' element={<ProductsPage />} />
          <Route path='/products/create' element={<ProductCreationPage />} />
          <Route path='/products/:id' element={<ProductDetailsPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
