import { Route, Routes } from "react-router"
import NavBar from "./layout/NavBar"
import Register from "./pages/auth/register"
import Homepage from "./jobs/Home"
import LoginPage from "./pages/auth/login"
import JobDetailsPage from "./jobs/JobDetails"
import CreateJob from "./jobs/create"

const App = () => {
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Homepage/>}/>
        <Route path="/jobs/create"element={<CreateJob/>}/>
        <Route path="/jobs/:id" element={<JobDetailsPage/>}/>
        <Route path="/auth/login" element={<LoginPage/>}/>
        <Route path="/auth/register" element={<Register/>}/>
      </Routes>
       
    </div>
  )
}
export default App