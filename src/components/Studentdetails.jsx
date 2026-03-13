import "./Studentdetails.css"

export default function Studentdetails({ data }) {
  return (
    <div>
      <h2>Student Details</h2>

      <table border={1}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Roll No</th>
            <th>Duration</th>
            <th>Register No</th>
          </tr>
        </thead>

        <tbody>
          {data.map((val) => (
            <tr key={val.Id}>
              <td>{val.name}</td>
              <td>{val.course}</td>
              <td>{val.rollNo}</td>
              <td>{val.duration}</td>
              <td>{val.regNo}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}