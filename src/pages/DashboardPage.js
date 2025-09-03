const DashboardPage = () => {
  return (
    <div id='page-dashboard' className='page-content active'>
      <h1 className='text-4xl font-extrabold text-gray-800 mb-8'>Dashboard</h1>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {/* Order Statistics Card */}
        <div className='bg-white p-6 rounded-2xl shadow-lg border border-gray-200'>
          <div className='flex justify-between items-center mb-4'>
            <h2 className='text-xl font-bold text-orange-600'>Order Stats</h2>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-8 w-8 text-orange-400'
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
          </div>
          <p className='text-gray-500 mb-2'>Total Orders</p>
          <p className='text-5xl font-black text-orange-700'>1,245</p>
          <div className='mt-4 bg-gray-200 rounded-full h-2.5'>
            <div className='bg-orange-500 rounded-full h-2.5 w-3/4' />
          </div>
        </div>
        {/* User Statistics Card */}
        <div className='bg-white p-6 rounded-2xl shadow-lg border border-gray-200'>
          <div className='flex justify-between items-center mb-4'>
            <h2 className='text-xl font-bold text-yellow-600'>User Stats</h2>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-8 w-8 text-yellow-400'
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
          </div>
          <p className='text-gray-500 mb-2'>Active Users</p>
          <p className='text-5xl font-black text-yellow-700'>324</p>
          <div className='mt-4 bg-gray-200 rounded-full h-2.5'>
            <div className='bg-yellow-500 rounded-full h-2.5 w-2/3' />
          </div>
        </div>
        {/* Product Statistics Card */}
        <div className='bg-white p-6 rounded-2xl shadow-lg border border-gray-200'>
          <div className='flex justify-between items-center mb-4'>
            <h2 className='text-xl font-bold text-red-600'>Product Stats</h2>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-8 w-8 text-red-400'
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
          </div>
          <p className='text-gray-500 mb-2'>Items in Stock</p>
          <p className='text-5xl font-black text-red-700'>2,500</p>
          <div className='mt-4 bg-gray-200 rounded-full h-2.5'>
            <div className='bg-red-500 rounded-full h-2.5 w-4/5' />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
