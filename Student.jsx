//propTypes : a mechanism that ensures the passed value is correct data type or not
//            age:propTypes.number

import PropTypes from "prop-types"

function Student(props){
    return(
        <div className="student">
            <p>Name : {props.name ?? "Guest"}</p> 
            <p>Age : {props.age ?? 0}</p>
            <p>Student : {props.isStudent ? "Yes" :"No"}</p>
        </div>
    );
    //other way of defaultProps 
    /*if Name is undefined "Guest" is displayed
      if Age is undefined "0" is displayed
      if Student is undefined "No" is displayed
    */
}

//validating given Data using propTypes 
Student.propTypes={
    name:PropTypes.string,
    age:PropTypes.number,
    isStudent:PropTypes.bool,
};

//default props,In React 18+, defaultProps do not always work for functional components,
// React is gradually phasing out defaultProps for functional components.
Student.defaultProps={
    name:"Guest",
    age:0,
    isStudent:false,
};

export default Student;