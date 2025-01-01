import {Declaration} from "@/types/Declaration";
import {Request} from "@/types/Request";
import {formatDate, getStatusColors, getStatusLabel} from "@/Utils";
import StatusBadge from "@/shared/StatusBadge";
import ActionButton from "@/shared/ActionButton";

type Props = {
    requests: Request;
    index: number;
}

function RequestItems({requests: item, index}:Props) {
    return (
        <article   className={`grid grid-cols-12 border-t border-gray-300 col-span-2 items-center ${index % 2 === 0? 'bg-gray-400':null}`}>
            <span  className={` p-2`}>{formatDate(item.registered)}</span>
            <span   className={` p-2 col-span-2 flex flex-col`} >
                            <span >{item.child.firstName}</span>
                                  <span className="uppercase">{item.child.lastName}</span>
                            </span>
            <span className={` p-2`}>{formatDate(item.child.birthDate)}</span>

            <span className={` p-2`}>
                                    <span >{item.compagny.name}</span>
                           </span>
            <span className={` p-2 col-span-2 flex flex-col`} >
                                    <span >{item.firstParent.firstName}</span>
                                    <span className="uppercase">{item.firstParent.lastName}</span>
                           </span>
            <span className={` p-2  col-span-2 flex flex-col`} >
                                    <span >{item.secondParent.firstName}</span>
                                    <span className="uppercase">{item.secondParent.lastName}</span>

                           </span>

            <StatusBadge status={item.status}/>

            <ActionButton  classes="p-2 col-span-2 flex-col" action={()=> null} >
                <span> Action </span>
            </ActionButton>

        </article>

    )
}

export default RequestItems
