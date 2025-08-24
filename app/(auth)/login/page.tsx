import AuthForm from "@/app/components/auth-form";

export default function Login() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold mb-4">Login</h1>
        <AuthForm />
      </div>
    </main>
  );
}
