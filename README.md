Clone Project

git clone [https://github.com/ChutimunTorntranon/Assignment-A.git](https://github.com/ChutimunTorntranon/Assignment-A.git)
cd Assignment-A
npm install

DATABASE_URL="postgresql://postgres:[password]@db.supabase.co:5432/postgres"
DIRECT_URL="postgresql://postgres:[password]@db.supabase.co:5432/postgres"

npx prisma generate
npx prisma db push
npm run dev

http://localhost:3000
http://localhost:3000/admin
Admin 

password: admin1234
supabase : Jeffy1245