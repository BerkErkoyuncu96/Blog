import { link } from "fs";
import type { NextApiRequest, NextApiResponse } from "next";
import Link from "next/link"; 
import router from "next/router";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";



export async function handler(req: NextApiRequest, res: NextApiResponse) {
  const {username, password} = await req.body();
 // (await cookies()).set("username", username);
 // (await cookies()).set("password", password);
 const usernameCookie = (await cookies()).get("username")?.value;
  const passwordCookie = (await cookies()).get("password")?.value;
  if (req.method === "POST") {
      const { username, password } = req.body;
      res.setHeader("Set-Cookie", `username=${username}; Path=/; HttpOnly`);
      res.setHeader("Set-Cookie", `password=${password}; Path=/; HttpOnly`);

      console.log("Cookie ayarlandı:", username, password);
      if (username === "admin" && password === "1234") {
        router.push("/page");
        console.log("Post isteği alındı:", req.body);
      } else {
        res.status(401).json({ success: false, message: "Geçersiz kullanıcı adı veya şifre" });
      }
    } else {
      res.status(405).json({ message: "Yalnızca POST isteği desteklenir" });
    }
  }