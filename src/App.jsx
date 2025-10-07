// import { useRef, useState } from "react"
// import Increase from "./components/Increase";
// import Decrease from "./components/Decrease";

// const App = () => {
// const ipRef = useRef();
//   const [count, setCount] = useState(0);

//   const handleAdd = () => {
//     setCount(count + Number(ipRef.current.value));
//     ipRef.current.value = ''; 
//   }
//   return (
//     <div>
//       <p>{count}</p>
//       <Increase count={count} setCount={setCount} />
//       <input type="text" className="px-3 py-1" placeholder="Number to add" ref={ipRef}/>
//       <button onClick={handleAdd}>Submit</button>
//       <Decrease count={count} setCount={setCount}/>
//     </div>
//   )
// }

// export default App


import { useRef, useState } from "react";
import Increase from "./components/Increase";
import Decrease from "./components/Decrease";

const App = () => {
  const ipRef = useRef();
  const [count, setCount] = useState(0);
const [valid, setvalid] = useState(true);
  const handleAdd = () => {
    const value = Number(ipRef.current.value);

    if (value <= 0) {
      setvalid(false);
      return;
    }
    setvalid(true);
    setCount(count => count + value);
    ipRef.current.value = "";
  };

  return (
    <div className="w-[400px] mx-auto mt-10 p-6 bg-gray-50 shadow-md rounded-lg text-center">
      <h1 className="text-2xl mb-4 font-bold">Counter App</h1>
      <p className="text-3xl mb-6">{count}</p>

      <div className="flex justify-center items-center gap-2 mb-4">
        <Increase count={count} setCount={setCount} />
        <Decrease count={count} setCount={setCount} />
      </div>

      <div className="flex justify-center items-center gap-2">
        <input
          type="number"
          placeholder="Number to add"
          ref={ipRef}
          className={`px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-300 ${!valid ? "border-red-500" : ""}`}
        />
        <button
          onClick={handleAdd}
          className="bg-amber-400 text-white px-4 py-2 rounded-lg hover:bg-amber-500 transition-colors"
        >
          Add
        </button>
      </div>
      { !valid ? <p className="text-red-500">Enter value above 0</p> : ""}
    </div>
  );
};

export default App;
