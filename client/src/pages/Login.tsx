import { useActionState } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate, Link } from "react-router-dom"

type SignInState = {
    error: string | null
}

export default function Signin() {

    const auth = useAuth();

    if(!auth) {
        throw new Error('signup must be used in authContext')
    }

    const { signIn } = auth

    const naviagte = useNavigate()

    const signInAction = async (
        _prevState: SignInState,
        formData: FormData,
    ):Promise<SignInState> => {
        const email = formData.get('email') as string 
        const password = formData.get('password') as string 

        const result = await signIn(email, password)

        if(!result.success) {
            return { error: result.error || 'sign up failed'}
        }

        naviagte('/')
        return {error: null}
    }

    const [state, formAction, isPending] = useActionState(signInAction, {error: null})
    
    
return (
    <section className="h-screen flex flex-col items-center bg-[#fdfbe5]">
    <div className="w-screen h-35 bg-amber-950 p-5">
    <h1 className="text-[#ffff7c] text-[2rem] text-center font-bold">Sign in</h1>
    </div>
    <form action={formAction} className="flex flex-col justify-center items-center gap-2 bg-[#726F4E] h-[65%] w-[80%] xl:w-[60%] mt-10 xl:mt-14 py-20">
        <label htmlFor="email" className="text-[#ffff7c] text-[1.5em]" >Email</label>
        <input type="email" id="email" name="email" placeholder="johnsmith@gmail.com" className="text-left pl-2 bg-[#d0ca8b] py-2 w-[40%]" required/>
        <label htmlFor="password" className="text-[#ffff7c] text-[1.5em]">Password</label>
        <input type="password" id="password" name="password" placeholder="password"  className="text-left pl-2 bg-[#d0ca8b] py-2 w-[40%]" required/>

        {state.error && <p>{state.error}</p>}

        <p className="w-[40%] mt-5">Dont have an account yet?, make one <Link className="text-[#ffff7c] underline" to="/signup">here</Link></p>

        <button type="submit" className="bg-amber-950 hover:bg-amber-900 text-[#ffff7c] py-2 px-1 mt-5 w-[40%] mb-10">
            {isPending ?  'logging in' : 'login' }
            </button>
    </form>
    </section>
)
}