import {Request} from "@/types/Request";
import {useContext, useEffect, useRef, useState} from "react";
import {searchRequestFromJsonDb} from "@/services/requestService";
import {ApplicationContext} from "@/context/ApplicationContextProvider.tsx";
import {GlobalApplicationContext} from "@/context/global/GlobalApplicationContextProvider.tsx";


function UseRequest() {
    const {updateTitle}=useContext(GlobalApplicationContext)
    const {state , updateRequest,updateRequestStatus}= useContext(ApplicationContext);
    const filterRef= useRef<any>();
    const [varRequest, setVarRequest] = useState<Request[]>([]);
    const [varRequestFilter, setVarRequestFilter] = useState<Request[]>([]);
    const [varOrderDate, setVarOrderDate] = useState(1);
    const [requestStatusOrder , setRequestStatusOrder ] = useState(1);

    const updateStatus=(data: {id:string, status:string}) => updateRequestStatus(data);

// ======================================== function sort by date==========================================
                    const sortByDateRequest = () =>{

                        const sortedRequestDate = varRequest.sort((itemOne:Request,ItemTwo:Request)=>{
                            const {registered: itemOneDate} = itemOne;
                            const {registered: itemTwoDate} = ItemTwo;

                            const jsDateOne = itemOneDate.split(" ")[0];
                            const jsDateTwo = itemTwoDate.split(" ")[0];
                            const result = new Date(jsDateOne).getTime() - new Date(jsDateTwo).getTime();
                            setVarOrderDate(varOrderDate* -1);
                             //console.log(varOrderDate)
                            return result*varOrderDate;
                        });
                        setVarRequest([...sortedRequestDate])
                    }
// ==========================================================================================================================



// ======================================== function sort by status===========================================================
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

// ==============================================update status===============================================================
//                     const updateStatus= (data:{id: string; status:string})=>{
//                                         const toUpdate = varRequest.filter(
//                                             ({id}: Request)=> id === data.id
//                                         )[0];
//
//                                         const update = {...toUpdate, status:data.status};
//                                         // console.log(toUpdate);
//                                         const  toKeep = varRequest.filter(({id}:Request)=> id !== data.id);
//
//                                         setVarRequest([...toKeep, update]);
//     };

// ===========================================================================================================================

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

 // ===========================================================================================================================
                      const getRequests= async ()=>{
                      const data = await searchRequestFromJsonDb("request")
                      setVarRequest(data);
                      updateRequest(data);

                    }

// =============================================================================================================================
                    useEffect(() => {
                        updateTitle({"title":"Requests"})
                        getRequests();
                    }, []);

              return {varRequest,sortByStatusRequest,sortByDateRequest,filterRequest,filterRef,varRequestFilter,updateStatus, state,};
// ===============================================================================================================================

}
export {UseRequest};
