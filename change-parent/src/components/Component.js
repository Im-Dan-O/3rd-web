import { MyContext } from "../utills/Context"
import { useContext, useState } from "react"
import './Component.css'

export const HomeComponent = () => {
    return (
        <div className="container">
        <HeaderComponent/>
        <MainComponent/>
        <FooterComponent/>
        </div>
    )
}

const HeaderComponent = () => {
    const {darkMode, setDarkMode} = useContext(MyContext)
    const handleToggle = () => {
        setDarkMode(true)
    }
    const theme = {
        backgroundColor : darkMode? "black" : "white",
        color : darkMode? "white" : "black",
    }
    return (
    <div className="header common" style={theme}>
    <div>헤더</div>
    {darkMode ? (<button onClick={handleToggle}>LightMode</button>) : (<button onClick={handleToggle}>DarkMode</button>)}

    </div>
    )
}

const MainComponent= () => {
    const {darkMode, setDarkMode} = useContext()
    const theme = {
        backgroundColor : darkMode? "black" : "white",
        color : darkMode? "white" : "black",
    }
    return <div className="main common" style={theme}>메인</div>
}

const FooterComponent = () => {
    const theme = {
        backgroundColor : darkMode? "black" : "white",
        color : darkMode? "white" : "black",
    }
    return <div className="footer common" style={theme}>푸터</div>
}

export default HomeComponent