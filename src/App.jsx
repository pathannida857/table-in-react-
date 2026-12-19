import { useState, useEffect } from "react";
import axios from "axios";
const App=()=>{
  const [mydata, setMydata]= useState([]);
  const laodData=async ()=>{
    const response = await axios.get("https://jsonplaceholder.typicode.com/albums");
    setMydata (response.data)
  }
  useEffect(()=>{
    laodData()
  },[])
  const ans=mydata.map((index)=>{
    return(
      <>
      <tr>
        <td>{index.userId}</td>
        <td>{index.id}</td>
        <td>{index.title}</td>
      </tr>
      </>
    )
  })
  return(
    <>
    <h1>welcome to my table</h1>
    <hr size="4" color="brown"/>
    <table align="center" width="500" bgcolor="pink">
      <tr bgcolor="orange">
        <th>user id</th>
        <th>id</th>
        <th>title </th>
        </tr>
        {ans}
        </table></>
  )
}
export default App;