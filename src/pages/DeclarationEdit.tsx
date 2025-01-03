import {SubmitHandler, useForm} from "react-hook-form";
import {Profile} from "@/types/Profiles";


function DeclarationEdit() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<Profile>()

    const onSubmit: SubmitHandler<Profile> = (data) => console.log(data)

    return (

            <article className="bg-white shadow-md rounded-md w-1/2 mx-auto p-4">
                <h1 className="mb-2 text-xl font-bold ">Declare a birth</h1>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <h3 className="border-b border-gray-900">Child Details</h3>
                    <div className="form-field">
                        <label htmlFor="child-firstname">Firstname</label>
                        <input
                            type="text"
                            id="child-firstname"
                            placeholder="child firstname"
                            {...register("firstName",{required:true})}
                        />
                        {errors.firstName && (<p className="text-red-600">This field is required</p>)}

                    </div>

                    <div className="form-field">
                        <label htmlFor="child-firstname">Lastname</label>
                        <input
                            type="text"
                            id="child-Lastname"
                            placeholder="child Lastname"
                            {...register("lastName",{required:true})}
                        />
                        {errors.lastName && (<p className="text-red-600">This field is required</p>)}
                        <p className="text-red-600"></p>
                    </div>

                    <div className="form-field ">
                        <label htmlFor="Date of birth">Date of birth</label>

                            <div className="flex justify-between items-center gap-2">
                                    <input
                                        type="date"
                                        id="Date of birth"
                                        {...register("birthDate",{required:true})}

                                    />

                                    <input
                                        type="time"
                                        id="birth of time"
                                        {...register("birthTime",{required:true})}
                                    />
                            </div>
                        {errors.birthDate && (<p className="text-red-600">Date of birth  is required</p>)}
                        {errors.birthTime && (<p className="text-red-600">Time of birth  is required</p>)}

                        <p className="text-red-600"></p>
                    </div>

                    <button type="submit">Save</button>
                </form>

            </article>


    )
}

export default DeclarationEdit
