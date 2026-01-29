import {createContext, useEffect, useReducer} from "react";
import {Declaration} from "@/types/Declaration.ts";
import {Request} from "@/types/Request.ts";
import GlobalApplicationReducer from "@/context/global/GlobalApplicationReducer.ts";
import {APPLICATION_STATE, DELETE_TOKEN, LOGOUT, SET_TOKEN, UPDATE_DECLARATION} from "@/Utils";

type User={
    role:string;
}

type StateProps ={
    title: string;
    token?:string;
    user?:User;
    declaration: Declaration[]
    requests:Request[]
}



type Props={
    state:StateProps;
    setRequests: (data: any)=> void;
    updateRequestStatus: (data: any)=> void;
    requestFilter?:string;
    updateTitle: (data: any)=> void;
    updateDeclarations: (data: any)=> void;
    filterRequest: (data: any)=> void;
    set_token: (data: any)=> void;
    delete_token: ()=> void;// le delete ne prendra rien
    logout: ()=> void;// le delete ne prendra rien
    SET_CURRENT_USER: (data: any)=> void;
};

export const GlobalApplicationContext = createContext<Props>({} as Props)
function GlobalApplicationContextProvider({children}:any) {


// ===============================useReducer========================================
   const [state, dispatch]= useReducer(GlobalApplicationReducer,APPLICATION_STATE); // le state contient le resultat final tu reducer et le dispacth envoie les données a traiter au reducer

// =================================================================================

    const setCurrentUser =(data:any)=>{
        dispatch({type: "SET_CURRENT_USER",data})
    };
    const updateTitle =(data:any)=>{
        dispatch({type: "UPDATE_TITLE",data})
    };

    const setRequests =({requests}:StateProps)=>{
        dispatch({type: "SET_REQUEST",data:requests})
    };

    const updateRequestStatus = (data:any)=>{
        dispatch({type: "SET_REQUEST_STATUS",data})

    }

    const filterRequest = (data:any)=>{
        dispatch({type: "FILTER_REQUEST",data})

    }

   const  set_token= (data: any)=> {
       dispatch({type: SET_TOKEN,data});
   };

    const  logout= ()=> {
        dispatch({type: LOGOUT});
    };

  const   delete_token= ()=> {
      dispatch({type: DELETE_TOKEN});
  };

    const updateDeclarations = (declarations:Declaration[])=>{
        dispatch({type: UPDATE_DECLARATION, data:declarations});

    };

  useEffect(()=>{
      dispatch({})
      }, []) //toujours tombe dans le default pour recuperer les donner qui sont dans mon projet

    return (
        <GlobalApplicationContext.Provider value={{state,
            updateTitle,
            setRequests,
            updateRequestStatus,
            filterRequest,
            set_token,
            delete_token,
            updateDeclarations,
            logout,
            setCurrentUser,
        }}>
            {children}
        </GlobalApplicationContext.Provider>

    )
}
export default GlobalApplicationContextProvider
