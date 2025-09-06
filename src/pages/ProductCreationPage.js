const ProductCreationPage = () => {
  return (
    <>
      <div id='page-create-product' className='page-content active'>
        <h1 className='text-4xl font-extrabold text-gray-800 mb-8'>
          Add New Product
        </h1>
        <div className='bg-white p-8 rounded-2xl shadow-lg border border-gray-200'>
          <form>
            <div className='mb-6'>
              <label
                htmlFor='productName'
                className='block text-gray-700 font-bold mb-2'
              >
                Product Name
              </label>
              <input
                type='text'
                id='productName'
                name='productName'
                className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500'
                placeholder='e.g., Mangoes'
              />
            </div>
            <div className='mb-6'>
              <label
                htmlFor='productPrice'
                className='block text-gray-700 font-bold mb-2'
              >
                Price
              </label>
              <input
                type='text'
                id='productPrice'
                name='productPrice'
                className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500'
                placeholder='e.g., $1.50 / kg'
              />
            </div>
            <div className='mb-6'>
              <label
                htmlFor='productOrigin'
                className='block text-gray-700 font-bold mb-2'
              >
                Origin
              </label>
              <input
                type='text'
                id='productOrigin'
                name='productOrigin'
                className='w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500'
                placeholder='e.g., Mexico'
              />
            </div>
            <button
              type='submit'
              className='px-6 py-3 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-colors duration-200'
            >
              Add Product
            </button>
            <button
              type='button'
              data-page='products-list'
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

export default ProductCreationPage;
