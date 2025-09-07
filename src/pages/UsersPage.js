import { Link } from 'react-router-dom';

const UsersPage = () => {
  return (
    <div id='page-users-list' className='page-content'>
      <h1 className='text-4xl font-extrabold text-gray-800 mb-8'>
        User Management
      </h1>
      <Link to='/users/create'>
      <button
        data-page='create-user'
        className='change-page-btn mb-6 px-6 py-3 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-colors duration-200'
      >
        + Create New User
      </button>
      </Link>
      <div className='bg-white p-6 rounded-2xl shadow-lg border border-gray-200 overflow-x-auto'>
        <table className='w-full table-auto'>
          <thead>
            <tr className='bg-gray-100 text-left text-gray-600 uppercase text-sm leading-normal'>
              <th className='py-3 px-6'>Name</th>
              <th className='py-3 px-6'>Email</th>
              <th className='py-3 px-6'>Role</th>
              <th className='py-3 px-6'>Action</th>
            </tr>
          </thead>
          <tbody className='text-gray-600 text-sm font-light'>
            <tr className='border-b border-gray-200 hover:bg-gray-100'>
              <td className='py-3 px-6 font-medium whitespace-nowrap'>
                Jane Doe
              </td>
              <td className='py-3 px-6'>jane.doe@example.com</td>
              <td className='py-3 px-6'>
                <span className='bg-blue-200 text-blue-800 py-1 px-3 rounded-full text-xs font-semibold'>
                  Admin
                </span>
              </td>
              <td className='py-3 px-6'>
                <Link
                  to='/users/janedoe'
                  data-page='user-detail'
                  className='change-page-btn text-blue-500 hover:underline'
                >
                  View Details
                </Link>
              </td>
            </tr>
            <tr className='border-b border-gray-200 hover:bg-gray-100'>
              <td className='py-3 px-6 font-medium'>John Smith</td>
              <td className='py-3 px-6'>john.smith@example.com</td>
              <td className='py-3 px-6'>
                <span className='bg-gray-200 text-gray-800 py-1 px-3 rounded-full text-xs font-semibold'>
                  Customer
                </span>
              </td>
              <td className='py-3 px-6'>
                <a
                  href='#'
                  data-page='user-detail'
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
export default UsersPage;
