import {GlobalApplicationContext} from "@/context/global/GlobalApplicationContextProvider.tsx";
import {useContext} from "react";
import {Navigate, Outlet} from "react-router-dom";
import Banner from "@/shared/Banner.tsx";

function PublicLayout() {
   const {
       state: {token},} =useContext(GlobalApplicationContext)
    console.log( token )
   return(
       <>
           {token ? (
               <Navigate to={"/private/declaration"}/>
           ) : (
               <section className="min-h-screen grid md:grid-cols-2">
                   <Banner/>
                  <Outlet/>
               </section>
               )};
               </>
          );
      };
           export default PublicLayout
