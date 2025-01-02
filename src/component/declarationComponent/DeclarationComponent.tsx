import {Declaration} from "@/types/Declaration";

import DeclarationItems from "@/component/declarationComponent/DeclarationItems";
import { BiSort } from "react-icons/bi";

type Props = {
    declaration: Declaration[];
    sortByStatus: ()=> void;
    sortByDate: ()=> void;
}


function DeclarationComponent(props: Props) {
             const {declaration,sortByStatus,sortByDate} = props


        return (
               <>
                <article className="grid grid-cols-12 items-center p-2">

                    <button type="button"   onClick={sortByStatus} className={`font-bold  p-2 text-center flex justify-between items-center `}>
                            Date
                            <BiSort/>
                    </button>

                    <span className={`font-bold  p-2  col-span-2`} >Child</span>
                    <span className={`font-bold  p-2`}>Dateofbirth</span>
                    <span className={`font-bold  p-2`}>Hospital</span>
                    <span className={`font-bold  p-2 col-span-2`} >Parent 1</span>
                    <span className={`font-bold  p-2 col-span-2`} >Parent 2</span>
                    <button type="button"  onClick={()=>sortByStatus()} className={`font-bold  p-2 text-center flex justify-between items-center`}>
                        Status
                      <BiSort/>
                    </button>
                    <span className={`font-bold  p-2 col-span-2 text-center`}>Action</span>
                </article>

                {declaration.map((item:Declaration,index:number) =>(
                    <DeclarationItems declaration={item} index={index} key={item.id}/>
                ))}
        </>
    )
}

export default DeclarationComponent
