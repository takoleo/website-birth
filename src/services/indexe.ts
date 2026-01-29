
// const  host ="http://localhost:8080"; //replace by proxy

import axios from "axios";

type Params ={
    path: string,
    token?: string
}


/*=========================== post =========================*/
const create = async (url:string,body:any)=>{
    const response =await fetch(`/api/${url}`,
        {
            headers:{'accept':'application/json','content-type':'application/json'},
            body: JSON.stringify(body),
            method:'POST'
        }
    )
    return response;

}
//
// const searchFromJsonDb =async ({path, token}:Params) =>{
//     const response = await fetch(
//         `/api/${path}`,
//         {
//             headers:{
//                 'accept':'application/json',
//                 'Authorization':`Bearer ${token}`
//             }
//         }
//     );
//     const data =await  response.json();
//     console.log(data)
//     return data;
//



const searchFromJsonDb =async ({path, token}:Params) =>{
    const {data} = await axios({
        method: 'GET',
        url: `/api/${path}`,
        headers:{
            'accept':'application/json',
            'Authorization':`Bearer ${token}`
    }
        }
    );

    console.log(data)
    return data;

}

    const createDeclaration = async ({url,token,body}:any)=>{
        const response =await axios({
            method:'POST',
            url:`/api/${url}`,
            data:
            body,
            headers:{ 'accept':'application/json',
                          'content-type':'application/json',
                          'Authorization':`Bearer ${token}`},

        }
        )
        console.log(response)
        return response;
}

const partialUpdate = async ({path,token,body}:any)=>{
    const response =await axios({
            method:'PATCH',
            url:`/api/${path}`,
            data:
            body,
            headers:{ 'accept':'application/json',
                'content-type':'application/json',
                'Authorization':`Bearer ${token}`},
        }
    )
    return response;
}
export {searchFromJsonDb,create ,createDeclaration,partialUpdate};
