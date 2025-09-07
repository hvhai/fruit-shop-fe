import { Link } from 'react-router-dom';

const UserDetaisPage = () => {
  return (
    <>
      <div id='page-user-detail' className='page-content active'>
        <h1 className='text-4xl font-extrabold text-gray-800 mb-8'>
          User Details
        </h1>
        <div className='bg-white p-8 rounded-2xl shadow-lg border border-gray-200'>
          <h2 className='text-2xl font-bold text-yellow-600 mb-4'>Jane Doe</h2>
          <p className='mb-2'>
            <span className='font-semibold'>Email:</span> jane.doe@example.com
          </p>
          <p className='mb-2'>
            <span className='font-semibold'>Role:</span> Admin
          </p>
          <Link to='/users'>
            <button
              data-page='users-list'
              className='change-page-btn mt-8 px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-full hover:bg-gray-300 transition-colors duration-200'
            >
              ← Back to User List
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default UserDetaisPage;
