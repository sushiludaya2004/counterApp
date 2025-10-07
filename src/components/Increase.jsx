
const Increase = ({ setCount }) => {
  const handleIncrement = () => {
    setCount(count => count + 1);
  };

  return (
    <button
      onClick={handleIncrement}
      className="bg-amber-400 text-white font-semibold px-6 py-2 rounded-lg shadow-md 
                 hover:bg-amber-500 transition-colors duration-200
                 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-300"
    >
      Increment
    </button>
  );
};

export default Increase;
