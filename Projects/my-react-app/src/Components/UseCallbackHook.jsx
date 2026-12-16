import { useCallback,useState,memo } from "react";

function Child({handleClick}){
    console.log("Child rendered");

    return (
      <div>
        <h2>Child Component</h2>

        <button onClick={handleClick}>
            Child Button
        </button>
      </div>
    );
}

const MemoChild=memo(Child);

function UseCallbackHook(){
    const [count,setCount]=useState(0);

    const handleClick=useCallback(()=>{
        console.log("Hello from child");
    },[])


return (
    <div>
        <h1>Parent Component</h1>
        <h2>Count:{count}</h2>
        <button onClick={()=>setCount(count+1)}>
            Increase Count
        </button>

        <MemoChild handleClick={handleClick}/>
    </div>
    
);
}
export default UseCallbackHook