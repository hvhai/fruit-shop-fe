import { Link } from 'react-router-dom';

const OrderDetailsPage = () => {
  return (
    <>
      <div id='page-order-detail' className='page-content active'>
        <h1 className='text-4xl font-extrabold text-gray-800 mb-8'>
          Order Details: #83746
        </h1>
        <div className='bg-white p-8 rounded-2xl shadow-lg border border-gray-200'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-8'>
            <div>
              <h2 className='text-2xl font-bold text-orange-600 mb-4'>
                Customer Info
              </h2>
              <p className='mb-2'>
                <span className='font-semibold'>Name:</span> Jane Doe
              </p>
              <p className='mb-2'>
                <span className='font-semibold'>Email:</span>{' '}
                jane.doe@example.com
              </p>
              <p className='mb-2'>
                <span className='font-semibold'>Order Date:</span> 2024-09-01
              </p>
            </div>
            <div>
              <h2 className='text-2xl font-bold text-orange-600 mb-4'>
                Order Status
              </h2>
              <div className='flex items-center space-x-4'>
                <div className='flex-shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold'>
                  1
                </div>
                <div className='flex-1 bg-green-500 h-1' />
                <div className='flex-shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold'>
                  2
                </div>
                <div className='flex-1 bg-green-500 h-1' />
                <div className='flex-shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold'>
                  3
                </div>
                <div className='flex-1 bg-gray-300 h-1' />
                <div className='flex-shrink-0 w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold'>
                  4
                </div>
              </div>
              <p className='mt-4 text-sm text-center text-green-600'>
                Order Completed
              </p>
            </div>
          </div>
          <h2 className='text-2xl font-bold text-orange-600 mb-4'>
            Order Items
          </h2>
          <div className='bg-gray-50 rounded-lg p-4'>
            <table className='w-full table-fixed'>
              <thead>
                <tr className='text-left text-gray-600 uppercase text-sm leading-normal'>
                  <th className='py-2 px-4'>Product</th>
                  <th className='py-2 px-4'>Quantity</th>
                  <th className='py-2 px-4'>Unit Price</th>
                  <th className='py-2 px-4 text-right'>Total</th>
                </tr>
              </thead>
              <tbody className='text-gray-800'>
                <tr className='border-t border-gray-200'>
                  <td className='py-2 px-4 font-semibold'>Apples</td>
                  <td className='py-2 px-4'>5 kg</td>
                  <td className='py-2 px-4'>$2.50/kg</td>
                  <td className='py-2 px-4 text-right font-bold'>$12.50</td>
                </tr>
                <tr className='border-t border-gray-200'>
                  <td className='py-2 px-4 font-semibold'>Bananas</td>
                  <td className='py-2 px-4'>2 bunches</td>
                  <td className='py-2 px-4'>$3.00/bunch</td>
                  <td className='py-2 px-4 text-right font-bold'>$6.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='text-right font-bold text-xl mt-6'>
            <p>Subtotal: $18.50</p>
            <p>Shipping: $5.00</p>
            <p className='text-2xl text-orange-700'>Total: $23.50</p>
          </div>
        </div>
        <Link to='/orders'>
          <button
            data-page='orders-list'
            className='change-page-btn mt-8 px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-full hover:bg-gray-300 transition-colors duration-200'
          >
            ← Back to Order List
          </button>
        </Link>
      </div>
    </>
  );
};

export default OrderDetailsPage;
