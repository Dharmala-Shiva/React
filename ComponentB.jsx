//useContext() = React hook that allows to share values b/w 
//               level of components without passing props through each level

//props drilling = passing props within nested component ex : <ComponentC user={props.user}/>  
//                 this is with props


//Consumer Component
import ComponentC from "./ComponentC";
import { UserContext } from "./ComponentA";
import { useContext } from "react";

function ComponentB(){

    const user = useContext(UserContext);

    return(<div className="box">
        <h1>ComponentB</h1>
        <h2>{`Hello again ${user}`}</h2>
        <ComponentC /> 
    </div>)
}

export default ComponentB;