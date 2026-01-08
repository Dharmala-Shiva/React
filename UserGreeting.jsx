import propTypes from "prop-types";
function UserGreeting(props){
    //we can store message in variable as follows
    const welcomeMessage=<h2 className="welcome-message">welcome {props.username ?? "Guest"} </h2>
    if(props.isLoggedIn){
        return(welcomeMessage)
    }
    else{
        return(<h2 className="login-message">Please Log in to continue</h2>)
    }
   //Using ternary
   //return(props.isLoggedIn ? <h2>Welcome {props.username}</h2> : <h2>Please Log in to Continue</h2>);
}

UserGreeting.propTypes={
    isLoggedIn:propTypes.bool,
    username:propTypes.string,
};

UserGreeting.defaultProps={
    isLoggedIn : false,
    username:"Guest",
};

export default UserGreeting