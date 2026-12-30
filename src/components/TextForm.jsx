import React, {useState} from 'react'

export default function TextForm(props) {
    const handleupClick = ()=>{
        console.log("Uppercase was clicked" + text)
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to uppercase", "success");
    }

     const handleloClick = ()=>{
        console.log("LowerCase was clicked" + text)
        let newText = text.toLowerCase();
        setText(newText)
        props.showAlert("Converted to lowercase", "success");
    }

     const handleclearClick = ()=>{
        setText("")
        props.showAlert("Text clear", "success");
    }

    const handlespacesClick = () => {
    let newText = text.replace(/\s+/g, " ").trim();
    setText(newText);
     props.showAlert("Removed extra space", "success");
   }    

   const handlecopyClick = () => {
    navigator.clipboard.writeText(text);
    setText(newText);
   }    

    const handleOnChange = (event)=>{
        console.log("On change");
        setText(event.target.value);
    }

    const [text, setText] = useState("");

    const btnClass ={
      blue:"btn-primary",
      green:"btn-success",
      red:"btn-danger",
      yellow:"btn-warning"
    };
  return (
    <>
    <div className='container' style={{color:props.mode === "dark" ? "white" : "black"}}>
      <h1>{props.heading}</h1>
      <div className="form-field">
        <textarea className="form-control"  value={text} onChange={handleOnChange} style={{
        backgroundColor: props.mode === "dark"
        ? {
            blue: "#243b5a",
            green: "#244536",
            red: "#542d32",
            yellow: "#51451f"
           }[props.themeColor]
          : {
            blue: "#eaf3ff",
            green: "#eaf8ef",
            red: "#fff0f0",
            yellow: "#fff9e6"
           }[props.themeColor],
           color: props.mode === "dark" ? "white" : "black"
        }} id="myBox" rows="8"></textarea>
      </div>
      <button className={`btn ${btnClass[props.themeColor]} mx-2 my-3`} onClick={handleupClick}>Convert to UpperCase</button>
      <button className={`btn ${btnClass[props.themeColor]} mx-2 my-3`} onClick={handleloClick}>Convert to LowerCase</button>
      <button className={`btn ${btnClass[props.themeColor]} mx-2 my-3`} onClick={handleclearClick}>Clear Text</button>
      <button className={`btn ${btnClass[props.themeColor]} mx-2 my-3`} onClick={handlespacesClick}>Remove extra spaces</button>
      <button className={`btn ${btnClass[props.themeColor]} mx-2 my-3`} onClick={handlecopyClick}>Copy Text</button>
    </div>
    <div className="container my-3" style={{color:props.mode === "dark" ? "white" : "#303030"}}>
      <h1>Your text summary</h1>
      {/* <p> {text.split(" ").length}words, and {text.length} characters</p> */}
      <p>{text.trim() === "" ? 0 : text.trim().split(/\s+/).length}words, and {text.replace(/\s+/g,"").length} characters</p>
      <p>{0.008 * text.split(" ").length} Minutes read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
      
    </div>
    </>
  )
}