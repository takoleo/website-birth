import {Company} from "./company.ts";
import {Profile} from "./Profiles.ts";

export  type Request= {
    id:string;
    comment:string|number;
    picture:string
    status:string;
    compagny: Company;
    firstParent: Profile;
    secondParent:Profile;
    registered:string;
    child:Profile;
    parent:Profile
}
