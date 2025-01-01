import {Request} from "@/types/Request";
import {useEffect, useState} from "react";
import {searchRequestFromJsonDb} from "@/services/requestService";


function UseRequest() {
const [varRequest, setVarRequest] = useState<Request[]>([]);
          const getRequests= async ()=>{
              const data = await searchRequestFromJsonDb('request')
              setVarRequest(data);
          }


            useEffect(() => {
                getRequests();
            }, []);

          return {varRequest};
}

export {UseRequest};
