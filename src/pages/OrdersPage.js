import { Link } from 'react-router-dom';

const OrdersPage = () => {
  return (
    <>
      <div id='page-orders-list' className='page-content active'>
        <h1 className='text-4xl font-extrabold text-gray-800 mb-8'>
          Order Management
        </h1>
        <Link to='/orders/create'>
        <button
          data-page='create-order'
          className='change-page-btn mb-6 px-6 py-3 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-colors duration-200'
        >
          + Create New Order
        </button>
        </Link>
        <div className='bg-white p-6 rounded-2xl shadow-lg border border-gray-200 overflow-x-auto'>
          <table className='w-full table-auto'>
            <thead>
              <tr className='bg-gray-100 text-left text-gray-600 uppercase text-sm leading-normal'>
                <th className='py-3 px-6'>Order ID</th>
                <th className='py-3 px-6'>Customer</th>
                <th className='py-3 px-6'>Date</th>
                <th className='py-3 px-6'>Status</th>
                <th className='py-3 px-6'>Total Price</th>
                <th className='py-3 px-6'>Action</th>
              </tr>
            </thead>
            <tbody className='text-gray-600 text-sm font-light'>
              <tr className='border-b border-gray-200 hover:bg-gray-100'>
                <td className='py-3 px-6 font-medium whitespace-nowrap'>
                  #83746
                </td>
                <td className='py-3 px-6'>Jane Doe</td>
                <td className='py-3 px-6'>2024-09-01</td>
                <td className='py-3 px-6'>
                  <span className='bg-green-200 text-green-800 py-1 px-3 rounded-full text-xs font-semibold'>
                    Completed
                  </span>
                </td>
                <td className='py-3 px-6'>$125.50</td>
                <td className='py-3 px-6'>
                  <a
                    href='#'
                    data-page='order-detail'
                    className='change-page-btn text-blue-500 hover:underline'
                  >
                    View Details
                  </a>
                </td>
              </tr>
              <tr className='border-b border-gray-200 hover:bg-gray-100'>
                <td className='py-3 px-6 font-medium'>#83747</td>
                <td className='py-3 px-6'>John Smith</td>
                <td className='py-3 px-6'>2024-09-02</td>
                <td className='py-3 px-6'>
                  <span className='bg-orange-200 text-orange-800 py-1 px-3 rounded-full text-xs font-semibold'>
                    Processing
                  </span>
                </td>
                <td className='py-3 px-6'>$85.00</td>
                <td className='py-3 px-6'>
                  <a
                    href='#'
                    data-page='order-detail'
                    className='change-page-btn text-blue-500 hover:underline'
                  >
                    View Details
                  </a>
                </td>
              </tr>
              <tr className='border-b border-gray-200 hover:bg-gray-100'>
                <td className='py-3 px-6 font-medium'>#83748</td>
                <td className='py-3 px-6'>Mary Johnson</td>
                <td className='py-3 px-6'>2024-09-03</td>
                <td className='py-3 px-6'>
                  <span className='bg-red-200 text-red-800 py-1 px-3 rounded-full text-xs font-semibold'>
                    Cancelled
                  </span>
                </td>
                <td className='py-3 px-6'>$45.75</td>
                <td className='py-3 px-6'>
                  <a
                    href='#'
                    data-page='order-detail'
                    className='change-page-btn text-blue-500 hover:underline'
                  >
                    View Details
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default OrdersPage;
