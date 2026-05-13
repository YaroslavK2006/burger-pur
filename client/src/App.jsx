import useCrud from "./hooks/useCrud";
import AppRouter from "./router/AppRouter"
import Footer from "./sections/footer/Footer"
import Sidebar from "./sections/sidebar/Sidebar"

import "./style.css"
function App() {
  const { items: user} = useCrud('user/user');
  return (
    <>
     <div className="layout">
       <Sidebar data={user}/>
        <main className="content">
          <div className="wrap">
           <AppRouter/>
          </div>
          <Footer/>
      </main>
      </div>
    </>
  )
}

export default App
