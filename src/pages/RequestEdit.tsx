import {useForm} from "react-hook-form";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";
import {useState} from "react";
import {Link} from "react-router-dom";
import {Simulate} from "react-dom/test-utils";
import reset = Simulate.reset;


type schemaProperties={
    date?:string,
    message?:string;
        child:{
            firstName:string;
            lastName:string;
            gender:string;
            birthDate:string;
        };
        parent:{
            firstName:string;
            lastName:string;
            gender?:string;
            email:string;
            phone:string;
            address:string;
        };

}
const ERROR_MESSAGE = "This field is required";

const schema =

    yup.object({
                            date: yup.string(),
                            message: yup.string(),
                            child: yup.object(
                                {
                                        gender: yup.string().required(ERROR_MESSAGE),
                                        firstName: yup.string().required(ERROR_MESSAGE),
                                        lastName: yup.string().required(ERROR_MESSAGE),
                                        birthDate: yup.string().required(ERROR_MESSAGE),

                                      }),

                             parent: yup.object(
                                 {
                                        address: yup.string().required(ERROR_MESSAGE),
                                        firstName: yup.string().required(ERROR_MESSAGE),
                                        lastName: yup.string().required(ERROR_MESSAGE),
                                        email: yup.string().required(ERROR_MESSAGE),
                                        phone: yup.string().required(ERROR_MESSAGE),
                                    })
    }).required()

function RequestEdit() {
    const [view, setView] =  useState("FORM");
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: yupResolver(schema),});




    const save = async (data:schemaProperties) => {
        console.log(data)
        const response = await fetch("http://localhost:8080/request",{
            headers:{
                "content-type":"application/json",
                Accept:"application/json",
            },
            body:JSON.stringify(data),
            method: "POST"
        });
        await response.json();
        setView("SUCCESS");
        reset();
    }
    return (

        <article className="bg-white shadow-md rounded-md w-1/2 mx-auto p-4">

            <h1 className="mb-2 text-xl font-bold italic ">request a birth certificate</h1>
            {view === "FORM" ? (<form onSubmit={handleSubmit(save)}>
                <h3 className="mb-2 text-xl font-bold mt-8 text-center">Child details</h3>

                {/*========================================================================================================================*/}
                <div className="form-field">
                    <label htmlFor="child-firstname">Child Firstname</label>
                    <input
                        type="text"
                        id="child-firstname"
                        placeholder="Firstname"
                        {...register("child.firstName")}
                    />
                    <p className="text-red-600">{errors.child?.firstName?.message}</p>
                    {/*{errors.firstName && (<p className="text-red-600">This field is required</p>)}*/}
                </div>


                <div className="form-field">
                    <label htmlFor="child-civility">Civility</label>
                    <select {...register("child.gender")} id="child-civility">
                        <option value="">Select</option>
                        <option value="MR">Sir</option>
                        <option value="MS">Madam</option>
                        <option value="MRS">Miss</option>
                    </select>
                    {(<p className="text-red-600">{errors.child?.gender?.message}</p>)}
                </div>
                {/*========================================================================================================================*/}

                {/*========================================================================================================================*/}
                <div className="form-field">
                    <label htmlFor="child-lastname"> Child Lastname</label>
                    <input
                        type="text"
                        id="child-lastname"
                        placeholder="LastName"
                        {...register("child.lastName")}
                    />
                    {/*{errors.lastName && (<p className="text-red-600">This field is required</p>)}*/}
                    <p className="text-red-600">{errors.child?.lastName?.message}</p>
                </div>
                {/*========================================================================================================================*/}


                {/*========================================================================================================================*/}
                <div className="form-field ">
                    <label htmlFor="Date of birth">Date of birth</label>


                    <input
                        type="date"
                        id="Date of birth"
                        {...register("child.birthDate")}
                    />
                    <p className="text-red-600">{errors.child?.birthDate?.message}</p>

                </div>
                {/*========================================================================================================================*/}
                <h1 className="mb-2 text-xl font-bold mt-8 text-center">Parent details</h1>
                {/*========================================================================================================================*/}


                <div className="form-field">
                    <label htmlFor="parent-firstName">Parent firstName</label>
                    <input
                        type="text"
                        id="parent-firstName"
                        placeholder="FirstName"
                        {...register("parent.firstName")}
                    />
                </div>
                <p className="text-red-600">{errors.parent?.firstName?.message}</p>

                <div className="form-field">
                    <label htmlFor="parent-lastName">Parent lastName</label>
                    <input
                        type="text"
                        id="parent-lastName"
                        placeholder="LastName"
                        {...register("parent.lastName")}
                    />
                </div>
                <p className="text-red-600">{errors.parent?.lastName?.message}</p>


                <div className="form-field">
                    <label htmlFor="parent-email">Parent Email</label>
                    <input
                        type="text"
                        id="parent-email"
                        placeholder="Email"
                        {...register("parent.email")}
                    />
                </div>
                <p className="text-red-600">{errors.parent?.email?.message}</p>


                <div className="form-field">
                    <label htmlFor="parent-Phone">Parent Phone</label>
                    <input
                        type="text"
                        id="parent-Phone"
                        placeholder="Phone"
                        {...register("parent.phone")}
                    />
                </div>
                <p className="text-red-600">{errors.parent?.phone?.message}</p>

                <div className="form-field">
                    <label htmlFor="parent-address">Parent address</label>
                    <input
                        type="text"
                        id="parent-address"
                        placeholder="Address"
                        {...register("parent.address")}
                    />
                    <p className="text-red-600">{errors.parent?.address?.message}</p>
                </div>


                <div className="form-field">
                    <label htmlFor="message">Do you have some message for Us?</label>
                    <textarea
                        id="message"
                        placeholder=" message"
                        {...register("message",)}
                    ></textarea>
                    <p className="text-red-600">{errors.message?.message}</p>
                </div>

                <button type="submit">Save</button>
                {/*<pre>{JSON.stringify(errors, null, 2)}</pre>*/}
            </form>): <article className="bg-white px-16 py-16 text-center ">
                <h1 className="text-2xl mb-12 uppercase">Your request has been registered successfully</h1>
                <Link
                    to={`/private/request`}
                    className="border border-blue-600 text-black-600 px-6 py-4 mr-5 rounded-md hover:bg-blue-600 hover:text-white ">
                    Display Request
                </Link>

            </article>}


        </article>
    )
}

export default RequestEdit
