# Birthday Wrapped

A mobile-first, Spotify Wrapped style interactive web experience built purely with Vanilla HTML, CSS, and JS. It features snap scrolling, interactive typewriter stats, an antigravity background effect, and canvas confetti!

## Project Structure
- `/index.html`: The main markup structure and slide containers.
- `/styles/main.css`: Core CSS including dreamy themes, layout, and Antigravity animations.
- `/src/main.js`: Typewriter effects, Intersection Observer logic, and the browser synthesized audio for a seamless experience.

## Deployment Instructions (Vercel / Netlify)
Since this is a straightforward static web project (No build tools or backend dependencies needed!), deploying it is seamless.

### Vercel Deployment
1. Initialize a Git repository if you haven't: `git init` and push to GitHub.
2. Sign in to [Vercel](https://vercel.com).
3. Click **Add New** > **Project** and import your GitHub repository.
4. Leave all build settings as default (Framework Preset: Other / Build Command: Empty).
5. Click **Deploy**.

### Netlify Deployment
1. Go to [Netlify](https://www.netlify.com).
2. Drag and drop the `birthday-wrapped` folder into the Netlify visual deployment zone, **OR** connect your GitHub repository to import.
3. Your site will instantly go live with a `.netlify.app` subdomain.

## Connecting a Custom Domain (e.g. happybirthdayname.com)

Once deployed on either platform, you can easily attach a custom domain.
1. Buy a domain via a registrar (like Namecheap, GoDaddy, or through Vercel directly).
2. **In Vercel:** Go to `Project Settings -> Domains`, type your domain and click **Add**.
3. **In Netlify:** Go to `Domain Management -> Add custom domain`, and type your domain.
4. The platform will give you specific DNS records (usually an `A` record or a `CNAME` pointing to their servers).
5. Open your Domain Registrar's DNS settings and paste those exact records.
6. Propagation takes a few minutes to hours. The platform will automatically issue a free SSL certificate!

## Customizing the Code
- **Adding Slides:** Simply duplicate one of the `<section class="slide theme-..." id="slideX">` blocks in `index.html`. The Intersection Observer logic in `main.js` automatically adapts!
- **Changing Colors:** In `/styles/main.css`, edit the gradient colors under `.theme-dreamy-pink` or create your own theme class.

Built using basic pure web tech for durability and speed! 🚀
