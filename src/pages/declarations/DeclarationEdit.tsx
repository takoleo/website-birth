import {SubmitHandler, useForm} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import {Declaration} from "@/types/Declaration.ts";
import {create, createDeclaration} from "@/services/indexe.ts";
import {useContext, useState} from "react";
import {Link} from "react-router-dom";
import {useMutation} from "@tanstack/react-query";
import {GlobalApplicationContext} from "@/context/global/GlobalApplicationContextProvider.tsx";
const REQUIRED_FIELD = "This field is required";


const schema = yup
    .object({
        comment: yup.string(),
        picture: yup.string(),
        status: yup.string().required(REQUIRED_FIELD).default("NEW"),
        registered: yup.string().required(REQUIRED_FIELD).default(`${new Date().toLocaleString()}`),
        company: yup.object({
            name: yup.string().required(REQUIRED_FIELD),
            address: yup.object( {
                street: yup.string().required(REQUIRED_FIELD),
                city: yup.string().required(REQUIRED_FIELD),
                zip: yup.string().required(REQUIRED_FIELD),
                country: yup.string().required(REQUIRED_FIELD),
    }),
        }),
        child: yup.object({
            civility: yup.string().required(REQUIRED_FIELD),
            firstName: yup.string().required(REQUIRED_FIELD),
            lastName: yup.string().required(REQUIRED_FIELD),
            birthDate: yup.string().required(REQUIRED_FIELD),
            birthTime: yup.string().required(REQUIRED_FIELD),
        }),
        // firstParent: yup.object({
        //     civility: yup.string().required(REQUIRED_FIELD),
        //     firstName: yup.string().required(REQUIRED_FIELD),
        //     lastName: yup.string().required(REQUIRED_FIELD),
        //     email: yup.string().required(REQUIRED_FIELD),
        //     phone: yup.string().required(REQUIRED_FIELD),
        //
        //
        // }),

        secondParent: yup.object({
            civility: yup.string().required(REQUIRED_FIELD),
            firstName: yup.string().required(REQUIRED_FIELD),
            lastName: yup.string().required(REQUIRED_FIELD),
            email: yup.string().required(REQUIRED_FIELD),
            phone: yup.string().required(REQUIRED_FIELD),

        })

    })
    .required()
function DeclarationEdit() {
    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm<Declaration>({
        resolver: yupResolver(schema),
    });

    const {updateTitle, state:{token}}=useContext(GlobalApplicationContext)


   // const [display,setDisplay] = useState("FORM")// hook to save and return to the list od declaration

    const mutation = useMutation({
        mutationFn: (declaration:Declaration)=>createDeclaration({url: "declarations",token,  body: declaration}),
        onSuccess: () => {
            reset();
        },
    })


    console.log(mutation)
    const onSubmit: SubmitHandler<Declaration> =async (declaration) =>{
        const {
            child : {birthDate,birthTime},
        }=declaration;

        const finalBirthDate = new Date(birthDate);
         finalBirthDate.setHours(Number(birthTime?.split(":")[0]));
         finalBirthDate.setMinutes(Number(birthTime?.split(":")[1]));

        const finalDeclaration ={
            ...declaration,
            child:{
                ...declaration.child,
                birthDate: finalBirthDate.toISOString(),
            },
        }
        console.log(finalDeclaration)
        mutation.mutate(finalDeclaration)
        // const response = await create ("sign-in",Credentials);
        // const {status} = response;
        // const { bearer } = await  response.json()
        //
        // if(status === 200){
        //     set_token ({token: bearer});
        //     reset();
    }

    // const onSubmit: SubmitHandler<Declaration> =async (data) =>{
    //     console.log(data)
    //     // const response = await create ("declaration",data);
    //     // const {status} = response;
    //     //
    //     // if(status === 201){
    //     //     reset();
    //     //     setDisplay("SUCCESS")
    //     // }
    // }



    return (

            <article className="bg-white shadow-md rounded-md w-1/2 mx-auto p-4">

                {(mutation.isIdle || mutation.error)  ? (
                    <>
                        <h1 className="mb-2 text-xl font-bold text-center ">Declare a birth</h1>
                        <form onSubmit={handleSubmit(onSubmit)}>

                            {/* CHILD*/}

                            <h3 className="border-b border-gray-900">Child Details</h3>

                            <div className="form-field">
                                <label htmlFor="child-civility">Civility</label>
                                <select {...register("child.civility")} id="child-civility">
                                    <option value="">Select</option>
                                    <option value="MR">Sir</option>
                                    <option value="MRS">Madam</option>
                                    <option value="Miss">Miss</option>
                                </select>
                                {(<p className="text-red-600">{errors.child?.civility?.message}</p>)}
                            </div>

                            <div className="form-field">
                                <label htmlFor="child-firstname">Firstname</label>
                                <input
                                    type="text"
                                    id="child-firstname"
                                    placeholder=" Child's first name"
                                    {...register("child.firstName",)}
                                />
                                <p className="text-red-600">{errors.child?.firstName?.message}</p>
                            </div>

                            <div className="form-field">
                                <label htmlFor="child-Lastname">Lastname</label>
                                <input
                                    type="text"
                                    id="child-Lastname"
                                    placeholder="Child's  last name"
                                    {...register("child.lastName",)}
                                />
                                {(<p className="text-red-600">{errors.child?.lastName?.message}</p>)}
                            </div>

                            <div className="form-field ">
                                <label htmlFor="Date of birth">Date of birth</label>

                                <div className="flex justify-between items-center gap-2">
                                    <input
                                        type="date"
                                        id="Date of birth"
                                        {...register("child.birthDate")}

                                    />
                                    <input
                                        type="time"
                                        id="birth of time"
                                        {...register("child.birthTime")}
                                    />
                                </div>
                                {(<p className="text-red-600">{errors.child?.firstName?.message}</p>)}

                                <p className="text-red-600"></p>
                            </div>


                            {/*/!*PARENT 1*!/*/}

                            {/*<h2 className="border-b border-gray-900 mt-5 font-bold text-center">First parent Details</h2>*/}
                            {/*<div className="form-field">*/}
                            {/*    <label htmlFor="parent-civility">Civility</label>*/}
                            {/*    <select {...register("firstParent.civility")} id="parent-civility">*/}
                            {/*        <option value="">Select</option>*/}
                            {/*        <option value="MR">Sir</option>*/}
                            {/*        <option value="MS">Madam</option>*/}
                            {/*        <option value="MRS">Miss</option>*/}
                            {/*    </select>*/}
                            {/*    { (  <p className="text-red-600">{errors.firstParent?.civility?.message}</p>)}*/}
                            {/*</div>*/}

                            {/*<div className="form-field">*/}
                            {/*    <label htmlFor="firstParent-firstname">Firstname</label>*/}
                            {/*    <input*/}
                            {/*        type="text"*/}
                            {/*        id="firstParent-firstname"*/}
                            {/*        placeholder=" firstname"*/}
                            {/*        {...register("firstParent.firstName",)}*/}
                            {/*    />*/}
                            {/*    <p className="text-red-600">{errors.firstParent?.firstName?.message}</p>*/}
                            {/*</div>*/}

                            {/*<div className="form-field">*/}
                            {/*    <label htmlFor="firstParent-Lastname">Lastname</label>*/}
                            {/*    <input*/}
                            {/*        type="text"*/}
                            {/*        id="firstParent-Lastname"*/}
                            {/*        placeholder=" Lastname"*/}
                            {/*        {...register("firstParent.lastName",)}*/}
                            {/*    />*/}
                            {/*    { (<p className="text-red-600">{errors.firstParent?.lastName?.message}</p>)}*/}
                            {/*</div>*/}

                            {/*<div className="form-field">*/}
                            {/*    <label htmlFor="firstParent-email">Email</label>*/}
                            {/*    <input*/}
                            {/*        type="email"*/}
                            {/*        id="firstParent-email"*/}
                            {/*        placeholder="Parent email"*/}
                            {/*        {...register("firstParent.email",)}*/}
                            {/*    />*/}
                            {/*    <p className="text-red-600">{errors.firstParent?.email?.message}</p>*/}
                            {/*</div>*/}

                            {/*<div className="form-field">*/}
                            {/*    <label htmlFor="firstname-phone">Phone</label>*/}
                            {/*    <input*/}
                            {/*        type="tel"*/}
                            {/*        id="firstname-phone"*/}
                            {/*        placeholder="Parent phone"*/}
                            {/*        {...register("firstParent.phone",)}*/}
                            {/*    />*/}
                            {/*    <p className="text-red-600">{errors.firstParent?.phone?.message}</p>*/}
                            {/*</div>*/}


                            {/*PARENT 2*/}

                            <h2 className="border-b border-gray-900 mt-5 font-bold text-center">Second parent
                                Details</h2>
                            <div className="form-field">
                                <label htmlFor="secondParent-civility">Civility</label>
                                <select {...register("secondParent.civility")} id="secondParent-civility">
                                    <option value="">Select</option>
                                    <option value="MR">Sir</option>
                                    <option value="MRS">Madam</option>
                                    <option value="Miss">Miss</option>
                                </select>
                                {(<p className="text-red-600">
                                    {errors.secondParent?.civility?.message}</p>)}
                            </div>

                            <div className="form-field">
                                <label htmlFor="secondParent-Firstname">Firstname</label>
                                <input
                                    type="text"
                                    id="secondParent-Firstname"
                                    placeholder="Parent's first name"
                                    {...register("secondParent.firstName",)}
                                />
                                <p className="text-red-600">{errors.secondParent?.firstName?.message}</p>
                            </div>

                            <div className="form-field">
                                <label htmlFor="secondParent-LastName">Lastname</label>
                                <input
                                    type="text"
                                    id="secondParent-LastName"
                                    placeholder="Parent's last name"
                                    {...register("secondParent.lastName",)}
                                />
                                {(<p className="text-red-600">{errors.secondParent?.lastName?.message}</p>)}
                            </div>

                            <div className="form-field">
                                <label htmlFor="secondParent-email">Email</label>
                                <input
                                    type="email"
                                    id="secondParent-email"
                                    placeholder="Parent's email"
                                    {...register("secondParent.email",)}
                                />
                                <p className="text-red-600">{errors.secondParent?.email?.message}</p>
                            </div>

                            <div className="form-field">
                                <label htmlFor="secondParent-phone">Phone</label>
                                <input
                                    type="tel"
                                    id="secondParent-phone"
                                    placeholder="Parent's phone"
                                    {...register("secondParent.phone",)}
                                />
                                <p className="text-red-600">{errors.secondParent?.phone?.message}</p>
                            </div>

                            {/*Hospital*/}


                            <h3 className="border-b border-gray-900 mt-5 font-bold text-center">Place of birth
                                information</h3>


                            <div className="form-field">
                                <label htmlFor="company-name">Hospital's name</label>
                                <input
                                    type="text"
                                    id="company-name"
                                    placeholder=" Hospital's name"
                                    {...register("company.name")}
                                />
                                <p className="text-red-600">{errors.company?.name?.message}</p>
                            </div>


                            <div className="form-field">
                                <label htmlFor="company-street">Street</label>
                                <input
                                    type="text"
                                    id="company-street"
                                    placeholder="Street"
                                    {...register("company.address.street")}
                                />
                                <p className="text-red-600">{errors.company?.address?.street?.message}</p>
                            </div>
                            <div className="form-field">
                                <label htmlFor="company-Country">Country</label>
                                <input
                                    type=""
                                    id="company-Country"
                                    placeholder="Country"
                                    {...register("company.address.country")}
                                />
                                <p className="text-red-600">{errors.company?.address?.street?.message}</p>
                            </div>

                            <div className="form-field ">
                                <label htmlFor="company-zip"> Zip code and City </label>

                                <div className="flex justify-between items-center gap-2">

                                    <input
                                        type="text"
                                        id="company-zip"
                                        placeholder=" Zip"
                                        {...register("company.address.zip",)}

                                    />
                                    <p className="text-red-600">{errors.company?.address?.zip?.message}</p>

                                    <input
                                        type="text"
                                        id="company-city"
                                        placeholder=" City"
                                        {...register("company.address.city",)}
                                    />
                                    <p className="text-red-600">{errors.company?.address?.city?.message}</p>

                                </div>
                            </div>


                            <div className="form-field">
                                <label htmlFor="comment">Do you have some comment for Us?</label>
                                <textarea
                                    id="comment"
                                    placeholder=" Comment"
                                    {...register("comment",)}
                                ></textarea>
                                <p className="text-red-600">{errors.comment?.message}</p>
                            </div>

                            <button type="submit">Save</button>
                            {/*<pre>{JSON.stringify(errors, null, 2)}</pre>*/}
                        </form>
                    </>) : null}

                {mutation.isSuccess ? (
                    <article className="bg-white px-16 py-16 text-center ">
                        <h1 className="text-2xl mb-12 uppercase">Your birth has been registered successfully</h1>
                        <Link
                            to={`/private/declaration`}
                            className="border border-blue-600 text-black-600 px-6 py-4 mr-5 rounded-md hover:bg-blue-600 hover:text-white ">
                            Display declaration
                        </Link>

                    </article>
                ) : null}


            </article>

    )
}

export default DeclarationEdit
