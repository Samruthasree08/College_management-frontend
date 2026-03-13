export default function Staffgrid({data}){

return(

<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"20px"}}>

{data.map((staff)=>(
<div key={staff.id} style={{
border:"1px solid #ccc",
padding:"15px",
borderRadius:"10px"
}}>

<h3>{staff.name}</h3>
<p>ID: {staff.id}</p>
<p>Department: {staff.department}</p>
<p>Email: {staff.email}</p>

</div>
))}

</div>

)

}