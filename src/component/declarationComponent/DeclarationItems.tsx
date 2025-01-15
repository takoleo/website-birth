import {formatDate, getStatusColors, getStatusLabel} from "@/Utils";
import ActionButton from "@/shared/ActionButton";
import StatusBadge from "@/shared/StatusBadge";
import {Declaration} from "@/types/Declaration";
import actionButton from "@/shared/ActionButton";

type Props = {
                 declaration: Declaration;
                 index: number;
                 action:(data:{id:string, status:string })=>void; // question
             }

function DeclarationItems({declaration:item,action, index}:Props) {
    return (
        <article  className={`grid grid-cols-12 border-t border-gray-300 col-span-2 items-center ${index % 2 === 0? 'bg-gray-200':null}`}>

            <span  className={` p-2`}>{item.registered? formatDate(item.registered): null}</span>

            <span   className={` p-2 col-span-2 flex flex-col`} >
                            <span >{item.child.firstName}</span>
                            <span className="uppercase">{item.child.lastName}</span>
            </span>

            <span className={` p-2`}>{item.child.birthDate?formatDate(item.child.birthDate):null}</span>

            <span className={` p-2`}>
                            <span >{item.compagny.name}</span>
            </span>

            <span className={` p-2 col-span-2 flex flex-col`} >
                            <span >{item.firstParent.firstName}</span>
                            <span className="uppercase">{item.firstParent.lastName}</span>
            </span>


            <span className={` p-2 col-span-2 flex flex-col`} >
                            <span >{item.secondParent.firstName}</span>
                            <span className="uppercase">{item.secondParent.lastName}</span>
            </span>

             <StatusBadge status={item.status}/>

            <ActionButton classes="p-2  col-span-2 flex-col"  action={action}  id={`${item.id}`}>
            </ActionButton>

        </article>
    )
}

export default DeclarationItems
