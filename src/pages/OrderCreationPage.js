const OrderCreationPage = () => {
  return (
    <>
      <div id='page-create-order' className='page-content active'>
        <h1 className='text-4xl font-extrabold text-gray-800 mb-8'>
          Create New Order
        </h1>
        <div className='bg-white p-8 rounded-2xl shadow-lg border border-gray-200'>
          <form id='createOrderForm'>
            <div className='mb-6'>
              <label
                htmlFor='customerName'
                className='block text-gray-700 font-bold mb-2'
              >
                Customer Name
              </label>
              <input
                type='text'
                id='customerName'
                name='customerName'
                className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500'
                placeholder='e.g., Jane Doe'
              />
            </div>
            <h2 className='text-2xl font-bold text-green-600 mb-4'>
              Add Products
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-6'>
              <div>
                <label
                  htmlFor='productSelect'
                  className='block text-gray-700 font-bold mb-2'
                >
                  Product
                </label>
                <select
                  id='productSelect'
                  className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500'
                />
              </div>
              <div>
                <label
                  htmlFor='quantityInput'
                  className='block text-gray-700 font-bold mb-2'
                >
                  Quantity
                </label>
                <input
                  type='number'
                  id='quantityInput'
                  defaultValue={1}
                  min={1}
                  className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500'
                />
              </div>
              <div className='flex items-end'>
                <button
                  type='button'
                  id='addProductBtn'
                  className='w-full px-6 py-3 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-colors duration-200'
                >
                  Add Product
                </button>
              </div>
            </div>
            <h2 className='text-2xl font-bold text-orange-600 mb-4'>
              Order Summary
            </h2>
            <div id='orderItemsList' className='space-y-3 mb-8'>
              {/* Order items will be dynamically added here */}
            </div>
            <div className='text-right font-bold text-xl'>
              <p>
                Total: <span id='totalPrice'>$0.00</span>
              </p>
            </div>
            <div className='mt-8'>
              <button
                type='submit'
                className='px-6 py-3 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-colors duration-200'
              >
                Submit Order
              </button>
              <button
                type='button'
                data-page='orders-list'
                className='change-page-btn ml-4 px-6 py-3 bg-gray-200 text-gray-700 font-bold rounded-full hover:bg-gray-300 transition-colors duration-200'
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default OrderCreationPage;
