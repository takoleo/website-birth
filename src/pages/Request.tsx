
import {Demands, formatDate, getStatusColors, getStatusLabel} from "../Utils";
import {UseRequest} from "@/hooks/use-request/useRequest";
import RequestComponent from "@/component/RequestComponent/RequestComponent";
import {Link} from "react-router-dom";

function Request() {

    const {varRequest,sortByStatusRequest,sortByDateRequest,filterRequest,filterRef,varRequestFilter} = UseRequest();

    return (
        <>
            <div className=" bg-white shadow-md rounded-md mb-3 flex justify-between item-center py-3 px-3">
               <input type="text" name="" id="searchByName" placeholder="search by name"
                      className="bg-gray-200 px-3 py-2 rounded-md !w-96"
                      ref={filterRef}
                      onChange={filterRequest}
               />

                <Link to="/private/request/new" className="bg-green-600 rounded-md text-white px-3 py-2"  >
                    New request
                </Link>

            </div>
            <div className=" bg-white shadow-md rounded-md">
                <RequestComponent
                    requests={varRequestFilter.length ?  varRequestFilter :  varRequest}
                    sortByStatusRequest={sortByStatusRequest}
                    sortByDateRequest={sortByDateRequest}/>
            </div>
        </>
    )
}
export default Request
