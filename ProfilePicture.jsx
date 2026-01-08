import { useState } from "react";

function ProfilePicture(){
    const imageUrl='./src/assets/photo.jpg';
    //display Image
    const [showImage,setShowImage] =useState(false);
    const handleClick1 = () => console.log("OUCH!")

    const handleClick2 = () =>  {
        setShowImage(true)
    }
    
    const handleClick3 = (e) => e.target.style.display = "none"

    return(<>
    <img src={imageUrl} width={500} onClick={handleClick1}></img>
    <button onClick={handleClick2}>{showImage 
        ? <img src={imageUrl} alt="Admin" width={500}/> :"Click to Know Admin"}</button>
    <img onClick={(e) => handleClick3(e)} src={imageUrl} width={500}></img>
    </>)
}

export default ProfilePicture;