import {
    INITIAL_STATE,
    UPDATE_DECLARATION,
    UPDATE_REQUEST,
    UPDATE_DECLARATION_STATUS,
    UPDATE_REQUEST_STATUS
} from "@/Utils";


function ApplicationReducer(state : any = INITIAL_STATE, action: any){

    const {type,data} = action || {};

    switch (type){
        case UPDATE_DECLARATION:
            state ={
                ...state,
                declarations:data
            }
            break;


        case UPDATE_REQUEST:
            state ={
                ...state,
                requests:data
            }
            break;


        case UPDATE_DECLARATION_STATUS:
            {   const {id: idToUpdate, status} =data;
                const declarations = state.declarations;// get all declarations

                const filteredDeclaration = declarations.filter(// with items
                      ({id}: {id: string}) => id === idToUpdate);

                const declarationToKeep = declarations.filter(
                    ({id}: {id: string}) => id !== idToUpdate);

                const declarationToUpdate = filteredDeclaration[0];// le status mis a jour est dans le tableau numeros 0

                state = {
                    ...state,
                    declarations:[...declarationToKeep,{
                        ...declarationToUpdate,
                        status:status,
                    },]
                };
                break; }


        case UPDATE_REQUEST_STATUS:
        {
            const {id: idRequestToUpdate, status} = data;
            const requests = state?.requests; // get all request

            const filteredRequest = requests.filter(
                ({id}: {id: string}) => id === idRequestToUpdate);

            const requestToKeep = requests.filter(
                ({id}: {id:string}) => id !== idRequestToUpdate);

            const requestToUpdate = filteredRequest[0];// le status mis a jour est dans le tableau numeros 0

            state = {
                ...state,
                requests:[...requestToKeep,{
                    ...requestToUpdate,
                    status: status,
                },]
            };
            break;


        }

    }
    return state;

}

export {ApplicationReducer}
