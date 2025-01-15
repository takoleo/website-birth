import {Request} from "@/types/Request";
import {useEffect, useRef, useState} from "react";
import {searchRequestFromJsonDb} from "@/services/requestService";


function UseRequest() {
    const filterRef= useRef<any>();
    const [varRequest, setVarRequest] = useState<Request[]>([]);
    const [varRequestFilter, setVarRequestFilter] = useState<Request[]>([]);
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

                    const filterRequest = ()=>{
                             const currentRef = filterRef.current.value|| ""  // retrieve what you type on th keyboard
                            if(currentRef.length >= 1){
                                const filteredRequest = varRequest.filter((item)=>{ // filter each item from varRequest and extract child (with firstname,lastname)
                                                         const{child:{firstName,lastName},}=item;
                                                         return(
                                                                 firstName.toLowerCase().indexOf(currentRef.toLowerCase()) > -1 || // convert  and find first character of string
                                                                 lastName.toLowerCase().includes(currentRef.toLowerCase())
                                                         );
                                               });
                               setVarRequestFilter([...filteredRequest])
                            }else {
                                setVarRequestFilter([...varRequest])
                            }
                    }

                    const getRequests= async ()=>{
                  const data = await searchRequestFromJsonDb('request')
                  setVarRequest(data);
              }

                    useEffect(() => {
                        getRequests();
                    }, []);

              return {varRequest,sortByStatusRequest,sortByDateRequest,filterRequest,filterRef,varRequestFilter};
}

export {UseRequest};
