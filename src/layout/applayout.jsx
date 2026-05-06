import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import UserStore from "../store/UserStore";

const AppLayout=()=>{
    return(
        <UserStore.Provider value={{name:"react",batch:24}}>
            <Header />
            <Outlet />
            <Footer />
        </UserStore.Provider>
    )
};

export default AppLayout;