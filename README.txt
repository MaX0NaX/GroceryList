GroceryList – osobní recepty + nákupní seznamy

Malá full-stack appka pro správu receptů a nákupů. Každý uživatel má své privátní položky.

* Funkce
- Přihlášení/registrace (JWT)
- **Privátní** recepty a nákupy vázané na uživatele
- Jednoduché vyhledávání a řazení
- Frontend v Reactu (Vite), UI v Bootstrapu

* Tech stack
- **Backend:** ASP.NET Core 8, EF Core, Identity, JWT
- **DB:** SQL Server (localdb/Express/Azure)
- **Frontend:** React + Vite, Bootstrap 5
- **DI/Mapping:** AutoMapper


* Jak spustit (lokálně)

1) Backend
cd GroceryList
# Nastav connection string v appsettings.json (LocalInvoicesConnection)
dotnet ef database update           # aplikace migrací
dotnet run                          # spustí API na https://localhost:7283

2) Frontend
cd vite-project
cp .env.example .env.local          # pokud máš, jinak nastav BASE URL v utils/api.js
npm install
npm run dev                         # http://localhost:5173
