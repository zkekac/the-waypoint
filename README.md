# The Waypoint (zkekac.com)

Static site for GitHub Pages. No build step. Every file here is served as is.

## Folder map

- index.html: the gate, author page and athlete page (one page, switched with the shimmer)
- musings/: the Musings index and one folder per post (each has an index.html)
- css/style.css: all styling and hover effects
- js/main.js: the shimmer switch and the inquiry form
- js/musings.js: the filter buttons on the Musings page
- assets/: images and the athlete video
- CNAME: tells GitHub Pages the domain is zkekac.com (do not delete)

## Put it live

1. Create a free account at github.com, then click New repository. Name it anything, set it to Public, and create it.
2. On the new repository page, click "uploading an existing file". Unzip the site folder on your computer, select everything inside it (including the hidden .nojekyll file if your system shows it), and drag it all into the page. The folders must keep their structure. Click Commit changes.
3. In the repository, open Settings, then Pages. Under Build and deployment, set Source to "Deploy from a branch", pick the main branch and the / (root) folder, and save.
4. Wait a minute or two. GitHub shows the live address at the top of the Pages screen (username.github.io/repositoryname). Open it and check every page.

## Connect zkekac.com (do this last)

Changing DNS takes the old Wix site offline, so only do this once step 4 looks right.

1. In the repository's Settings > Pages, type zkekac.com into Custom domain and save.
2. In Wix, open Domains, then zkekac.com, then Manage DNS Records.
3. Edit the A records for the root (@) so there are exactly these four, and remove any other A records for @:
   - 185.199.108.153
   - 185.199.109.153
   - 185.199.110.153
   - 185.199.111.153
4. Edit the www CNAME so it points to YOUR-GITHUB-USERNAME.github.io (replace with your username).
5. Leave every MX and TXT record alone. Those carry thewayfarer@zkekac.com.
6. Wait, usually under an hour but sometimes longer. Then in Settings > Pages tick "Enforce HTTPS".

## The inquiry form

The Send inquiry button sends through FormSubmit (formsubmit.co) to thewayfarer@zkekac.com. The first time anyone submits the form, FormSubmit emails that address a one-time activation link. Click it once, and every later inquiry arrives as a normal email. Submit a test message yourself right after the site is live so the activation is done before a real person writes.

To change the destination, edit the address in js/main.js and in the form action in index.html.

## Editing later

- Text and links: edit index.html (author and athlete) or the file inside the post's folder under musings/.
- Colors and hover effects: css/style.css.
- Replacing an image or the video: upload a new file with the same name into assets/.
