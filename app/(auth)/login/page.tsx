
import Link from "next/link";
import { login } from "../actions";

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <div>

      <h1 className="text-2xl font-bold">
        Bine ai revenit!
      </h1>

      {params.error && (
        <p role="alert" className="text-red-700 mt-4">
          Verifică emailul și parola sau confirmă contul.
        </p>
      )}

      <form action={login} className="flex flex-col gap-4 mt-6">

        <label htmlFor="email">Email</label>

        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="bg-white border rounded-lg p-3"
        />

        <label htmlFor="password">Parolă</label>

        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="bg-white border rounded-lg p-3"
        />

        <button className="bg-[#650021] text-white rounded-lg p-3">
          Login
        </button>

      </form>

      <p className="text-center mt-6">
        Nu ai cont?{" "}
        <Link href="/register" className="font-bold underline">
          Sign up
        </Link>
      </p>

    </div>
  );
}
