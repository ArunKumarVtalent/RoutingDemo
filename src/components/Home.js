import { useState } from 'react';

function Home(){
    
    var [a, setA] = useState(0);

    function x(){
        setA(100);
    }


    var [count, setCount] = useState(0);
    var [txtName, setTxtName] = useState("John Doe");

    var increment = () =>{
        setCount(count + 1);
        console.log("Counter: " + count);
    }

    var decrement = () =>{
        setCount(count - 1);
        console.log("Counter: " + count);
    }

    var txt_onchange = (event) =>{
       setTxtName(event.target.value);
        console.log("Name: " + txtName);
    }

    return(
        <div>
            <h2>Home Page</h2>
            <p>Welcome to the Home Page!</p>  
            <div>
                <h3>Counter: {count}</h3>
                <button onClick={increment}>Increment</button>
                <button onClick={decrement}>Decrement</button>
            </div>   
            <div>
                {/* <input type="text" value={txtName} onChange={txt_onchange} /> */}
                <input type="text" value={txtName} onChange={(e)=>setTxtName(e.target.value)} />
                <p>Your name is: {txtName}</p>
            </div>       
        </div>  
    );
}

export default Home;