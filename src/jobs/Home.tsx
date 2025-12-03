import { useState } from "react"
import JobLists from "../components/JobList"
import BottomBanner from "../layout/BottomBanner"
import Showcase from "../layout/Showcase"
import TopBanner from "../layout/TopBanner"

const Homepage = () => {
  const [searchedJobs, setSearchedJobs] = useState(null)
  return (
    <main>
      <Showcase setSearchedJobs={setSearchedJobs}/>
      <TopBanner/>
      <JobLists searchedJobs={searchedJobs}/>
      <BottomBanner/>
      
    </main>
  )
}

export default Homepage