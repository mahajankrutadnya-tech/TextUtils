import { useState, useEffect} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import TextForm from './components/TextForm'
import Alert from './components/Alert'
//import About from './components/About'
// import{
//   BrowserRouter,
//   Routes,
//   Route,
// }from "react-router-dom";

function App() {
  const [mode, setMode] = useState("light");
  const [alert, setAlert] = useState(null);

  const showAlert =(message, type) =>{
    setAlert({
      msg :message,
      type:type
    })
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  }

  const [themeColor, setThemeColor] = useState("blue");

  useEffect(()=>{
    const colors ={
      blue:"#eaf3ff",
      green:"#eaf8ef",
      red:"#fff0f0",
      yellow:"#fff9e6"
    };

    const darkColors ={
      blue:"#172b45",
      green:"#19382c",
      red:"#402126",
      yellow:"#3d351b"
    };

    document.body.style.backgroundColor = mode ==="dark" ? darkColors[themeColor]: colors[themeColor];

  },[mode, themeColor]);

  const toggleMode = () => {
    if(mode=== "light"){
      setMode("dark");
      document.body.style.backgroundColor="#303030";
      showAlert("Dark mode has been enabled","success");
    }
    else{
      setMode("light");
      document.body.style.backgroundColor="white";
      showAlert("Light mode has been enabled","success");
    }
    
  }

  return (
  <>
    <Navbar
      title="TextUtils"
      about="About"
      mode={mode}
      toggleMode={toggleMode}
      setThemeColor={setThemeColor}
      themeColor={themeColor}
    />

    <Alert alert={alert} />

    <div className="container my-3">
      <TextForm
        showAlert={showAlert}
        heading="Enter the text to analyze"
        mode={mode}
        themeColor={themeColor}
      />
    </div>

    {/* Router code temporarily commented out

    <BrowserRouter>
      <Navbar
        title="TextUtils"
        about="About"
        mode={mode}
        toggleMode={toggleMode}
        setThemeColor={setThemeColor}
        themeColor={themeColor}
      />

      <Alert alert={alert} />

      <div className="container my-3">
        <Routes>
          <Route
            path="/about"
            element={<About mode={mode} themeColor={themeColor} />}
          />

          <Route
            path="/"
            element={
              <TextForm
                showAlert={showAlert}
                heading="Enter the text to analyze"
                mode={mode}
                themeColor={themeColor}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>

    */}

  </>
);
}

export default App
