import Header from "./Header";
import StudentCard from "./StudentCard";
import AttendanceCounter from "./AttendanceCounter";

function App() {
  return (
    <div>
      <Header />

      <StudentCard
        name="Angel Cruz"
        age={20}
        course="BSIT"
        isRegular={true}
      />

      <StudentCard
        name="Jeneza Garcia"
        age={21}
        course="BSCS"
        isRegular={false}
      />

      <StudentCard
        name="Edmelonie Nava"
        age={20}
        course="BSIS"
        isRegular={true}
      />

      <AttendanceCounter />
    </div>
  );
}

export default App;