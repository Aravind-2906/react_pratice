import Navbar from "./components/navbar";
import Header from "./components/header";
import CourseList from "./components/courselist";
import Button from "./components/button";
import Footer from "./components/footer";
import "./App.css";

function App()
{
  return (
    <div className="container">

      <Navbar />

      <Header />

      <CourseList />

      <Button text="Enroll Now" />

      <Footer />

    </div>
  );
}

export default App;