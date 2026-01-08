function ButtonClick(){

    const handleClick1 = (e) => e.target.textContent="OUCH!";
    let name="Shiva"
    let count=0;
    const handleClick2 = (name) => {
        if(count<3){
            count++;
            console.log(`${name} you clicked me ${count} times`);
        }
        else
            console.log(`${name} stop Clicking Me`)
    }
   //click Events are onClick,onDoubleClick
    return(
        <button onDoubleClick={(e) => handleClick2(name)}>Click Me</button>
    )
    //In click event when function passed with parameter it's automiticaly invole without clicking Button
    //to Avoid this we use "() => " this make to invoke only when button clicked/called or an onClick event happens. 
}

export default ButtonClick;