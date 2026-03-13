import "./Card.css"

export default function Studentgrid({data}){

return(

<div className="grid-container">

{data.map((student)=>(
<div className="card" key={student.id}>

<div className="card-cover">
<img src="https://img.freepik.com/free-vector/education-background_53876-115365.jpg" />
</div>

<div className="card-body">

<h3>{student.name}</h3>

<p><b>Course:</b> {student.course}</p>
<p><b>Roll No:</b> {student.rollNo}</p>
<p><b>Reg No:</b> {student.regNo}</p>
<p><b>Duration:</b> {student.duration}</p>

<button className="view-btn">View Profile</button>

</div>

</div>
))}

</div>

)

}