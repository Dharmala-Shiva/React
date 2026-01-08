import Header from "./Header.jsx"
import Footer from "./Footer.jsx"
import Food from "./Food.jsx";
import Card from "./Card.jsx"
import "./style.css" //imported to style image in Card
//Styling React Components
//1.External
//2.Module
//3.Inline

//import Button from "./Button.jsx"; //External {styling is Written in index.css}
//import MyComponent from "./MyComponent.jsx";

/*function App() {
  return(
    <Button></Button>
  );
}*/

//props : read-only properties that are shared between properties.
//        A parent component is shared with child component.
//        <component key=value />


/*import Student from "./Student.jsx";
function App() {
  return(
    <>
        <Student name="Dharmala Shiva" age={22} isStudent={true}/>
        <Student name="Hari" age={20} isStudent={false}/>
        <Student name="Ravi" age="35" isStudent={false}/> 
        <Student name="Naresh"/>
        <Student/>
    </>
  );
  //at student name=Ravi age it should number even though age is string 
  // it shouldn't show error but it show warning in console. 
}*/

//conditional rendering : showing or hiding elements based on a certain condition.
/*import UserGreeting from "./UserGreeting";
function App() {
  return(
    <>
        <UserGreeting isLoggedIn={true} username="Dharmala Shiva"/>
        <UserGreeting isLoggedIn={false} username="Dharmala Shiva"/>
        <UserGreeting isLoggedIn={true}/>
        <UserGreeting/>
    </>
  );
}*/

//rendering List
/*import List from "./List.jsx";

function App(){
  //rendering List from App.jsx
  const fruits=[{id:1,name:"Orange",calories:97},
                {id:2,name:"Banana",calories:110},
                {id:3,name:"Watermelon",calories:50},
                {id:4,name:"Pineapple",calories:86},
                 {id:5,name:"Apple",calories:73}]
  const vegetables = [
  { id: 1, name: "Carrot", calories: 41 },
  { id: 2, name: "Broccoli", calories: 34 },
  { id: 3, name: "Spinach", calories: 23 },
  { id: 4, name: "Potato", calories: 77 },
  { id: 5, name: "Cauliflower", calories: 25 }
];
  const car=[];
  const bike=[];
  return(
    <>
      {fruits.length>0 ? <List items={fruits} category="Fruits"/> : null}
      {vegetables.length>0 ? <List items={vegetables} category="Vegetables"/> : null}
      {car.length>0 ? <List items={car} category="Cars"/> : null}
      <List items={bike} category="Bikes"/>
    </>
  )
  //List rendered only when list is Not Empty if list is empty is doesn't displayed Ex-car list
}
*/

//clickEvent : An intercation when an user clicks on a specific element
//             we can respond to clicks by passing a call back to the onClick event handler

/*import ButtonClick from "./ButtonClickEvent.jsx";
import ProfilePicture from "./ProfilePicture.jsx";
function App(){
  return(
    <>
      <ButtonClick/>
      <ProfilePicture/>
    </>
  );
}
*/

//React-hook : Special function that allows functional components to use React Features
//              without writing class components(React v16). if a function has "use" it probably a react hooks
//             (useState,useEffect,useContext,useReducer,useCallback ...)

//useState() {widely used} : store data that can be change overtime,automaticaly re-render the UI when data changes
//                           [name,setName];

/*import MyComponent from "./MyComponent.jsx";
function App(){
    return(
    <>
      <MyComponent/>
    </>
    );
}*/

//Counter
/*import Counter from "./Counter.jsx";
function App(){
    return(
    <>
        <Counter/>
    </>
    );
}*/

//onChange = event handler used primarily with form elements
//           ex : <input>.<textarea>,<select>,<radio>
//           Triggers every function every time the value of input changes
/*import OnChange from "./OnChange.jsx"

function App(){
  return(
    <>
      <OnChange/>
    </>
  );
}*/

//ColorPicker
/*import ColorPicker from "./ColorPicker.jsx";
function App(){
  return(
    <>
      <ColorPicker/>
    </>
  );
}*/

//Updater function
/*import Counter from "./Counter.jsx";
function App(){
  return(
    <>
      <Counter/>
    </>
  );
}*/

//update object in state
/*import MyComponent from "./MyComponent.jsx";
function App(){
  return(
    <>
      <MyComponent/>
    </>
  );
}*/

//Update state of an Array
/*import MyComponent from "./MyComponent.jsx";
function App(){
  return(
    <>
      <MyComponent/>
    </>
  );
}*/

//update Array of Object in state

/*import MyComponent from "./MyComponent.jsx";
function App(){
  return(
    <>
      <MyComponent/>
    </>
  );
}*/

//to-do-list
/*import ToDoList from "./ToDoList.jsx";
function App(){
  return(
    <>
      <ToDoList/>
    </>
  );
}*/


// useEffect() 
/*import MyComponent from "./MyComponent.jsx";
function App(){
  return(
    <>
      <MyComponent/>
    </>
  );
}*/


//DigitalClock
/*import DigtalClock from "./DigitalLock.jsx";
function App(){
  return(
    <>
      <DigtalClock/>
    </>
  );
}*/


//useContext()
/*import ComponentA from "./ComponentA.jsx";
function App(){
  return(
    <>
      <ComponentA/>
    </>
  );
}*/


//StopWatch
import StopWatch from "./StopWatch.jsx";
function App(){
  return(
    <>
      <StopWatch/>
    </>
  );
}


export default App;
