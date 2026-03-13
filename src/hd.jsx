import List from "./components/List";
import Table from "./components/Table";
import Form from "./components/Form";
import logo from "./assets/chennai_central.jpg";
import AWSCard from "./components/AWSCard";


function App() {
  return (
    <div>
      <h1>My React App</h1>
      <img src={logo} alt="Chennai Central" />  
      <Card />
      <List />
      <Table />
      <Form />
      <AWSCard />
    </div>
  );
}

export default App;