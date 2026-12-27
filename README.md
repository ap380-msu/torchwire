# Torchwire

The family's home page at https://torchwire.org/, with the Cool Rocks page at https://torchwire.org/rocks/.
The Recipe Box stays where it is, at https://recipes.torchwire.org/ (repo ap380-msu/recipe-box).

- `index.html` and `home.js`: the home page, with a tile for each family page and the family sign-in.
- `pages.js`: the list of tiles. To add a page, copy one block in it and change the name, address and line under it.
- `twauth.js`: the family sign-in, shared with Cool Rocks and the Recipe Box (a copy lives in the recipe-box repo; keep the two the same).
- `rocks/`: Cool Rocks. Details in `rocks/README.md`.
- `supabase/6-rocks.sql`: the Cool Rocks table and photo folder, in the same Supabase project as the recipes.

## Turning it on (one time)

1. **Supabase:** SQL Editor > New query > paste all of `supabase/6-rocks.sql` > Run.
   Then Authentication > URL Configuration > Redirect URLs > Add URL: `https://torchwire.org/**` > Save. Leave the Site URL as it is.
2. **GitHub:** this repo > Settings > General > Danger Zone > Change visibility > Public (GitHub's free plan needs that for Pages).
   Then Settings > Pages > Source: Deploy from a branch, Branch: main, folder / (root) > Save.
   Custom domain: `torchwire.org` > Save.
3. **Namecheap:** Domain List > torchwire.org > Manage > Advanced DNS. Delete any parking records (a CNAME for www to parkingpage.namecheap.com, or a URL Redirect Record for @). Keep the `recipes` CNAME and the Resend email records. Add:
   - A Record, Host `@`, Value `185.199.108.153`
   - A Record, Host `@`, Value `185.199.109.153`
   - A Record, Host `@`, Value `185.199.110.153`
   - A Record, Host `@`, Value `185.199.111.153`
   - CNAME Record, Host `www`, Value `ap380-msu.github.io.`
4. **GitHub again**, once the DNS check on the Pages screen turns green (minutes, sometimes an hour): tick Enforce HTTPS.

## Signing in

One sign-in covers torchwire.org, Cool Rocks and the Recipe Box. It's kept in a cookie for `.torchwire.org`, so signing in on one page signs you in on the others in the same browser. A phone's home screen icon keeps its own sign-in, so sign in there once too.

- Sign in with your username or email, and your password.
- First time, or forgot your password: "Email me a code", type the code, then pick a username and password (or a new password).
- Usernames and the username sign-in come from the recipe-box repo: `supabase/7-accounts.sql` and the `password-login` function.
- Who is family, and who approves, is still the family list from the Recipe Box.
