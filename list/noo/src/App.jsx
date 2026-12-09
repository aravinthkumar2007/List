import Footer from "./Footer"
import Header from "./Header"
import Head from "./Head"
import Navbar from "./Navbar"


function App() {

const cname="LiveWireIndia"
const aname="How it works: Developers build interactive UI components using PHP classes and Blade templates. User actions trigger server requests, and Livewire updates only the changed parts of the page without full reloads."
const bname="Livewire 4 highlights: Introduced single-file components, page Islands, for isolating heavy sections, slot support, and the Blazy compiler, for faster compilation."
const dname="Other Meanings of Livewire"
const ename="Livewire (Tech Training): A skill-development and IT/electronics training arm under CADD Centre offering courses in areas like AI, data science, and IoT. "
  
const data=[{sno:1,name:"python",hrs:"50hrs"},{sno:2,name:"java",hrs:"60hrs"},{sno:3,name:"php",hrs:"40hrs"},{sno:4,name:"c++",hrs:"30hrs"},{sno:5,name:"c",hrs:"20hrs"},{sno:6,name:"javascript",hrs:"70hrs"},{sno:7,name:"html",hrs:"10hrs"},{sno:8,name:"css",hrs:"15hrs"}]
const values=[{sno:1,name:"sum",simple:"%"},{sno:2,name:"add", simple:"+"},{sno:3,name:"sub",simple:"-"},{sno:4,name:"mul",simple:"*"}]
return (
    <>
      <Navbar/>
      <Header cname={cname} aname={aname} data={data}/>
      <Head bname={bname} dname={dname} ename={ename} values={values}/>
      <Footer cname={cname}/>
    </>
  )
}

export default App
