//useContext() = React hook that allows to share values b/w 
//               level of components without passing props through each level


//Consumer Component
import ComponentD from "./ComponentD";
import { UserContext } from "./ComponentA";
import { useContext } from "react";

function ComponentC(){

    const user = useContext(UserContext);

    return(<div className="box">
        <h1>ComponentC</h1>
        <h2>{`Hello again ${user}`}</h2>
        <ComponentD/>
    </div>)
}

export default ComponentC;