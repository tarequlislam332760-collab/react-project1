import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import Projact5 from './Projact5'


// import Projact4 from './Projact4'
// import Projact3 from './Projact3'
// import Projact2 from './Projact2'
// import Projact1 from './Projact1'
// import Loging from './component/Loging'

// import Nav from './Nav'
// import Hero from './Hero'
// import Mainsection from './Mainsection'
// import Footer from './Footer'
// import Daynamic from './Daynamic'
// import Product from './Product'
// import Btn from './Btn'
// import Product from './Product'


function App() {

  //  const [data, setData] = useState
  //   ([]);

  //   useEffect(() => {
  //     fetch('https://jsonplaceholder.typicode.com/users')
  //       .then((response) => response.json())
  //       .then((data) => setData(data));
  //   },[]);




  // const Products = [
  //   {id:1, name:"latop", Price:45000},
  //   {id:1, name:"tv", Price:48000},
  //   {id:1, name:"Mobile", Price:22000},


  // ]
  // const userName="tareq islam";
  // let x=20;
  // let y=30;

  // const [counter,setCounter]=useState(0);

  // const [price, setPrice] = useState(0);

  // const increase = () => setPrice(price +1);

  // const decrease = () => setPrice(price -1);


  return (
    <div>



<Projact5/>
      {/* <Projact4/> */}

      {/* <Projact3/> */}
      {/* <Projact2/> */}

      {/* <Projact1/> */}

      {/* <Loging/> */}



      {/* <h1>data:{data.length}</h1>
{
  data.map(singleData => <p key={singleData.id}>
    {singleData.name}
  </p>)
} */}
      {/* 
<h1>data:{data.length}</h1>
{
  data.map(singleData => <p key={singleData.id}>
{singleData.name}
  </p>)
} */}

      {/* <h1>price{price}</h1>
<button onClick={increase}>Increase</button> &nbsp; &nbsp;
<button onClick={decrease}>decrease</button>

<h2>price{price}</h2>
<h4>price{price}</h4>
<p>price{price}</p> */}










      {/* <h1>Product List:</h1>
{Products.map(item=>(
  <Product key={item} data={item}/>
))} */}

      {/* <h1>Products List:</h1>
{Products.map(item=>(
  <Product key={item} date={item}/>
))} */}

      {/* <h1>Counter val:{counter}</h1>
    <button onClick={()=>setCounter (counter +1)}>Counter</button>  */}

      {/* <h1>{userName}</h1>
    <h1>{10+20+30}</h1>
    <h1>{x*y}</h1>
    <button onClick={()=>alert("hello")}>Click</button> */}

      {/* <Daynamic name="hasan" age="25" Profation="Frontend Devloper"/>
      <Daynamic name="tareq" age="24" Profation="Full Stock Devloper"/>
    <Daynamic name="islam" age="20" Profation="Wordpress Devloper"/> */}

      {/* <Nav/>
    <Hero/>
    <Mainsection/>
    <Footer/> */}
      {/* <Btn/> */}

    </div>
  )
}

export default App
