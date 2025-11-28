import React, { useState,useRef } from "react";

const data = [
  {
    id: "1",
    title: "You Should go to gym",
    content:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia eaque quos architecto error asperiores accusamus id ratione perspiciatis eos",
  },
  {
    id: "2",
    title: "Follow Coding Addict",
    content:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia eaque quos architecto error asperiores accusamus id ratione perspiciatis eos",
  },
  {
    id: "3",
    title: "Start Studying",
    content:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia eaque quos architecto error asperiores accusamus id ratione perspiciatis eos",
  },
];

const Accordian = () => {
  const [activeHeader, setActiveHeader] = useState([]);
  const [checkBox,setCheckbox] = useState([])
  const [btnDisable,setBtnDisable] = useState(true)

  const checkboxRef = useRef([])

  function handleClick(e) {
    const id = e.target.dataset.header;
    if (activeHeader.includes(id)) {
      const filterHeader = activeHeader.filter((i) => i !== id);
      setActiveHeader(filterHeader);
    } else {
      setActiveHeader([...activeHeader, id]);
    }
  }
//   console.log(activeHeader)
  function hanldeCheckBox(e){
    // console.log(e)
    const id = e.target.dataset.checkbox;
    if (checkboxRef.current.includes(id)) {
        console.log('here')
        checkboxRef.current = checkboxRef.current.filter((i) => i !== id);
      } else {
        checkboxRef.current.push(id)
      }
    if(checkboxRef.current.length === data.length){
        setBtnDisable(false)
    }else{
        setBtnDisable(true)
    }
  }
  return (
    <div style={{margin: "100px" }}>
      <div onClick={handleClick}>
        {data.map((item) => {
          return (
            <div key={item.id} style={{ maxWidth: "600px", margin: "10px"}}>
            
              <h3
                data-header={item.id}
                style={{
                  backgroundColor: "lightgray",
                  padding: "5px",
                  margin: "1px",
                  display: "flex",
                  justifyContent: "space-evenly",
                }}
              >
                <input type="checkbox" name="input" onChange={hanldeCheckBox} data-checkbox = {item.id}/>
                {item.title} <span style={{ marginRight: "auto" }}>⇓</span>
              </h3>
              <span
                style={{
                  display: activeHeader.includes(item.id) ? "none" : "block",
                  backgroundColor: "lightblue",
                  padding: "10px",
                }}
              >
                {item.content}
              </span>
            </div>
          );
        })}
        <button disabled={btnDisable}>Submit</button>
      </div>
    </div>
  );
};

export default Accordian;

// Concept of Event Delegation is used Here
