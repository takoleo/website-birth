import {Request} from "@/types/Request";
import {useEffect, useState} from "react";
import {searchRequestFromJsonDb} from "@/services/requestService";


function UseRequest() {

    const [varRequest, setVarRequest] = useState<Request[]>([]);
    const [requestStatusOrder , setRequestStatusOrder ] = useState(1);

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

          return {varRequest,sortByStatusRequest};
}

export {UseRequest};
