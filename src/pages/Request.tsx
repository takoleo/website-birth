import PagesFilter from "@/shared/PagesFilter.tsx";
import {searchRequestFromJsonDb} from "@/services/requestService.ts";
import {useContext, useEffect} from "react";
import {formatDate} from "@/Utils";
import StatusBadge from "@/shared/StatusBadge.tsx";
import ActionButton from "@/shared/ActionButton.tsx";
import {GlobalApplicationContext} from "@/context/global/GlobalApplicationContextProvider.tsx";

function Request() {

    // const {varRequest,sortByStatusRequest,sortByDateRequest,filterRequest
    //     ,filterRef,varRequestFilter,updateStatus,state} = UseRequest();

    const {state,updateTitle, setRequests,updateRequestStatus,filterRequest}= useContext(GlobalApplicationContext);
    const {requests=[], requestFilter=""}=state;

    const getRequests = async ()=>{
        if(!requests || !requests.length){
            const data = await searchRequestFromJsonDb("request")
            setRequests({requests: data})
        }
        updateTitle({title:"List of Requests"});
    };

    useEffect(()=>{
        getRequests();
    },[]);

    return (
                  <>

                        {/*<div className=" bg-white shadow-md rounded-md mb-3 flex justify-between item-center py-3 px-3">*/}
                        {/*    <input*/}
                        {/*        type="text"*/}
                        {/*        name=""*/}
                        {/*        id="searchByName"*/}
                        {/*        placeholder="search by name"*/}
                        {/*        className="bg-gray-200 px-3 py-2 rounded-md !w-96"*/}
                        {/*        ref={filterRef}*/}
                        {/*        onChange={filterRequest}*/}
                        {/*    />*/}
                        {/*     <Link to="/private/request/new" className="bg-green-600 rounded-md text-white px-3 py-2"  >*/}
                        {/*         New request*/}
                        {/*     </Link>*/}
                        {/* </div>*/}


                    <PagesFilter
                                 btnLabel="New request"
                                 inputPlaceHolder="search by name"
                                 action={filterRequest}
                                 btnPath="/private/request/new"
                    />

                      {requests && requests.length ? (
                      <div>

                          {requests
                              .filter((item:any)=>{
                                  if(requestFilter && requestFilter.length){
                                  const{
                                      parent:{lastName,email},

                                      }=item;
                                      return(
                                      lastName.toLowerCase().includes(requestFilter.toLowerCase()) ||
                                      email.toLowerCase().includes(requestFilter.toLowerCase())
                                      );
                                  }else {
                                      return item;
                                  }

                              })
                              .map((item:any , index: number)=> (
                              <article
                                  className={`grid grid-cols-12 border-t border-gray-300 col-span-2 items-center ${index % 2 === 0 ? 'bg-gray-200' : null}`} key ={item.id}>
                                  <span
                                      className={`p-2`}>{item.registered ? formatDate(item.registered) : null}
                                  </span>

                                  <span className={` p-2 col-span-2 flex flex-col`}>
                                        <span>{item.child.firstName}</span>
                                        <span className="uppercase">{item.child.lastName}</span>
                                  </span>

                                  <span
                                      className={` p-2`}>{item.child.birthDate ? formatDate(item.child.birthDate) : null}
                                  </span>
                                  <span className={`p-2`}></span>


                                  <span className={` p-2 col-span-2 flex flex-col`}>
                                        <span>{item.parent?.firstName}</span>
                                        <span className="uppercase">{item.parent?.lastName}</span>
                                   </span>

                                  <span className={` p-2 col-span-2 flex flex-col`}>
                                        <span>{item.parent?.email}</span>
                                        <span className="uppercase">{item.parent?.phone}</span>
                                   </span>



                                  <StatusBadge status={item.status || "NEW"}/>

                                  <ActionButton classes="p-2  col-span-2 flex-col"
                                                action={updateRequestStatus}
                                                id={`${item.id}`}>
                                  </ActionButton>

                              </article>
                          ))}
                      </div>
                      ):null}
                  </>

        // <>
        //     <div className=" bg-white shadow-md rounded-md mb-3 flex justify-between item-center py-3 px-3">
        //        <input
        //            type="text"
        //            name="" id="searchByName"
        //            placeholder="search by name"
        //            className="bg-gray-200 px-3 py-2 rounded-md !w-96"
        //            ref={filterRef}
        //            onChange={filterRequest}
        //        />
        //         <Link to="/private/request/new" className="bg-green-600 rounded-md text-white px-3 py-2"  >
        //             New request
        //         </Link>
        //     </div>
        //
        //     <div className=" bg-white shadow-md rounded-md">
        //         <RequestComponent
        //             //requests={varRequestFilter.length ?  varRequestFilter :  varRequest}// sent my variable varRequest
        //             requests={state?.requests}// sent my variable varRequest
        //             sortByStatusRequest={sortByStatusRequest}
        //             sortByDateRequest={sortByDateRequest}
        //             updateStatus={updateStatus}
        //             />
        //     </div>
        // </>

    )
}

export default Request
