
import {useDeclaration} from "@/hooks/use-declarations/useDeclaration";
import DeclarationComponent from "@/component/declarationComponent/DeclarationComponent";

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

        const {declaration,sortByStatus,sortByDate}=useDeclaration();

        return (
            <div className=" bg-white shadow-md rounded-md">
                <DeclarationComponent
                    declaration={declaration}
                    sortByStatus={sortByStatus}
                    sortByDate={sortByDate}
                />
            </div>
        )
}

export default Declarations


