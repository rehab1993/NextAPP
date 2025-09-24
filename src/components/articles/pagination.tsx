
const pages = [1, 2, 3, 4, 5, 6]; 

const Pagination = () => {
  return (
    <div className="flex items-center justify-center gap-2 mt-2 mb-10">
        <div className='border border-gray-700 cursor-pointer'>Prev</div>
        
      {pages.map((page) => (
        <div
          key={page}
          className="border border-gray-700 px-3 py-1 rounded cursor-pointer hover:bg-gray-200 transition"
        >
          {page}
        </div>
      ))}
       <div className='border border-gray-700 cursor-pointer'>Next</div>
    </div>
  );
};

export default Pagination;
