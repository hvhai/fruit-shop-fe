import { Link } from 'react-router-dom';

const ProductDetailsPage = () => {
  return (
    <>
      <div id='page-product-detail' className='page-content active'>
        <h1 className='text-4xl font-extrabold text-gray-800 mb-8'>
          Product Details: <span id='productDetailName' />
        </h1>
        <div className='bg-white p-8 rounded-2xl shadow-lg border border-gray-200'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-8'>
            <div>
              <h2 className='text-2xl font-bold text-red-600 mb-4'>
                General Information
              </h2>
              <p className='mb-2'>
                <span className='font-semibold'>ID:</span>{' '}
                <span id='productDetailId' />
              </p>
              <p className='mb-2'>
                <span className='font-semibold'>Price:</span>{' '}
                <span id='productDetailPrice' />
              </p>
              <p className='mb-2'>
                <span className='font-semibold'>Current Quantity:</span>{' '}
                <span id='productDetailQuantity' />
              </p>
              <p className='mb-2'>
                <span className='font-semibold'>Origin:</span>{' '}
                <span id='productDetailOrigin' />
              </p>
            </div>
            <div>
              <h2 className='text-2xl font-bold text-red-600 mb-4'>
                Add New Import
              </h2>
              <form id='importForm'>
                <div className='mb-4'>
                  <label
                    htmlFor='importDate'
                    className='block text-gray-700 font-bold mb-2'
                  >
                    Import Date
                  </label>
                  <input
                    type='date'
                    id='importDate'
                    name='importDate'
                    className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500'
                  />
                </div>
                <div className='mb-4'>
                  <label
                    htmlFor='importQuantity'
                    className='block text-gray-700 font-bold mb-2'
                  >
                    Quantity
                  </label>
                  <input
                    type='number'
                    id='importQuantity'
                    name='importQuantity'
                    min={1}
                    className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500'
                  />
                </div>
                <button
                  type='submit'
                  className='w-full px-6 py-3 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-colors duration-200'
                >
                  Add Import
                </button>
              </form>
            </div>
          </div>
          <h2 className='text-2xl font-bold text-red-600 mb-4'>
            Import History
          </h2>
          <div className='bg-gray-50 rounded-lg p-4'>
            <table className='w-full table-fixed'>
              <thead>
                <tr className='text-left text-gray-600 uppercase text-sm leading-normal'>
                  <th className='py-2 px-4'>Import ID</th>
                  <th className='py-2 px-4'>Date</th>
                  <th className='py-2 px-4'>Quantity</th>
                </tr>
              </thead>
              <tbody id='importHistoryTableBody' className='text-gray-800'>
                {/* Import data will be dynamically added here */}
              </tbody>
            </table>
          </div>
          <Link to='/products'>
            <button
              data-page='products-list'
              className='change-page-btn mt-8 px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-full hover:bg-gray-300 transition-colors duration-200'
            >
              ← Back to Product List
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default ProductDetailsPage;
