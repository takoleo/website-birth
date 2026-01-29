import {
    APPLICATION_STATE,
    APPLICATION_STATE_KEY, DELETE_TOKEN,
    FILTER_REQUEST, INITIAL_STATE, LOGOUT, SET_CURRENT_USER,
    SET_REQUEST,
    SET_REQUEST_STATUS, SET_TOKEN,
    UPDATE_TITLE
} from "@/Utils";

function GlobalApplicationReducer(
    state:any=APPLICATION_STATE,
    action:any
)

{
     const {type, data} = action;
     const sessionState = sessionStorage.getItem(APPLICATION_STATE_KEY)

           if(sessionState){
               state = JSON.parse(sessionState);
           }

     switch (type){

         case SET_TOKEN:
             state = {...state, token: data.token};
             break;

         case SET_CURRENT_USER:
             { const {role} = data || {};
             state = {...state,user: {role} };
             break; }

         case DELETE_TOKEN:
             state = delete state.token;
             break;

         case UPDATE_TITLE:
            state = {...state, title: data.title};
             break;


         case SET_REQUEST:
             state = {...state, requests: data};
             break;

         case SET_REQUEST_STATUS:
             //const requests = state.requests;
             { const {requests} = state;
             const {id,status} = data;
             const requestToUpdate:Request = requests.filter( // filter methode always get the first element of the table so we must use [0] at the end
                 ({id:requestDbId}:Request)=> requestDbId === id
             )[0];

             const requestToKeep:Request[] = requests.filter( // filter methode always get the first element of the table so we must use [0] at the end
                 ({id:requestDbId}:any)=> requestDbId !== id
             );
             const updatedRequests = [...requestToKeep, {...requestToUpdate, status}]

             state={...state, requests:updatedRequests}


             break }

         case FILTER_REQUEST:
             state = {...state, requestFilter: data};

             break;

         case LOGOUT:
             state = INITIAL_STATE;
             break;
     }
     sessionStorage.setItem(APPLICATION_STATE_KEY,JSON.stringify(state))
        return state;
}

export default GlobalApplicationReducer
