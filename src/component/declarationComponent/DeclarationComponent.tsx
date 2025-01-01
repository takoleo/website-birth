import {Declaration} from "@/types/Declaration";

import DeclarationItems from "@/component/declarationComponent/DeclarationItems";

type Props = {
    declaration: Declaration[];
}


function DeclarationComponent(props: Props) {
             const {declaration} = props
            console.log(declaration)

        return (
               <>
                <article className="grid grid-cols-12 items-center p-2">
                    <span className={`font-bold  p-2 `}>Date</span>
                    <span className={`font-bold  p-2  col-span-2`} >Child</span>
                    <span className={`font-bold  p-2`}>Dateofbirth</span>
                    <span className={`font-bold  p-2`}>Hospital</span>
                    <span className={`font-bold  p-2 col-span-2`} >Parent 1</span>
                    <span className={`font-bold  p-2 col-span-2`} >Parent 2</span>
                    <span className={`font-bold  p-2 text-center`}>Status</span>
                    <span className={`font-bold  p-2 col-span-2 text-center`}>Action</span>
                </article>

                {declaration.map((item:Declaration,index:number) =>(
                    <DeclarationItems declaration={item} index={index} key={item.id}/>
                ))}
        </>
    )
}

export default DeclarationComponent
