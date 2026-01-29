import {useContext, useEffect} from "react";
import {GlobalApplicationContext} from "@/context/global/GlobalApplicationContextProvider.tsx";
import {useQuery} from "@tanstack/react-query";
import {searchFromJsonDb} from "@/services/indexe.ts";

function Header() {
    const { state: {title,token},setCurrentUser} =useContext(GlobalApplicationContext);


       const {data, isLoading}= useQuery({
        queryKey: ['user-profile'],
        queryFn:()=> searchFromJsonDb({path: "profiles/read", token}),
        retry:2
    });

    useEffect(() => {
         setCurrentUser(data)
    }, [data]);


       useEffect(()=>{
           console.log(data)
       }, [data]);


    if(isLoading) {
        <header className="flex justify-between  my-3 text-2xl font-bold ">
            <h3>{title}</h3>
        </header>;
    }


    return (
        <header className="flex justify-between  pt-2 pb-5 text-2xl font-bold ">
            <h3>{title}</h3>
            <span>{data?.firstName}</span>
        </header>
    )
}

export default Header
