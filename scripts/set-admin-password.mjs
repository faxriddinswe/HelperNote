// Creates the admin user in Supabase Auth (or resets its password) and allowlists the email.
// The password is typed into the terminal (hidden) and never stored or printed.
//
// Usage:  npm run admin:password -- you@example.com
import { createClient } from "@supabase/supabase-js"
import readline from "node:readline"

const email = process.argv[2]?.trim().toLowerCase()
const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!email || !url || !serviceKey) {
  console.error("Usage: npm run admin:password -- <email>   (needs .env.local with Supabase keys)")
  process.exit(1)
}

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    })
    rl._writeToOutput = (text) => {
      if (text.includes(question)) process.stdout.write(text)
    }
    rl.question(question, (answer) => {
      rl.close()
      process.stdout.write("\n")
      resolve(answer)
    })
  })
}

// Non-interactive use: ADMIN_PASSWORD=... npm run admin:password -- you@example.com
const fromEnv = process.env.ADMIN_PASSWORD
const password = fromEnv ?? (await askHidden("Yangi parol (kamida 8 belgi): "))
const confirm = fromEnv ?? (await askHidden("Parolni takrorlang: "))
if (password.length < 8 || password !== confirm) {
  console.error("Parol juda qisqa yoki ikkala kiritish bir xil emas.")
  process.exit(1)
}

const supabase = createClient(url, serviceKey, { auth: { persistSession: false } })

const { data: list, error: listError } = await supabase.auth.admin.listUsers({ perPage: 200 })
if (listError) throw listError
const existing = list.users.find((u) => u.email?.toLowerCase() === email)

const { error } = existing
  ? await supabase.auth.admin.updateUserById(existing.id, { password, email_confirm: true })
  : await supabase.auth.admin.createUser({ email, password, email_confirm: true })
if (error) throw error

const { error: adminError } = await supabase
  .from("admins")
  .upsert({ email }, { onConflict: "email", ignoreDuplicates: true })
if (adminError) throw adminError

console.log(existing ? "Parol yangilandi." : "Admin foydalanuvchi yaratildi.", `(${email})`)
