const Task = ({ id, text, onRemove }) => {
  return (
    <li className="flex items-center justify-between p-2 mb-2 bg-white rounded-lg shadow-md">
      <span className="text-lg font-medium text-gray-800">{text}</span>
      <button
        onClick={() => onRemove(id)}
        className="cursor-pointer ml-4 text-red-500 hover:text-red-700 transition-colors duration-200"
      >
        ❌
      </button>
    </li>
  );
};

export default Task;
