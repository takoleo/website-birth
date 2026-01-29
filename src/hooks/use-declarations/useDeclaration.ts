import {useContext, useEffect, useRef, useState} from "react";
import {Declaration} from "@/types/Declaration";
import {partialUpdate, searchFromJsonDb} from "@/services/indexe.ts";
import {GlobalApplicationContext} from "@/context/global/GlobalApplicationContextProvider.tsx";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";



function useDeclaration(){
    const queryClient =  useQueryClient();


    const {updateTitle, state:{token}}=useContext(GlobalApplicationContext)

    const {data}= useQuery({
        queryKey: ['declaration'],
        queryFn:()=> searchFromJsonDb({path: "declarations", token}),
        retry:2
    });


    const partialUpdateMutation = useMutation({
        mutationFn:({path,data}:any) => partialUpdate({path,token,body:data}),
        onSettled: ()=>{
            queryClient.invalidateQueries({queryKey:  ['declaration']})
        }
    });



    const {state ,updateDeclarations} = useContext(GlobalApplicationContext)
    const filterRef = useRef<any>();
    const [statusOrder, setStatusOrder] = useState(1);
    const [dateOrder, setDateOrder] = useState(1);
    const [declaration, setDeclaration] = useState<Declaration[]>(state.declarations);
    const [filteredDeclaration, setFilteredDeclaration] = useState<Declaration[]>([]);

    // const updateStatusWithOutContext = (data: {id:string, status:string})=>{
    //                      const toUpdate=declaration.filter(({id}:Declaration) => id=== data.id)[0];
    //                      const update = {...toUpdate, status: data.status}
    //                      const toKeep=declaration.filter(({id}:Declaration) => id !== data.id);
    //
    //
    //
    //    setDeclaration([...toKeep,update]);
    // }
    
    const updateStatus=(data: {id:string, status:string}) => { // je recupere les données qu'on veut mettre à jour
        partialUpdateMutation.mutate({path: `declarations/${data.id}/status`,data})

    };

                 const sortByDate = () => {

                    const sortedDateDeclaration = declaration.sort((itemOne:Declaration, itemTwo:Declaration)=>{

                        const {registered: itemOneDate} = itemOne;
                        const {registered: itemTwoDate} = itemTwo;
                        const jsDateOne = itemOneDate.split(" ")[0];
                        const jsDateTwo = itemTwoDate.split(" ")[0];
                        const result = new Date(jsDateOne).getTime() - new Date(jsDateTwo).getTime();
                                   setDateOrder(dateOrder* -1);

                            /*if(dateOrder===1){
                                setDateOrder(-1)
                            }else {
                                setDateOrder(1)
                            }

                            if(itemOneStatus===itemTwoStatus){
                                result= 0;
                            }else if (itemOneStatus>itemTwoStatus){
                                result=1;
                            }else {
                                result=  -1;
                            }*/

                            return result*dateOrder;
                    });
                    setDeclaration([...sortedDateDeclaration])

                }

                 const sortByStatus = () => {
                 const sortedDeclaration = declaration.sort((itemOne:Declaration, itemTwo:Declaration)=>{

                          const {status: itemOneStatus} = itemOne;
                          const {status: itemTwoStatus} = itemTwo;

                           let result = 0;

                           if(statusOrder===1){
                               setStatusOrder(-1)
                           }else {
                               setStatusOrder(1)
                           }

                           if(itemOneStatus===itemTwoStatus){
                               result= 0;
                           }else if (itemOneStatus>itemTwoStatus){
                               result=1;
                           }else {
                             result=  -1;
                           }
                          return result*statusOrder;
                    });

                 setDeclaration([...sortedDeclaration])

                }

                 const filterDeclaration = ()=>{
                       const currentRef= filterRef.current.value ||"";
                             if(currentRef.length >= 1){
                                    const  filteredDeclarations = declaration
                                        .filter((item:Declaration) =>{
                                            const {child:{ firstName, lastName },
                                            }=item;
                                                 return(
                                                      firstName.toLowerCase().indexOf(currentRef.toLowerCase()) > -1 ||
                                                      lastName.toLowerCase().includes(currentRef.toLowerCase())
                                                 );
                                        });
                                    setFilteredDeclaration([...filteredDeclarations])
                             }else {
                                    setFilteredDeclaration([...declaration])
                             }
                     };


                useEffect(()=>{
                    updateTitle({"title":"Declarations"});
                   // getDeclaration();
                   setDeclaration(data); // I put my data from db in declaration variable
                   updateDeclarations(data);//  I put my data from db in state variable in context
                },[data]);

                 return{
                          state,
                          declaration,
                          filterRef,
                          sortByStatus,
                          sortByDate,
                          filterDeclaration,
                          filteredDeclaration,
                          updateStatus
                       }
}

export {useDeclaration}
