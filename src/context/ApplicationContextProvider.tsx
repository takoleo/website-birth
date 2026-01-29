import {Declaration} from "@/types/Declaration";
import * as React from "react";
import {
    INITIAL_STATE,
    UPDATE_DECLARATION,
    UPDATE_DECLARATION_STATUS,
    UPDATE_REQUEST,
    UPDATE_REQUEST_STATUS
} from "@/Utils";
import {ApplicationReducer} from "@/context/ApplicationReducer";
import {Request} from "@/types/Request.ts";
import {useReducer} from "react";


type StateData = { // type de donné à manipuler dans le contexte et qui contient toute mes données
                        title: string;
                        declarations :Declaration[];
                        requests: Request [];
                 };

    type Props={ //proprietés qui contient toute mon application
                    state:StateData; //donnee de mon application
                    updateDeclarations: (declarations: Declaration[]) => void; // methode pour modifier mon application
                    updateRequest: (request: Request[]) => void;
                    updateDeclarationStatus: ({id,status}:{id:string,status:string}) => void; // methode pour modifier mon application
                    updateRequestStatus: ({id,status}:{id:string,status:string}) => void; // methode pour modifier mon application
               };

//create a context

// eslint-disable-next-line react-refresh/only-export-components
export const ApplicationContext = React.createContext<Props>({} as Props );
function ApplicationContextProvider({children}: any) { // children are all pages or components and hook in my app

     const [state, dispatch] = useReducer(ApplicationReducer, INITIAL_STATE);

     const updateDeclarations = (declarations:Declaration[])=>{
       dispatch({type: UPDATE_DECLARATION, data:declarations});

    };

    /*====================== Methode qui permet de mettre à jour une declaration ==============================*/

     const updateDeclarationStatus = ({id,status}: {id:string, status:string})=>{
         dispatch({type: UPDATE_DECLARATION_STATUS, data: {id,status}});
     };
   // console.log(state)
    /*=========================================================================================================*/


    /*=========================================================================================================*/
    const updateRequest = (requests:Request[])=>{
        dispatch({type: UPDATE_REQUEST, data:requests})
    }
    /*==========================================================================================================*/


    /*==========================================================================================================*/

    const updateRequestStatus = ({id, status}: {id:string, status: string})=>{
        dispatch({type: UPDATE_REQUEST_STATUS, data:{id, status}});
    };

    /*==========================================================================================================*/


    return (
        <ApplicationContext.Provider value= {{ state, updateDeclarations ,updateRequest ,updateDeclarationStatus,updateRequestStatus}}>
            {/*mettre le contexte a disposition de toute les pages et composant et hook de mon app avec le children*/}
            {children}
        </ApplicationContext.Provider>
    )
}
export default ApplicationContextProvider
