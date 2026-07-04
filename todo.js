import { useState } from "react";
export default function Todo() {
  const [items, setItems] = useState([""]);
  const [task, setTask] = useState("");
  function handleChange(e) {
    console.log(e.target.value);
    setTask(e.target.value);
  }
  function addItems() {
    let newItems = [...items];
    newItems.push({
      title: task,
      isCompleted: false,
      creatAt: new Date()
    });
    console.log(newItems);
    setItems(newItems)
    setTask("")
  }
  function updateItem (index){
     let arr = [...items];
     let item = arr[index];
      item.isCompleted = true;
     setItems (arr)
  }
  return (
    <div className="container">
      <h1> TODO LIST </h1>
      <input className="bar"
        type="text"
        placeholder="please add your tast"
        value={task}
        onChange={handleChange}
      />
      <button onClick={addItems}> ADD TASK </button>
      {!items.length ? (
        <div> NO items!</div>
      ) : (
        items.map((items, index) =>
          <p  onClick ={ () => updateItem (index) } className="todoItem" 
          style={items.isCompleted ? 
          { textDecoration: "line-through", color: "gray" } : {}} >  {items.title}
          </p>)
      )}
    </div>
  );
}
