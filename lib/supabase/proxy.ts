import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { hasEnvVars } from "../utils";

export async function updateSession(permintaan: NextRequest) {
  let responsSupabase = NextResponse.next({
    request: permintaan,
  });

  if (!hasEnvVars) {
    return responsSupabase;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return permintaan.cookies.getAll();
        },
        setAll(daftarCookie) {
          daftarCookie.forEach(({ name, value }) =>
            permintaan.cookies.set(name, value),
          );
          responsSupabase = NextResponse.next({
            request: permintaan,
          });
          daftarCookie.forEach(({ name, value, options }) =>
            responsSupabase.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const { data } = await supabase.auth.getClaims();
  const klaimPengguna = data?.claims;
  const jalur = permintaan.nextUrl.pathname;

  // Jangan arahkan endpoint API ke halaman HTML; biar endpoint mengembalikan 401 JSON
  if (jalur.startsWith("/api/")) {
    return responsSupabase;
  }

  const adalahJalurPublik =
    jalur === "/" ||
    jalur.startsWith("/login") ||
    jalur.startsWith("/auth");

  if (!klaimPengguna && !adalahJalurPublik) {
    const alamatTujuan = permintaan.nextUrl.clone();
    alamatTujuan.pathname = "/login";
    return NextResponse.redirect(alamatTujuan);
  }

  return responsSupabase;
}
