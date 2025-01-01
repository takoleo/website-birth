import {getStatusColors, getStatusLabel} from "@/Utils";

function StatusBadge({status}: {status:string }) {
    return (
        <span className={` p-2 text-center ${getStatusColors(status)}`}> { getStatusLabel(status) }</span>

    )
}

export default StatusBadge
