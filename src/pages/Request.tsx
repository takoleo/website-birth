
import {Demands, formatDate, getStatusColors, getStatusLabel} from "../Utils";
import {UseRequest} from "@/hooks/use-request/useRequest";
import RequestComponent from "@/component/RequestComponent/RequestComponent";

function Request() {

    const {varRequest,sortByStatusRequest} = UseRequest();

    return (
        <div className=" bg-white shadow-md rounded-md">
            <RequestComponent
                              requests={varRequest}
                              sortByStatusRequest={sortByStatusRequest}
            />
        </div>
    )
}
export default Request
