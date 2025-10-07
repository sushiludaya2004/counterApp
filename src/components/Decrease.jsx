const Decrease = ({ count, setCount }) => {
  const handleDecrement = () => {
    setCount(count => count - 1);
  };

  return (
    <button
      onClick={handleDecrement}
      disabled={count <= 0}
      className={`px-6 py-2 rounded-lg font-semibold text-white shadow-md
        transition-all duration-200
        ${count <= 0 
          ? "bg-gray-500 cursor-not-allowed opacity-70" 
          : "bg-amber-400 hover:bg-amber-500 active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-300"
        }`}
    >
      Decrement
    </button>
  );
};

export default Decrease;
