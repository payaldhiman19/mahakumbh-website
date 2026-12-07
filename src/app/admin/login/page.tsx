"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";

export default function LoginPage(){
    const router=useRouter();
    const[error,setError]=useState<string|null>(null);
    const[loading,setLoading]=useState<boolean>(false);
    async function onSubmit(event:React.FormEvent<HTMLFormElement>){
        event.preventDefault();
        setLoading(true);
        setError("");
        const data=Object.fromEntries(new FormData(event.currentTarget));
        const res=await fetch("/api/admin/login",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data),
        });
        if(res.ok){
            router.push("/admin/dashboard");
            router.refresh();
        }else{
            setError((await res.json()).error ?? "Login failed");
            setLoading(false);
        }
}
return (
<main className="flex min-h-screen items-center justify-center bg-[#faf7f0] px-6">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow-lg ring-1 ring-[#f7dfc6]"
      >
        <h1 className="font-serif text-2xl font-semibold text-[#30271f]">Admin login</h1>
        <Input name="email" type="email" placeholder="Email" required />
        <Input name="password" type="password" placeholder="Password" required />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[#a94f2d] hover:bg-[#873d23]"
        >
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </main>
);
}