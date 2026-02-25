import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from './components/Footer'

function Layout({searchTerm, setSearchTerm}) {
  return (
    <div className="flex flex-col justify-between p-0 m-0 h-[100vh]">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Outlet />
      <Footer />
    </div>
  );
}

export default Layout