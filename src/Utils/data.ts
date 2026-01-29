 const NAV_LINK = [
         {
             to:'/private/declaration',
             label: 'The declarations.'
         },
         {
             to:'request',
             label: 'The request.'
         },
         {
             to:'/private/profiles',
             label: 'The people.'
         },
         {
             to:'/private/notification',
             label: 'The mail.'
         }
 ]

 const UPDATE_DECLARATION = "UPDATE_DECLARATION";
 const UPDATE_REQUEST = "UPDATE_REQUEST";

 const UPDATE_DECLARATION_STATUS = "UPDATE_DECLARATION_STATUS";
 const UPDATE_REQUEST_STATUS = "UPDATE_REQUEST_STATUS";
 const INITIAL_STATE = {declarations:[]} //empty table

 export {
            NAV_LINK,
            UPDATE_DECLARATION,
            UPDATE_REQUEST,
            INITIAL_STATE,
            UPDATE_DECLARATION_STATUS,
            UPDATE_REQUEST_STATUS
        }



