//Props = Read Only Properties Shared only between components
// parent component can data to child component
//      <component key = value />



import Student from './Student.jsx'


function App() {
  return(
    <>
    <Student name="Spongebob" age={30} isStudent={true}/>
    <Student name="Patrick" age={30} isStudent={false}/>
    <Student name="Square Pants" age={15} isStudent={true}/>
    <Student name="Sandy" age={27} isStudent={true}/>
    <Student name="Sandy" age={27} isStudent={true}/>
    
    </>
  );
}

export default App
