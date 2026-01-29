import {useDeclaration} from "@/hooks/use-declarations/useDeclaration.ts";
import DeclarationComponent from "@/component/declarationComponent/DeclarationComponent.tsx";
import {Link} from "react-router-dom";
import Debug from "@/shared/Debug.tsx";
import PagesFilter from "@/shared/PagesFilter.tsx";

function Declarations() {

       /* const [declaration, setDeclaration] = useState<Declaration[]>([]);
        const search= async () =>{
            const response = await fetch("http://localhost:8080/declaration");
            const data = await response.json();
            setDeclaration(data);
        };

        useEffect(()=>{
         search();
        },[]);
*/

                    const {
                        filterRef,
                        state,
                        declaration,
                        sortByStatus,
                        sortByDate,
                        filterDeclaration,
                        filteredDeclaration,
                        updateStatus
                    }
                      =useDeclaration();

                       //  console.log(state)

        return (
                    <>
                        <PagesFilter
                            btnLabel="New declarations"
                            btnPath="/private/declaration/new"
                            inputPlaceHolder="Search by name"
                            action={()=> null}

                        />


                            {/*<div className=" bg-white shadow-md rounded-md mb-3 flex justify-between item-center py-3 px-3">*/}
                            {/*        <input  type="text" name="" id="searchByName" placeholder="Search by name"*/}
                            {/*                className="bg-gray-200 px-3 py-2 rounded-md !w-96"*/}
                            {/*                ref={filterRef}*/}
                            {/*                onChange={filterDeclaration}*/}
                            {/*        />*/}
                            {/*      <Link to={"/private/declaration/new"} className="bg-green-600 rounded-md text-white px-3 py-2"  >*/}
                            {/*              New declaration*/}
                            {/*      </Link>*/}
                            {/*</div>*/}

                            <div className=" bg-white shadow-md rounded-md">
                               {/* ====================================== this page calls declaration component ==========================================*/}
                                <DeclarationComponent
                                    declarations={declaration}
                                    //declarations={filteredDeclaration && filteredDeclaration.length ? filteredDeclaration :declaration}
                                    sortByStatus={sortByStatus}
                                    sortByDate={sortByDate}
                                    updateStatus={updateStatus}
                                />
                                {/*========================================================================================================================*/}
                            </div>
                          {/*<Debug data={declaration}/>*/}
                    </>
        )
}
export default Declarations


