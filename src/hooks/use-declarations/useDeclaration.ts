import {useEffect, useState} from "react";
import {Declaration} from "@/types/Declaration";
import {searchFromJsonDb} from "@/services/declaratioService";

function useDeclaration(){

    const [statusOrder, setStatusOrder] = useState(1);
    const [dateOrder, setDateOrder] = useState(1);
    const [declaration, setDeclaration] = useState<Declaration[]>([]);

    const sortByDate = () => {

        const sortedDateDeclaration = declaration.sort((itemOne:Declaration, itemTwo:Declaration)=>{

            const {registered: itemOneDate} = itemOne;
            const {registered: itemTwoDate} = itemTwo;
            const jsDateOne = itemOneDate.split(" ")[0];
            const jsDateTwo = itemTwoDate.split(" ")[0];
            const result = new Date(jsDateOne).getTime() - new Date(jsDateTwo).getTime();
                       setDateOrder(dateOrder* -1);

                /*if(dateOrder===1){
                    setDateOrder(-1)
                }else {
                    setDateOrder(1)
                }

                if(itemOneStatus===itemTwoStatus){
                    result= 0;
                }else if (itemOneStatus>itemTwoStatus){
                    result=1;
                }else {
                    result=  -1;
                }*/
                return result*dateOrder;
        });
        setDeclaration([...sortedDateDeclaration])

    }

    const sortByStatus = () => {
     const sortedDeclaration = declaration.sort((itemOne:Declaration, itemTwo:Declaration)=>{

              const {status: itemOneStatus} = itemOne;
              const {status: itemTwoStatus} = itemTwo;

               let result = 0;

               if(statusOrder===1){
                   setStatusOrder(-1)
               }else {
                   setStatusOrder(1)
               }

               if(itemOneStatus===itemTwoStatus){
                   result= 0;
               }else if (itemOneStatus>itemTwoStatus){
                   result=1;
               }else {
                 result=  -1;
               }
              return result*statusOrder;
        });

     setDeclaration([...sortedDeclaration])

    }


            const  getDeclaration= async ()=>{
                const data = await searchFromJsonDb('declaration')
                setDeclaration(data);
            }

            useEffect(()=>{
                getDeclaration();
            },[]);

             return{declaration,sortByStatus,sortByDate}
}

export {useDeclaration}
