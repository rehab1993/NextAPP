import { FaEdit,FaTrash} from 'react-icons/fa'

const CommentItem = () => {
 return (
  <div className="p-4 mb-4 bg-white rounded-lg shadow-md border border-gray-200">
   
    <div className="flex items-center justify-between mb-2">
      <strong className="text-gray-800">Ali</strong>
      <span className="text-sm text-gray-500">1/1/2025</span>
    </div>

    
    <p className="text-gray-700 mb-3">Thanks for this article</p>

   
    <div className="flex justify-end items-center gap-4 text-gray-500">
      <button className="hover:text-blue-600 transition">
        <FaEdit />
      </button>
      <button className="hover:text-red-600 transition">
        <FaTrash />
      </button>
    </div>
  </div>
);

}

export default CommentItem