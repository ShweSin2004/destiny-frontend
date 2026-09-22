'use client'
import { loginApi } from "@/api/login"
import { getSession } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function Auth() {

    const router = useRouter();

    const getSes = async () => {
        const res = await getSession()
        const email = res?.user.email

        if (email) {
            const response = await loginApi.login({ email })

            if (response.data.data!.role == "USER") {
                router.push('/services');
            }
            else if (response.data.data!.role == "ADMIN") {
                router.push('/admin-dashboard');
            } 
        }
    }

    return (<>
    <button className="flex mx-auto my-auto p-3 text-center rounded-lg cursor-pointer border text-xs font-bold tracking-wider bg-blue-900/20 border-blue-400 text-white shadow-[0_0_15px_rgba(124,58,237,0.2)]" 
    onClick={getSes}>Click this to authenticate</button>
    </>)

}