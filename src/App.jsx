// import "./App.css";
// import { useState } from "react";
// import data from "./data/Studentdetails.json";
// import Studentdetails from "./components/Studentdetails";
// import Studentgrid from "./components/Studentgrid";

// function App() {

//   const [view, setView] = useState("table");

//   return (
//     <div>

//       <h1>Student Details</h1>

//       <button onClick={() => setView("table")}>
//         Table View
//       </button>

//       <button onClick={() => setView("grid")}>
//         Grid View
//       </button>

//       {view === "table" && <Studentdetails />}
//       {view === "grid" && <Studentgrid />}
//       view === "table" && <Studentdetails data={data} />
//       view === "grid" && <Studentgrid />

//     </div>
//   );
// }

// export default App;
//---------------------------------new code-----------------------------------//
// import { useState } from "react";
// export default function App() {
//   const [name,setName]=useState("");
//   const [date,setDate]=useState("");
//   const [rollno,setRollno]=useState("");
//   const [course,setCourse]=useState("");
//   const handleSubmit=(e)=>{
//     if(e.target.value.length<10)
//       setName(e.target.value);
//   }
//   return (
//     <>
//     <form>
//       <input type="text" 
//         placeholder="Enter your name" 
//         onChange={handleSubmit}

//       /><br/>
//       <input type="date" 
//         placeholder="date of birth"
//         onChange={(e) => 
//         {console.log(e);
//         setDate(e.target.value)
//         }} /><br/> 
//       <input type="text" 
//         placeholder="Enter your roll number" 
//         onChange={(e) => 
//         {console.log(e);
//         setRollno(e.target.value)
//         }} /><br/>
//       <input type="text" 
//         placeholder="Enter your course" 
//         onChange={(e) => 
//         {console.log(e);
//         setCourse(e.target.value)
//         }} /><br/>
//       <input type="submit"/>
      
//     </form>
    
//     <div>
//       name:{name}<br/>
//       date:{date}<br/>
//       rollno:{rollno}<br/>
//       course:{course}
//     </div>
//   </>     
//   );
// }
//-----------------------------new code----------------------------------//
// import { useState } from "react";
// import Studentdetails from "./components/Studentdetails";

// export default function App(){
//   const [view,setView]=useState("table");
//   const [search,setSearch]=useState('');
//   const[filteredData,setFilteredData]=useState([data]);

  
//   const handleSubmit=(e)=>{
//     setSearch(e.target.value);
//     setFilteredData(data.filter((val) => val.name.includes(e.target.value)));
//   }
  
//   return(
//     <div>
//       <form>
//         <input type="text" placeholder="search by name" onChange={handleSubmit} value={search}/>
//       </form>
//       <button onClick={()=>setView("table")}>Table View</button>
//       <button onClick={()=>setView("grid")}>Grid View</button>
//       {view==="table" && <Studentdetails data={search}/>}
//     </div>
//   );
// }
// import Studentdetails from "./components/Studentdetails";
// import Studentgrid from "./components/Studentgrid";

// function App() {
//   return (
//     <div>
//       <h1 style={{textAlign:"center"}}>Student Management</h1>

//       <Studentdetails />
//       <br></br>

//       <Studentgrid />
//     </div>
//   );
// }

// export default App;
// import { useState, useEffect } from "react";
// import Studentgrid from "./components/Studentgrid";
// import Studentdetails from "./components/Studentdetails";

// export default function App() {

// const [data, setData] = useState([
// {
// Id:1,
// name:"Santhiya srinithi A B",
// course:"B.Tech[CSBS]",
// rollno:"24UGCBS00058",
// duration:"2024-2028",
// regno:"710724244054"
// },
// {
// Id:2,
// name:"Samrutha sree R L",
// course:"B.Tech[CSBS]",
// rollno:"24UGCBS00017",
// duration:"2024-2028",
// regno:"710724244050"
// },
// {
// Id:3,
// name:"Sanjana S",
// course:"B.Tech[CSBS]",
// rollno:"24UGCBS00048",
// duration:"2024-2028",
// regno:"710724244052"
// },
// {
// Id:4,
// name:"Shivani S",
// course:"B.Tech[CSBS]",
// rollno:"24UGCBS00049",
// duration:"2024-2028",
// regno:"710724244053"
// },
// {
// Id:5,
// name:"Harini S",
// course:"B.Tech[CSBS]",
// rollno:"24UGCBS00050",
// duration:"2024-2028",
// regno:"710724244051"
// }
// ]);

// const [view, setView] = useState("table");
// const [search, setSearch] = useState("");

// useEffect(() => {
//   fetch("http://localhost:8080/api/student")
//     .then((res) => res.json())
//     .then((result) => {
//       console.log(result);
//       setData(result);
//     })
//     .catch((error) => console.log(error));
// }, []);

// const filteredData = data.filter((val) =>
// val.name.toLowerCase().includes(search.toLowerCase())
// );

// return (
// <div style={{ textAlign: "center" }}>

// <h1>Student Management</h1>

// <input
// type="text"
// placeholder="Search student..."
// value={search}
// onChange={(e) => setSearch(e.target.value)}
// style={{ padding: "8px", margin: "10px" }}
// />

// <br />

/* {<button onClick={() => setView("table")}>Table View</button>
<button onClick={() => setView("grid")} style={{ marginLeft: "10px" }}>
Grid View
</button>

<br /><br />

{view === "table" && <Studentdetails data={filteredData} />}
{view === "grid" && <Studentgrid data={filteredData} />}

{filteredData.length === 0 && (
<h3 style={{ color: "red" }}>Student Not Found</h3>
)}

</div>
);
} 
}*/
//-----------------------------new code----------------------------------//
// import StudentForm from "./components/Registrationform";

// function App(){
//   return(
//     <div>
//       <StudentForm/>
//     </div>
//   );
// }
// export default App;
//-----------------------------new code----------------------------------//
// import Home from "./components/pages/Home";
// import About from "./components/pages/About";
// import Contact from "./components/pages/Contact";
// import Navbar from "./components/pages/Navbar";

// import { BrowserRouter, Routes, Route } from "react-router-dom";

// export default function App() {
//   return (
//     <BrowserRouter>

//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>

//     </BrowserRouter>
//   );
// }
import { useState, useEffect } from "react";

import Studentgrid from "./components/Studentgrid";
import Studentdetails from "./components/Studentdetails";
import Staffgrid from "./components/Staff/Staffgrid";
import Staffdetails from "./components/Staff/Staffdetails";
export default function App() {
  

const [students, setStudents] = useState([]);
const [staff, setStaff] = useState([]);

const [view, setView] = useState("table");
const [type, setType] = useState("student");
const [search, setSearch] = useState("");
const [refresh, setRefresh] = useState(false);

/* Fetch Students */
useEffect(() => {
  fetch("http://localhost:8080/api/student")
    .then((res) => res.json())
    .then((result) => {
      console.log(result);
      setStudents(result);
    })
    .catch((error) => console.log(error));
}, []);

/* Fetch Staff */
useEffect(() => {
  fetch("http://localhost:8080/api/staff")
    .then((res) => res.json())
    .then((result) => {
      console.log(result);
      setStaff(result);
    })
    .catch((error) => console.log(error));
}, []);

const filteredStudents = students.filter((val) =>
val.name.toLowerCase().includes(search.toLowerCase())
);

const filteredStaff = staff.filter((val) =>
val.name.toLowerCase().includes(search.toLowerCase())
);

return (

<div style={{ textAlign: "center" }}>

<h1>Student & Staff Management</h1>

{/* Search */}
<input
type="text"
placeholder="Search..."
value={search}
onChange={(e) => setSearch(e.target.value)}
style={{ padding: "8px", margin: "10px" }}
/>

<br/>

{/* Select Student / Staff */}
<button onClick={() => setType("student")}>
Students
</button>

<button onClick={() => setType("staff")} style={{marginLeft:"10px"}}>
Staff
</button>

<br/><br/>

{/* View Switch */}
<button onClick={() => setView("table")}>
Table View
</button>

<button onClick={() => setView("grid")} style={{ marginLeft: "10px" }}>
Grid View
</button>

<br/><br/>

{/* Student Section */}
{type === "student" && view === "table" && (
<Studentdetails data={filteredStudents}/>
)}

{type === "student" && view === "grid" && (
<Studentgrid data={filteredStudents}/>
)}

{/* Staff Section */}
{type === "staff" && view === "table" && (
<Staffdetails data={filteredStaff}/>
)}

{type === "staff" && view === "grid" && (
<Staffgrid data={filteredStaff}/>
)}

{/* Not Found Message */}

{type === "student" && filteredStudents.length === 0 && (
<h3 style={{color:"red"}}>Student Not Found</h3>
)}

{type === "staff" && filteredStaff.length === 0 && (
<h3 style={{color:"red"}}>Staff Not Found</h3>
)}

</div>

);

}