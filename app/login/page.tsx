import { LoginForm } from "@/components/auth/LoginForm";
import { Sidebar } from "@/components/home/Sidebar";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-[#F6ECDF]">
      <Sidebar />
      <main className="h-screen min-w-0 flex-1 overflow-y-auto pt-[60px] md:pt-0">
        <div className="mx-auto w-full max-w-[760px] px-[40px] py-[34px] pb-[80px]">
          <LoginForm />
        </div>
      </main>
    </div>
  );
}
