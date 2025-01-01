
import {Request} from "@/types/Request";
import RequestItems from "@/component/RequestComponent/RequestItems";



type Props = {
    requests: Request[];
}

function RequestComponent(props:Props) {
  const  {requests} = props
    console.log(requests);

    return (
        <>
        <article className="grid grid-cols-12 w- items-center p-2">
            <span className={`font-bold  p-2 `}>Date</span>
            <span className={`font-bold   p-2  col-span-2`} >Child</span>
            <span className={`font-bold  p-2`}>Dateofbirth</span>
            <span className={`font-bold  p-2`}>Hospital</span>
            <span className={`font-bold  p-2 col-span-2`} >Parent 1</span>
            <span className={`font-bold  p-2 col-span-2`} >Parent 2</span>
            <span className={`font-bold  p-2 text-center`}>Status</span>
            <span className={`font-bold  p-2 col-span-2 text-center`}>Action</span>

        </article>

            {requests.map((item:Request,index:number) =>(
                <RequestItems requests={item} index={index} key={item.id}/>
            ))}

            </>
    )

}

export default RequestComponent

/*{declaration.map((item:Declaration,index:number) =>(
    <DeclarationItems declaration={item} index={index} key={item.id}/>
))}*/
