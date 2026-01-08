//updater function : A Function passed as an argument to setState() usually
//                   ex.setYear(arrow function) --> setYear(year => year + 1)
//                   Allow for safe updates based on previous state,
//                   because when a function calls a function with multiple updates(ex-setCount(count+1) 3times),
//                   it(set function) doesn't consider previous state/update which means it updates only one once,
//                   to overcome this problem updater function is used.
//                   Used with multiple state updates and asynchronous function.
//                   Good practive to use updater function

import { useState } from "react";

function Counter(){
    const[count,setCount] = useState(0);
    const increment = () => {
        //Uses the CURRENT state to calculate the NEXT state
        //set functions do not trigger an update
        //React batches together state updates for performance reasons ex - let count = 0
        setCount(count+1); //(0+1)
        setCount(count+1); //(0+1)
        setCount(count+1); //(0+1) 
        //shouldn't update count which is similar to refresh button in web browser 
        //Next state becomes the CURRENT state after an update
    }
    
    const decrement = () => {
        setCount(count-1);
    }

    const reset = () => {
        setCount(0);
    }

    /* return(
        <div className="counter-container">
            <p className="count-display">count : {count}</p>
            <button className="Increment" onClick={increment}>Increment</button>
            <button className="Decrement" onClick={decrement}>Decrement</button>
            <button className="Reset" onClick={reset}>Reset</button>
        </div>
    );*/


//*** Using Updater function ***

    //By convention,its common to name pending state argument for first letter of the state variable like 'c' for 'count'.
        //takes pending(updated) state to calculate NEXT state not CURRENT state 
        //React puts updater function in a Queue
        //During the next render, it will call them in a same order 

    const incrementUpdater = () => {
        setCount(c=> c + 1); 
        setCount(c=> c + 1); 
        setCount(c=> c + 1); 
    }

    const decrementUpdater = () => {
        setCount(c=> c - 1); 
        setCount(c=> c - 1); 
        setCount(c=> c - 1); 
    }

    const resetUpdater = () => {
        setCount(c=> 0); 
    }

    return(
        <div className="counter-container">
            <p className="count-display">count : {count}</p>
            <button className="Increment" onClick={incrementUpdater}>Increment</button>
            <button className="Decrement" onClick={decrementUpdater}>Decrement</button>
            <button className="Reset" onClick={resetUpdater}>Reset</button>
        </div>
    );
}

export default Counter;