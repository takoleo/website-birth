import {Navigate, Outlet} from "react-router-dom";
import Nav from "../component/nav/nav.tsx";
import {useContext} from "react";
import {GlobalApplicationContext} from "@/context/global/GlobalApplicationContextProvider.tsx";
import Header from "@/shared/Header.tsx";

function PrivateLayout() {
    const { state: {token},} =useContext(GlobalApplicationContext)
    return (
        <>
            {
                token ? (<section className="min-h-screen">
                <Nav/>
                <main className="wrapper pl-64 pr-10">
                    <Header/>
                    <Outlet/>
                </main>
                </section>) : <Navigate to={"/connection"}/>
            }
        </>

    )
}

export default PrivateLayout
