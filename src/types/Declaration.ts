import {Company} from "./company.ts";
import {Profile} from "./Profiles.ts";
import {Child} from "@/types/child";

export  type Declaration= {
    id?:string|number;
    comment?:string|number;
    picture?:string
    status:string;
    company: Company;
    firstParent?: Profile;
    secondParent:Profile;
    registered:string;
    child:Child;
}
