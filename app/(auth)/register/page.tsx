
import Link from "next/link";
import { register } from "../actions";

export default async function Register({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; sent?: string }>;
}) {
  const params = await searchParams;

  return (
    <div>

      <h1 className="text-2xl font-bold">
        Creează un cont
      </h1>

      {params.error && (
        <p role="alert" className="text-red-700 mt-4">
          Înregistrarea nu a reușit.
        </p>
      )}

      {params.sent && (
        <p role="status" className="text-green-700 mt-4">
          Verifică emailul pentru confirmarea contului.
        </p>
      )}

      <form action={register} className="flex flex-col gap-4 mt-6">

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
          autoComplete="new-password"
          minLength={8}
          required
          className="bg-white border rounded-lg p-3"
        />

        <button className="bg-[#650021] text-white rounded-lg p-3">
          Sign up
        </button>

      </form>

      <p className="text-center mt-6">
        Ai deja cont?{" "}
        <Link href="/login" className="font-bold underline">
          Login
        </Link>
      </p>

    </div>
  );
}
