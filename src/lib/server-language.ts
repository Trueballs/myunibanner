import { cookies,headers } from "next/headers";
import { detectLanguage,LANG_COOKIE,type Lang } from "@/lib/language";

export async function getServerLanguage(): Promise<Lang> {
  const [cookieStore, headerList] = await Promise.all([cookies(), headers()]);
  return detectLanguage({
    cookie: cookieStore.get(LANG_COOKIE)?.value,
    country: headerList.get("x-vercel-ip-country"),
    acceptLanguage: headerList.get("accept-language"),
  });
}
