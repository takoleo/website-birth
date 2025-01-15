import {INITIAL_STATE, UPDATE_DECLARATION, UPDATE_DECLARATION_STATUS} from "@/Utils";

function ApplicationReducer(state:any=INITIAL_STATE, action:any){

    const {type,data} = action || {};
    switch (type){
        case UPDATE_DECLARATION:
            state ={
                ...state,
                declarations:data
            }
            break;
        default:
            break;

        case UPDATE_DECLARATION_STATUS:
                const {id: idToUpdate, status} =data;
                const declarations = state.declarations;

                const filteredDeclaration = declarations.filter(
                      ({id}: {id: string}) => id === idToUpdate);

                const declarationToUpdate = filteredDeclaration[0];

                const declarationToKeep = declarations.filter(
                    ({id}: {id: string}) => id !== idToUpdate)

                state ={
                    ...state,
                    declarations:[...declarationToKeep,{
                        ...declarationToUpdate,
                        status:status,

                    },]
                };
                break;
    }
    return state;
}

export {ApplicationReducer}
