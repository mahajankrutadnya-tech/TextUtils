import React, {useState} from 'react'

export default function About(props) {

  let myStyle = {
    color: props.mode === "dark" ? "white" : "black",

    backgroundColor: props.mode === "dark"
    ? {
        blue: "#172b45",
        green: "#19382c",
        red: "#402126",
        yellow: "#3d351b"
      }[props.themeColor]
    : {
        blue: "#eaf3ff",
        green: "#eaf8ef",
        red: "#fff0f0",
        yellow: "#fff9e6"
      }[props.themeColor]
};

   let accordionStyle = {
    "--bs-accordion-bg": myStyle.backgroundColor,
    "--bs-accordion-color": myStyle.color,
    "--bs-accordion-btn-bg": myStyle.backgroundColor,
    "--bs-accordion-btn-color": myStyle.color,
    "--bs-accordion-active-bg": myStyle.backgroundColor,
    "--bs-accordion-active-color": myStyle.color,
    "--bs-accordion-border-color": myStyle.color
};

let arrowStyle = {
    filter: props.mode === "dark" ? "invert(1)" : "invert(0)"
};

    // const [myStyle, setMyStyle]=useState({
    //     color:"black",
    //     backgroundColor : "white",
    //     border: "2px solid white"
    // })

    // const [btntext, setBtnText] = useState("Enable Dark mode")

    // const toggleStyle =()=>{
    //     if(myStyle.color == "black"){
    //         setMyStyle({
    //            color:"white",
    //            backgroundColor : "black" ,
    //            border: "1px solid white"
    //         })
    //         setBtnText("Enable Light mode")
    //     }
    //     else{
    //         setMyStyle({
    //          color:"black",
    //          backgroundColor : "white"
    //         })
    //         setBtnText("Enable Dark mode")
    //     }
    // }
    
  return (
    <div className="container my-3" style={{color:myStyle.color}}>
        <h1 className='my-2'>About Us</h1>
      <div className="accordion" id="accordionExample">

        <div className="accordion-item" style={accordionStyle}>
          <h2 className="accordion-header">
           <button
  className="accordion-button"
  type="button"
  data-bs-toggle="collapse"
  data-bs-target="#collapseOne"
  style={{
    ...myStyle,
    ...accordionStyle,
    "--arrow-filter": props.mode === "dark" ? "invert(1)" : "none"
}}
>
  Accordion Item #1
</button>
          </h2>

          <div id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample">
            <div className="accordion-body"style={accordionStyle}>
              This is the first item's accordion body.
            </div>
          </div>
        </div>

        <div className="accordion-item" style={accordionStyle}>
          <h2 className="accordion-header">
            
            <button
  className="accordion-button collapsed"
  type="button"
  data-bs-toggle="collapse"
  data-bs-target="#collapseTwo"
 style={{
    ...myStyle,
    ...accordionStyle,
    "--arrow-filter": props.mode === "dark" ? "invert(1)" : "none"
}}
>
  Accordion Item #2
</button>
          </h2>

          <div id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample">
            <div className="accordion-body"style={accordionStyle}>
              This is the second item's accordion body.
            </div>
          </div>
        </div>

        <div className="accordion-item" style={accordionStyle}>
          <h2 className="accordion-header">
           <button
  className="accordion-button collapsed"
  type="button"
  data-bs-toggle="collapse"
  data-bs-target="#collapseThree"
 style={{
    ...myStyle,
    ...accordionStyle,
    "--arrow-filter": props.mode === "dark" ? "invert(1)" : "none"
}}
>
  Accordion Item #3
</button>
          </h2>

          <div id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample">
            <div className="accordion-body"style={accordionStyle}>
              This is the third item's accordion body.
            </div>
          </div>
        </div>

      </div>
      {/* <div className="container">
       <button onClick={toggleStyle} type="button" className="btn btn-primary my-3">{btntext}</button>
      </div> */}
      
    </div>
  )
}