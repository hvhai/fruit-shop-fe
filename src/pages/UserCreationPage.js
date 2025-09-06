const UserCreationPage = () => {
  return (
    <>
      <div id='page-create-user' className='page-content active'>
        <h1 className='text-4xl font-extrabold text-gray-800 mb-8'>
          Create New User
        </h1>
        <div className='bg-white p-8 rounded-2xl shadow-lg border border-gray-200'>
          <form>
            <div className='mb-6'>
              <label
                htmlFor='userName'
                className='block text-gray-700 font-bold mb-2'
              >
                Full Name
              </label>
              <input
                type='text'
                id='userName'
                name='userName'
                className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500'
                placeholder='e.g., John Smith'
              />
            </div>
            <div className='mb-6'>
              <label
                htmlFor='userEmail'
                className='block text-gray-700 font-bold mb-2'
              >
                Email
              </label>
              <input
                type='email'
                id='userEmail'
                name='userEmail'
                className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500'
                placeholder='e.g., john.smith@example.com'
              />
            </div>
            <div className='mb-6'>
              <label
                htmlFor='userRole'
                className='block text-gray-700 font-bold mb-2'
              >
                Role
              </label>
              <select
                id='userRole'
                name='userRole'
                className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500'
              >
                <option value='customer'>Customer</option>
                <option value='admin'>Admin</option>
              </select>
            </div>
            <button
              type='submit'
              className='px-6 py-3 bg-yellow-500 text-white font-bold rounded-full hover:bg-yellow-600 transition-colors duration-200'
            >
              Create User
            </button>
            <button
              type='button'
              data-page='users-list'
              className='change-page-btn ml-4 px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-full hover:bg-gray-300 transition-colors duration-200'
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default UserCreationPage;
