//useContext() = React hook that allows to share values b/w 
//               level of components without passing props through each level

//without props
//PROVIDER COMPONENT
//1. import {createContext} from "react";
//2. export const MyContext  = createContext();
//3. <MyContext.Provider value={value}>
//     <child/>
//   </MyContext.Provider>

//CONSUMER COMPONENTS
//1. import {useContext} from "react"
//   import {MyContext} from "./ComponentA"
//2. const value = useContext(MyContext)

//Provider Component
import ComponentB from "./ComponentB.jsx";
import { useState , createContext } from "react";

export const UserContext = createContext();

function ComponentA(){

    const[user,setUser] = useState("Shiva");

    //"".Provider" is used to supply a value to all child components using the Context API.
    return(<div className="box">
        <h1>ComponentA</h1>
        <h2>{`Hello ${user}`}</h2>
        <UserContext.Provider value={user}>
            <ComponentB />
        </UserContext.Provider>
    </div>)
}

export default ComponentA;