import Student from "./Student";

function App() {
  return(
    <div>
      <h2>Student Information</h2>
      <Student name ="Hour" age = {20} major = "Programming"/>
      <Student name = "Pha" age = {20} major = "Accounting"/>
      <Student name = "Arlott" age ={21} major = "Computer Science"/>
    </div>
  );
}

export default App;