//import style from "./Button.module.css" //Module Styling
function Button(){
   /* return(
      <>
        <button className="button">Click Me</button>
        <button className={style.button}>Click Me</button>
      </>
    );*/
    //1st button is External Styling in index.css
    //2nd button is Module Styling where seperate folder 

    //Inline Css Styling
    const styles={
      backgroundColor: "aqua",
      color: "black",
      padding: "15px 20px",
      borderRadius: "5px",
      borderColor:" rgb(0, 0, 0)",
      cursor: "pointer",
    }
    return(
      <button style={styles}>Click Me</button>
    )
}


export default Button;