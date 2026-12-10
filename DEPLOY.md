# Deploying the portfolio

## What deployment means

Right now the files are only on your computer. Deploying means copying them to a server that is always on and has a public address. When someone visits, the server sends the files and their browser runs them.

This is a **static site**: the server only hands out files. There is no backend or database to run, which is why free hosting works.

## Option 1: GitHub Pages (recommended)

Free for public repositories, and recruiters can see the code too.

1. On github.com create a **public** repository named exactly `BaberSilver.github.io`. Leave it empty.
2. Go into the `portfolio` folder first, then run the rest. **Never run these in `minus`**, which holds your resume and private files.

   ```bash
   cd ~/Desktop/Project/minus/portfolio
   pwd        # must end in /portfolio
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/BaberSilver/BaberSilver.github.io.git
   git push -u origin main
   ```

   When asked for a password, paste a personal access token, not your account password. Create one at GitHub > Settings > Developer settings > Personal access tokens > **Fine-grained tokens**:

   - Expiration: 90 days (the site stays online after it expires; make a new one when you next push)
   - Repository access: only `BaberSilver.github.io`
   - Permissions: Contents, read and write

   GitHub shows the token only once. Never save it in a project file.
3. In the repository open **Settings > Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Wait a few minutes, then open <https://babersilver.github.io>.

To update the site later:

```bash
git add .
git commit -m "Describe the change"
git push
```

Run these inside `portfolio` too.

## Option 2: Netlify drag and drop (quickest, no git)

1. Go to <https://app.netlify.com/drop> and sign up or log in.
2. Drag the `portfolio` folder onto the page. You get a public address in seconds.

To update, drag the folder again from the site's **Deploys** tab.

## Option 3: Vercel, Cloudflare Pages or Netlify connected to GitHub

Push the code to any GitHub repository, then choose **Import project** on one of these services. Leave the build command empty and set the output folder to the repository root. Every `git push` then redeploys automatically.

This is called **continuous deployment**. It is the same idea you would use for Next.js apps such as Kora.

## Option 4: Your own server (to learn how hosting works)

1. Rent a small Linux server (VPS) from any cloud provider. This usually costs money.
2. Install a web server: `sudo apt install nginx`
3. Copy the files: `scp -r portfolio/* user@SERVER_IP:/var/www/html/`
4. Point a domain at the server's IP with a DNS **A record**.
5. Add HTTPS: `sudo apt install certbot python3-certbot-nginx && sudo certbot --nginx`

You are then responsible for updates and security. The options above do all of this for you.

## Which to pick

| | Cost | Effort | Updates | What you learn |
|---|---|---|---|---|
| GitHub Pages | Free | Low | `git push` | Git and static hosting |
| Netlify drop | Free tier | Lowest | Drag again | Very little |
| Vercel / Cloudflare / Netlify + GitHub | Free tier | Low | `git push` | Continuous deployment |
| Own server | Paid | High | Copy files | Linux, nginx, DNS, HTTPS |

## Custom domain (optional)

Buy a domain, then add it in your host's domain settings and follow the DNS records it shows. All the hosts above provide HTTPS.

## Check after deploying

- Open the site on your phone.
- Open all five demos.
- Click every GitHub, LinkedIn and certificate link.
