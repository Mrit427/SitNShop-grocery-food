import React from 'react'
import LightMode from '../../assets/lightMode.png'
import darkMode from '../../assets/darkMode.png'

const DarkMode = () => {

    const [theme,setTheme] = React.useState(
        localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"

    );
    const element = document.documentElement;

    React.useState(()=>{
        if (theme === "dark"){
            element.classList.add("dark");
            localStorage.setItem("theme","dark");}
        else{
            element.classList.remove("dark");
            localStorage.setItem("theme","light");
        }    
    },[theme]);

  return (
    <div className='relative'>
        <img src={LightMode} onClick={()=> setTheme(theme ==="light"? "dark" :"light" )}
         className={`w-12 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 absolute right-0 z-10 ${theme=== "dark"?"opacity-0":"opacity-100"}`}/> 
        
        <img src={darkMode}  onClick={()=> setTheme(theme ==="light"? "dark" :"light" )} 
        className='w-12 cursor-pointer drop-shadow-[1px_1px_1px_rgba(8, 7, 7, 0.1)] transition-all duration-300'/>       
    </div>
  )
}

export default DarkMode