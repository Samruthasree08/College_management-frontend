import { useState } from "react";
import "./Registrationform.css";

export default function Registrationform(){

const [formData,setFormData] = useState({
name:"",
course:"",
rollno:"",
duration:"",
regno:""
});

const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value
});
};

const handleSubmit = (e) => {
e.preventDefault();
alert("Student Registered Successfully!");
console.log(formData);

};

return(

<div className="form-container">

<h2>Student Registration Form</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Student Name"
value={formData.name}
onChange={handleChange}
/>

<input
type="text"
name="course"
placeholder="Course"
value={formData.course}
onChange={handleChange}
/>

<input
type="text"
name="rollno"
placeholder="Roll Number"
value={formData.rollno}
onChange={handleChange}
/>

<input
type="text"
name="duration"
placeholder="Duration"
value={formData.duration}
onChange={handleChange}
/>

<input
type="text"
name="regno"
placeholder="Register Number"
value={formData.regno}
onChange={handleChange}
/>

<button type="submit">Register</button>

</form>

</div>

);
}
