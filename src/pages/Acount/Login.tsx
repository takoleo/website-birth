import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";
import {SubmitHandler, useForm} from "react-hook-form";
import {create} from "@/services/indexe.ts";
import {useContext} from "react";
import {GlobalApplicationContext} from "@/context/global/GlobalApplicationContextProvider.tsx";
import {useMutation} from "@tanstack/react-query";

const REQUIRED_FIELD = "This field is required";

type Credentials = {
    email: string;
    password: string;
}

const schema = yup
    .object({
            email: yup.string().required(REQUIRED_FIELD),
            password: yup.string().required(REQUIRED_FIELD),
        }).required()

function Login() {
    const {set_token} = useContext(GlobalApplicationContext)

    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm<Credentials>({
        resolver: yupResolver(schema),
    });

//===================================== post login using react query=======================================//
    const mutation = useMutation({
        mutationFn: (credentials:Credentials)=>create("sign-in",credentials),
        onSuccess: async (response:Response) => {
            const { bearer:token } = await  response.json()
            set_token({token});
            reset();
        },
    })


    console.log(mutation)
    const onSubmit: SubmitHandler<Credentials> = async (credentials) =>{
        mutation.mutate(credentials)
        // const response = await create ("sign-in",Credentials);
        // const {status} = response;
        // const { bearer } = await  response.json()
        //
        // if(status === 200){
        //     set_token ({token: bearer});
        //     reset();

        }

//================================================================================================//
        return (
            <div className="flex flex-col justify-between md:justify-center">
                <h1 className="p-4 font-bold text-4xl text-center text-blue-800 md:hidden">MY BIRTHS</h1>


                <div className="w-3/4 mx-auto">
                    <h1 className="mb-2 text-2xl font-bold text-center ">Login</h1>
                    <form onSubmit={handleSubmit(onSubmit)}>

                        <div className="form-field">
                            <label htmlFor="email"></label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Email"
                            {...register("email",)}
                        />
                        <p className="text-red-600">{errors.email?.message}</p>
                    </div>

                    <div className="form-field">
                        <label htmlFor="password"></label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Password"
                            {...register("password",)}
                        />
                        <p className="text-red-600">{errors.password?.message}</p>
                    </div>
                    <button type="submit">Save</button>

                    </form>
            </div>
            <p className="p-4 text-center md:hidden"> &copy; -- {new Date().getDate()} / {new Date().getFullYear()} --
                Leonel.tech</p>
        </div>
    )
}
export default Login
