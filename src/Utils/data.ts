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
 const UPDATE_DECLARATION_STATUS = "UPDATE_DECLARATION_STATUS";

 const INITIAL_STATE = {declaration:[]}
 export {
            NAV_LINK,
            UPDATE_DECLARATION,
            INITIAL_STATE,
            UPDATE_DECLARATION_STATUS
        }



