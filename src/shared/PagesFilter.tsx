import  {useRef} from 'react'
import {Link} from "react-router-dom";

type Props ={
    btnLabel: string;
    inputPlaceHolder :string;
    btnPath: string;
    action?: (value: any)=> void;
};
function PagesFilter({  btnLabel,
                         inputPlaceHolder,
                         btnPath,
                         action:oneAction =() => null,
                         }:Props) {
    const filterRef = useRef<any>();
    const handleChange = ()=>{
           const value=filterRef.current.value;
            oneAction(value)
    };

        return (
                    <div className=" bg-white shadow-md rounded-md mb-3 flex justify-between item-center py-3 px-3">
                        <input
                            type="text"
                            name=""
                            id="searchByName"
                            placeholder={inputPlaceHolder}
                            className="bg-gray-200 px-3 py-2 rounded-md !w-96"
                            ref={filterRef}
                            onChange={handleChange}
                        />
                        <Link to={btnPath} className="bg-green-600 rounded-md text-white px-3 py-2">
                            {btnLabel}
                        </Link>
                    </div>
        )
}

export default PagesFilter
