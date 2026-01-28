import { SignInForm } from "@/components/sign-in-form";
import { Toaster } from "@/components/ui/sonner";
export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Login
          </h1>
          <SignInForm />
          <Toaster />
        </div>
      </div>
    </main>
  );
}
