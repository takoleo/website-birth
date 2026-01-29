
// type des property
import {getStatusLabel, STATUS} from "@/Utils";
import {useContext} from "react";
import {GlobalApplicationContext} from "@/context/global/GlobalApplicationContextProvider.tsx";

type Props = {
                id:string;
                classes: string;
                children?: React.ReactElement
                action: (data: {id:string, status:string })=>void;
              }

function ActionButton({classes, action,id}: Props) {
  const {state:{ user: {role = ""}= {}},}=useContext(GlobalApplicationContext)
    return (
              <div className={`${classes}`}>
                      <select
                            onChange={(event:any) =>{
                            const status= event.target.value;
                            action({id: id, status});
                            //console.log(status);
                      }}>
                          <option>Select the status</option>
                          {STATUS[role as ("PUBLIC" | "AGENT"| "ADMINISTRATOR")].map((item:string)=>(
                              <option value={item} >
                                 {getStatusLabel(item)}
                              </option>
                          ))}
                      </select>
              </div>
    );
}
export default ActionButton
