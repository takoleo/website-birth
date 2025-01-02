import {Request} from "@/types/Request";
import {useEffect, useState} from "react";
import {searchRequestFromJsonDb} from "@/services/requestService";


function UseRequest() {

    const [varRequest, setVarRequest] = useState<Request[]>([]);
    const [varOrderDate, setVarOrderDate] = useState(1);
    const [requestStatusOrder , setRequestStatusOrder ] = useState(1);

    const sortByDateRequest = () =>{

        const sortedRequestDate = varRequest.sort((itemOne:Request,ItemTwo:Request)=>{

            const {registered: itemOneDate} = itemOne;
            const {registered: itemTwoDate} = ItemTwo;

            const jsDateOne = itemOneDate.split(" ")[0];
            const jsDateTwo = itemTwoDate.split(" ")[0];
            const result = new Date(jsDateOne).getTime() - new Date(jsDateTwo).getTime();
            setVarOrderDate(varOrderDate* -1);
             console.log(varOrderDate)
            return result*varOrderDate;
        })
        setVarRequest([...sortedRequestDate])
    }


    const sortByStatusRequest = () =>{
         const sortedRequestStatus = varRequest.sort((itemOne:Request,ItemTwo:Request)=>{

                 const {status: itemOneStatus} = itemOne;
                 const {status: itemTwoStatus} = ItemTwo;

                 let result = 0;

                 if (requestStatusOrder === 1){
                        setRequestStatusOrder(-1)
                 }else{
                        setRequestStatusOrder(1)
                 }

                 if(itemOneStatus===itemTwoStatus){
                        result=0;
                 }else if(itemOneStatus>itemTwoStatus){
                        result=1
                 }else {
                        result=-1;
                 }
                return result*requestStatusOrder;
         })
        setVarRequest([...sortedRequestStatus])
    }

          const getRequests= async ()=>{
              const data = await searchRequestFromJsonDb('request')
              setVarRequest(data);
          }

            useEffect(() => {
                getRequests();
            }, []);

          return {varRequest,sortByStatusRequest,sortByDateRequest};
}

export {UseRequest};
