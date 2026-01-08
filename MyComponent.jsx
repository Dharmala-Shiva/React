//react hooks
/*import { useState } from "react";
function MyComponent(props){
    const[name,setName] = useState("Guest");
    const[age,setAge] = useState(0);
    const[isEmployed,setIsEmployed] = useState(false);

    const updateName = (e) => {
        //setName(props.name) //can use without props ex : setName("Dharmala Shiva")
        setName(e.target.value);
    }

    const updateAge = () => {
        setAge(age => age+1)
    }

    const toggleEmployed = () => {
        setIsEmployed(!isEmployed)
    }

    return(
    <div>
        <input type="text" placeholder="Enter Name" value={name} onChange={updateName}/><br/>
        <p>Name : {name}</p>
        <button onClick={(e) => updateName(e)}>Set Name</button>
        <p>Age : {age}</p>
        <p>Eligible : {age < 18 ? "Not Eligible" : "Eligible"}</p>
        <button onClick={updateAge}>Set Age</button>
        <p>isEmployed : {isEmployed ? "Yes" : "No"}</p>
        <button onClick={toggleEmployed}>Set Employment</button>
    </div>
    )
}
*/


//update object in state
/*import { useState } from "react";

function MyComponent(){

    const [car,setCar] = useState({year : 2024,make : "Ford" ,model : "Mustang"});

    function handleYearChange(event){
        //setCar({year : 2025}); 
        //when we update the car year then its remove the previous details 
        //to overcome it "spread opeartor(...)" is used.

        //"spreat opeartor" follow the previous state.
        setCar({...car,year : 2025}) //its = setCar({year : 2024,make : "Ford",mode : "Mustang",Year : 2025})
        //in js dulpicates are not allowed and consider later/last value (ex .Year = 2025) instead of previous year

        setCar(c => ({...c,year : event.target.value})) //updater function
        //for above statement parenthesis is used after arrow becoz,
        // "=>" returns object without parenthesis"()" js thinks "{}" is a function block instead of object 
        
    }

    function handleMakeChange(event){
        setCar(c => ({...c,make : event.target.value}));
    }

    function handleModelChange(event){
        setCar(c => ({...c,model : event.target.value}));
    }

    return(
        <div>
            <p>Your favourite car is : {car.year} {car.make} {car.model}</p>
            <input type="number" value={car.year} onChange={handleYearChange}/>
            <input type="text" value={car.make} onChange={handleMakeChange}/>
            <input type="text" value={car.model} onChange={handleModelChange}/>
        </div>
    )
}*/


/*import {useState} from "react";
 
function MyComponent(){

    const[foods,setFoods] = useState(["Apple","Orange","Banana"]);

    function handleAddFood(){
        const newFood = document.getElementById("foodInput").value;
        document.getElementById("foodInput").value="" //reset the foodInput to take new Input
        setFoods(f => [...f,newFood]) //use "spread Operator(...foods)" to get previous Values
    }

    function handleRemoveFood(index){
        //filter() method is commonly used on arrays (especially for rendering lists) 
        //to return a new array containing only elements that meet a specific condition.
        setFoods(foods.filter((_,i) => i!==index));
        //"_" is placeholder for current element, "i" is current index of Array,
        //"i!==index" removes the element from Array,Only keep items whose index is not equal to the one you want to remove
    }

    return(<div>
        <h1>Food Items</h1>
        <ul>
            {foods.map((food,index)=> <li Key={index} onClick={() => handleRemoveFood(index)}>
                {food}</li>
            )}
        </ul>
        <input type="text" id="foodInput" placeholder="Enter Food Item"/>
        <button onClick={handleAddFood}>Add Food</button>
    </div>)
}*/


//update Array of Object in state
/*import {useState} from "react";

function MyComponent(){

    const [cars,setCars] = useState([]);
    const [carYear,setCarYear] = useState(new Date().getFullYear());
    const [carMake,setCarMake] = useState("");
    const [carModel,setCarModel] = useState("");

    function handleAddCar(){
        const newCar = {year : carYear, make : carMake, model : carModel};
        setCars(c => [...c, newCar]);
        setCarYear(new Date().getFullYear());
        setCarMake("");
        setCarModel("");
    }

    function handleRemoveCar(index){
        setCars(cars.filter((_,i) => i!==index));
    }

    function handleMakeChange(event){
        setCarMake(event.target.value);
    }

    function handleModelChange(event){
        setCarModel(event.target.value)
    }

    function handleYearChange(event){
        setCarYear(event.target.value);
    }

    return(<div>
        <h1>List Of Cars</h1>
        <ul>
             {cars.map((car,index) => <li Key={index} onClick={() => handleRemoveCar(index)}>
                {car.year} {car.make} {car.model}
                </li>)}
        </ul>
        <input type="number" value={carYear} onChange={handleYearChange}/><br/>
        <input type="text" value={carMake} onChange={handleMakeChange} placeholder="Enter Car Make"/><br/>
        <input type="text" value={carModel} onChange={handleModelChange} placeholder="Enter Car Model"/><br/><br/>
        <button onClick={handleAddCar}>Add Car</button>
    </div>)
}*/


//useEffect() = React hook tells react DO SOME CODE WHEN (pick one):
//              This component re-renders
//              This component mount
//              The state of Value

//useEffect(function,[dependencies])

// 1. useEffect(() => {})           //Runs after every re-render - update every time 
// 2. useEffect(() => {},[])        //Runs only on mount - update only once
// 3. useEffect(() => {},[value])   //Runs on mount + when value changes - similar to 1

// USES
// #1. Event Listeners
// #2. DOM manipulation
// #3. Subscription (real-time update)
// #4. Fetching data from API
// #5. Clean up when a Component unmounts

/*import { useState,useEffect} from "react";

function MyComponent(){

    const [count,setCount] = useState(0);
    const [color,setColor] = useState("green");

    //only changes count not color
    //useEffect(() => {   
   //     document.title = `Count : ${count} ${color}`;
   // },[count]); 

    useEffect(() => {   
        document.title = `Count : ${count} ${color}`;
    },[count,color]); //both count and color changes

    function addCount(){
        setCount(c => c + 1);
    }

    function subtractCount(){
        setCount(c => c - 1);
    }

    function changeColor(){
        setColor(c => c === "green" ? "red" : "green")
    }

    return(<div>
        <p style={{color :color}}>Count : {count}</p>
        <button onClick={addCount}>Add</button>
        <button onClick={subtractCount}>Subtract</button>
        <button onClick={changeColor}>Change Color</button>
    </div>)
}
*/


//useEffect(function,[dependencies])

import {useState,useEffect} from "react";

function MyComponent(){

    const [width,setWidth] = useState(window.innerWidth);
    const [height,setHeight] = useState(window.innerHeight);

    //adding an resize event to handleResize method,but without useEffect when window resizes always the event executes.
    //window.addEventListener("resize",handleResize); 
    //console.log("EVENT LISTENER ADDED");

    //Using useEffect() to avoid to execute eventListener every time
    useEffect(() => {
        window.addEventListener("resize",handleResize); 
        console.log("EVENT LISTENER ADDED");
    },[]);
    function handleResize(){
        setWidth(window.innerWidth);
        setHeight(window.innerHeight); //with only handleResize it doesn't update height/Width, 
                                       //we need to implement "useEffect(windowListener)" for handleResize() method. 
    }

    return(<div>
        <p>Window Width : {width}px</p>
        <p>Window Height : {height}px</p>
    </div>)
}

export default MyComponent;