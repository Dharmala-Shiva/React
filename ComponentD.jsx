//useContext() = React hook that allows to share values b/w 
//               level of components without passing props through each level


//Consumer Component
import {useContext} from "react";
import {UserContext} from "./ComponentA.jsx";

function ComponentD(){

    const user = useContext(UserContext);

    return(<div className="box">
        <h1>ComponentD</h1>
        <h2>{`Bye ${user}`}</h2>
    </div>)
}

export default ComponentD;