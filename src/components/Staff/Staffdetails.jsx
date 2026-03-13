import "./Staff.css"

export default function Staffdetails({data}){

return(

<table border="1" align="center" cellPadding="10">

<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Department</th>
<th>Email</th>
</tr>
</thead>

<tbody>

{data.map((staff)=>(
<tr key={staff.id}>
<td>{staff.id}</td>
<td>{staff.name}</td>
<td>{staff.department}</td>
<td>{staff.email}</td>
</tr>
))}

</tbody>

</table>

)

}