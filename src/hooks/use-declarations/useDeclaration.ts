import {useEffect, useState} from "react";
import {Declaration} from "@/types/Declaration";
import {searchFromJsonDb} from "@/services/declaratioService";

function useDeclaration(){
    const [declaration, setDeclaration] = useState<Declaration[]>([]);

            const  getDeclaration= async ()=>{
                const data = await searchFromJsonDb('declaration')
                setDeclaration(data);
            }

        useEffect(()=>{
            getDeclaration();
        },[]);

    return{declaration}
}

export {useDeclaration}
