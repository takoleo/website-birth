import {Declaration} from "@/types/Declaration";
import {useReducer, useState} from "react";
import * as React from "react";
import {INITIAL_STATE, UPDATE_DECLARATION, UPDATE_DECLARATION_STATUS} from "@/Utils";
import {ApplicationReducer} from "@/context/ApplicationReducer";
import declarations from "@/pages/Declarations";

type StateData = {
    declarations :Declaration[];
};

type Props={
    state:StateData;
    updateDeclaration: (declarations:Declaration[])=>void; //question: is that a function
    updateDeclarationStatus: ({id,status}:{id:string,status:string})=>void; //question: is that a function
}
//create a context
export const ApplicationContext = React.createContext<Props>({} as Props );

//mettre a dispositon le contexte
function ApplicationContextProvider({children}:any) { // children are all pages or components and hook in my app

   // const [state,setState] = useState<StateData>({declarations: []});

     const [state, dispatch] = useReducer(ApplicationReducer,INITIAL_STATE);

    const updateDeclaration = (declarations:Declaration[])=>{
        dispatch({type: UPDATE_DECLARATION, data:declarations});
    };

  /*====================== Methode qui permet de mettre à jour une declaration ==============================*/

    const updateDeclarationStatus = ({id,status}: {id:string, status:string})=>{
        dispatch({type: UPDATE_DECLARATION_STATUS, data: {id,status}});
    };
  /*=========================================================================================================*/

    return (
        <ApplicationContext.Provider value={{state,updateDeclaration,updateDeclarationStatus}}>
            {children}
        </ApplicationContext.Provider>
    )
}
export default ApplicationContextProvider
