import { Link } from 'react-router-dom';

const ProductsPage = () => {
  return (
    <div id='page-products-list' className='page-content active'>
      <h1 className='text-4xl font-extrabold text-gray-800 mb-8'>
        Product Management
      </h1>
      <Link to='/products/create'>
        <button
          data-page='create-product'
          className='change-page-btn mb-6 px-6 py-3 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-colors duration-200'
        >
          + Add New Product
        </button>
      </Link>
      <div className='bg-white p-6 rounded-2xl shadow-lg border border-gray-200 overflow-x-auto'>
        <table className='w-full table-auto'>
          <thead>
            <tr className='bg-gray-100 text-left text-gray-600 uppercase text-sm leading-normal'>
              <th className='py-3 px-6'>ID</th>
              <th className='py-3 px-6'>Name</th>
              <th className='py-3 px-6'>Price</th>
              <th className='py-3 px-6'>Quantity</th>
              <th className='py-3 px-6'>Origin</th>
              <th className='py-3 px-6'>Action</th>
            </tr>
          </thead>
          <tbody className='text-gray-600 text-sm font-light'>
            <tr className='border-b border-gray-200 hover:bg-gray-100'>
              <td className='py-3 px-6 font-medium whitespace-nowrap'>#P101</td>
              <td className='py-3 px-6 font-medium whitespace-nowrap'>
                Apples
              </td>
              <td className='py-3 px-6'>$2.50 / kg</td>
              <td className='py-3 px-6'>150 kg</td>
              <td className='py-3 px-6'>Washington, USA</td>
              <td className='py-3 px-6'>
                <Link
                  to='/products/P101'
                  href='#'
                  data-page='product-detail'
                  className='change-page-btn text-blue-500 hover:underline'
                >
                  View Details
                </Link>
              </td>
            </tr>
            <tr className='border-b border-gray-200 hover:bg-gray-100'>
              <td className='py-3 px-6 font-medium whitespace-nowrap'>#P102</td>
              <td className='py-3 px-6 font-medium'>Bananas</td>
              <td className='py-3 px-6'>$3.00 / bunch</td>
              <td className='py-3 px-6'>250 bunches</td>
              <td className='py-3 px-6'>Ecuador</td>
              <td className='py-3 px-6'>
                <a
                  href='#'
                  data-page='product-detail'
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
  );
};
export default ProductsPage;
