
import {Request} from "@/types/Request";
import RequestItems from "@/component/RequestComponent/RequestItems";
import { BiSort } from "react-icons/bi";



    type Props = {
        requests: Request[];
        sortByStatusRequest: ()=> void;
    }

    function RequestComponent(props:Props) {
      const  {requests,sortByStatusRequest} = props

        return (
            <>
                <article className="grid grid-cols-12 w- items-center p-2">
                    <span className={`font-bold  p-2 `}>Date</span>
                    <span className={`font-bold   p-2  col-span-2`} >Child</span>
                    <span className={`font-bold  p-2`}>Dateofbirth</span>
                    <span className={`font-bold  p-2`}>Hospital</span>
                    <span className={`font-bold  p-2 col-span-2`} >Parent 1</span>
                    <span className={`font-bold  p-2 col-span-2`} >Parent 2</span>

                    <button type="button" onClick={()=>sortByStatusRequest()} className={`font-bold  p-2 text-center flex justify-between items-center`}>
                        Status
                     <BiSort/>
                    </button>

                    <span className={`font-bold  p-2 col-span-2 text-center`}>Action</span>
                </article>

                    {requests.map((item:Request,index:number) =>(
                        <RequestItems requests={item} index={index} key={item.id}/>
                    ))}

            </>
        )

    }

    export default RequestComponent
