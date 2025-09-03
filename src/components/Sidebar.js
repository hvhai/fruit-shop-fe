import { Link } from 'react-router-dom';
const Sidebar = () => {
  return (
    <aside className='w-64 bg-white p-6 shadow-lg rounded-r-3xl flex flex-col justify-between'>
      <nav>
        <div className='text-3xl font-bold text-green-600 mb-10'>
          Fruit Store
        </div>
        <ul>
          <li className='mb-4'>
            <Link to={'/'}
              data-page='dashboard'
              className='nav-link flex items-center p-3 rounded-xl transition-colors duration-200 hover:bg-green-100 hover:text-green-800'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6 mr-3'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-10v10a1 1 0 01-1 1h-3m-10 0h10'
                />
              </svg>
              Dashboard
            </Link>
          </li>
          <li className='mb-4'>
            <Link to='/orders' 
              data-page='orders-list'
              className='nav-link flex items-center p-3 rounded-xl transition-colors duration-200 hover:bg-orange-100 hover:text-orange-800'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6 mr-3'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M11 12h.01'
                />
              </svg>
              Orders
            </Link>
          </li>
          <li className='mb-4'>
            <Link to='/users'
              data-page='users-list'
              className='nav-link flex items-center p-3 rounded-xl transition-colors duration-200 hover:bg-yellow-100 hover:text-yellow-800'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6 mr-3'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                />
              </svg>
              Users
            </Link>
          </li>
          <li className='mb-4'>
            <Link to='/products'
              data-page='products-list'
              className='nav-link flex items-center p-3 rounded-xl transition-colors duration-200 hover:bg-red-100 hover:text-red-800'
            >
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-6 w-6 mr-3'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M4 7v10m-4-7a4 4 0 014-4h2a4 4 0 014 4v10a4 4 0 01-4 4H8a4 4 0 01-4-4v-2.5'
                />
              </svg>
              Products
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
