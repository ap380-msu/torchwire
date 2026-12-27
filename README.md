# Torchwire

The family's home page at https://torchwire.org/, with the Cool Rocks page at https://torchwire.org/rocks/.
The Recipe Box stays where it is, at https://recipes.torchwire.org/ (repo ap380-msu/recipe-box).

- `index.html`: the home page, with a tile for each family page.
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
