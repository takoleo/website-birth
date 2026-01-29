import {formatDate} from "@/Utils";
import ActionButton from "@/shared/ActionButton";
import StatusBadge from "@/shared/StatusBadge";
import {Declaration} from "@/types/Declaration";
import Debug from "@/shared/Debug.tsx";

type Props = {
                 declaration: Declaration;
                 index: number;
                 action:(data:{id:string, status:string })=>void; // question
             }

function DeclarationItems({declaration:item,action, index}:Props) {

//=========================return a date registration ========================================//
    const getLastStatus = (declarations:any)=>{
        const status= declarations.statuses.sort(
            ( { registered } : { registered: Date }) => registered)[0];
        const {status :  { name },} = status;
        return name;

    };

//===================================================================================================//


//=========================get by filter  a date registration ========================================//
    const getDate = (declarations:any)=>{
       const status= declarations.statuses.filter((item:any)=>{
               const { status: {name},}=item;
               return name.toUpperCase() === "NEW"
        })[0];
       return status ? status.registered :null;
    }

//==============================================================================================



    return (
        <article  className={`grid grid-cols-12 border-t border-gray-300 col-span-2 items-center ${index % 2 === 0? 'bg-gray-200':null}`}>

            <span  className={` p-2`}>

                {formatDate(getDate(item))}</span>

            <span   className={` p-2 col-span-2 flex flex-col`} >
                            <span >{item.child.firstName}</span>
                            <span className="uppercase">{item.child.lastName}</span>
            </span>

            <span className={` p-2`}>{item.child.birthDate?formatDate(item.child.birthDate):"N/A"}</span>

            <span className={` p-2`}>
                <span >{item.company.name}</span>
            </span>

            <span className={` p-2 col-span-2 flex flex-col`} >
                            <span >{item.firstParent ? item?.firstParent.firstName : ""}</span>
                            <span className="uppercase">{item.firstParent.lastName}</span>
            </span>


            <span className={` p-2 col-span-2 flex flex-col`} >
                            <span >{item.secondParent.firstName}</span>
                            <span className="uppercase">{item.secondParent.lastName}</span>
            </span>

             <StatusBadge status={getLastStatus(item)}/>

            <ActionButton classes="p-2  col-span-2 flex-col"  action={action}  id={`${item.id}`}>
            </ActionButton>

        </article>

    )
}

export default DeclarationItems
