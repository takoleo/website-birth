
// type des property
import {getStatusLabel, STATUS} from "@/Utils";

type Props = {
                id:string,
                classes: string;
                children?: React.ReactElement
                action: (data: {id:string, status:string })=>void;
              }

function ActionButton({classes, action,id}: Props) {

    return (
              <div className={`${classes}`}>
                      <select  onChange={(event:any) =>{
                            const status= event.target.value;
                            action({id:id,status:status})
                      }}>
                          <option>Select the status</option>
                                    {STATUS.map((item:string)=>(
                                        <option value={item} key={`${id}-${item}`}>
                                            {getStatusLabel(item)}
                                        </option>
                          ))}
                      </select>
              </div>
    );
}
export default ActionButton
