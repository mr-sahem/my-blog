# DMS1 Blog Template

A simple blog for Digital Media Studio 1 students. Write posts in Markdown, and your blog updates automatically.

## Step 1: Create a GitHub Account

If you don't have one already, sign up at [github.com](https://github.com/signup).

> **What is GitHub?** A website that stores your code and tracks changes. [Learn more](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git).

## Step 2: Create Your Blog from This Template

1. Click the green **"Use this template"** button (top right of this page)
2. Select **"Create a new repository"**
3. Name it something like `my-blog` (you'll need this name later)
4. Make sure it's set to **Public**
5. Click **"Create repository"**

You now have your own copy of the blog!

---

## Step 3: Choose Your Workflow

### Option A: Web Editor (Recommended for lab computers)

No software installation needed. Everything happens in your browser.

1. Open your new repository on GitHub
2. Press the `.` key (period) on your keyboard
3. This opens VS Code in your browser

**To edit your blog:**
- Open `main.tsx` and change `title`, `description`, and `author` to your own
- Open the `posts` folder to edit or create blog posts

**To save changes:**
1. Click the **Source Control** icon in the left sidebar (looks like a branch)
2. Type a short message describing your changes (e.g., "added new post")
3. Click **"Commit & Push"**

> **Downside:** You can't preview your blog until it's deployed. For a faster workflow, see Option B.

---

### Option B: Local Development (Recommended for personal computers)

Edit on your computer with live preview. Changes appear instantly in your browser.

#### Install the required software

<details>
<summary><strong>macOS</strong></summary>

Open **Terminal** (search for it in Spotlight with `Cmd + Space`).

> **What is Terminal?** A text-based way to control your computer. [Learn more](https://support.apple.com/en-au/guide/terminal/welcome/mac).

**Install Homebrew** (a tool that installs other tools):
```
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

**Install Git, Deno, and VS Code:**
```
brew install git deno visual-studio-code
```

**Configure Git** with your details:
```
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

</details>

<details>
<summary><strong>Windows</strong></summary>

**Install Git:**
1. Download from [git-scm.com](https://git-scm.com/download/win)
2. Run the installer
3. When asked, select **"Git Credential Manager"** (this saves your login)
4. Keep other options as default

**Install Deno:**
1. Open **PowerShell** (search for it in the Start menu)
2. Run:
```
irm https://deno.land/install.ps1 | iex
```

**Install VS Code:**
Download from [code.visualstudio.com](https://code.visualstudio.com/) if not already installed.

**Configure Git** in PowerShell:
```
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

</details>

<details>
<summary><strong>Linux</strong></summary>

Most Linux users will know how to install packages. You need:
- Git: `sudo apt install git` (Debian/Ubuntu) or equivalent
- Deno: `curl -fsSL https://deno.land/install.sh | sh`
- VS Code: [code.visualstudio.com](https://code.visualstudio.com/)

**Configure Git:**
```
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

</details>

#### Clone your repository

1. Open Terminal (macOS/Linux) or PowerShell (Windows)
2. Navigate to where you want your blog folder:
   ```
   cd ~/Documents
   ```
   > **Tip:** `cd` means "change directory". `~/Documents` is your Documents folder.

3. Clone your repository:
   ```
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME
   ```
   Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

4. Open the folder in VS Code:
   ```
   cd YOUR_REPO_NAME
   code .
   ```

#### Run the local server

In Terminal/PowerShell (make sure you're in your blog folder):
```
deno task dev
```

Open [http://localhost:8000](http://localhost:8000) in your browser to see your blog!

The page updates automatically when you save changes (you may need to refresh).

Press `Ctrl + C` to stop the server.

#### Push your changes to GitHub

After making changes, save them to GitHub:
```
git add .
git commit -m "describe your changes here"
git push
```

> **What does this do?**
> - `git add .` stages all your changes
> - `git commit` saves them with a message
> - `git push` uploads them to GitHub
>
> [Learn more about Git](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git)

---

## Step 4: Personalise Your Blog

Open `main.tsx` and edit these lines:

```tsx
title: "My Blog",           // Your blog's name
description: "This is my new blog.",  // A short tagline
author: "Your Name",        // Your name
```

You can also change the `avatar` to your own image URL.

---

## Step 5: Write Blog Posts

Blog posts are Markdown files in the `posts` folder.

**To create a new post:**
1. Create a new file in `posts`, e.g., `posts/my-first-post.md`
2. Start with this template:

```markdown
---
title: My First Post
publish_date: 2025-03-05
---

Write your content here using Markdown.

## Headings use hashes

**Bold text** and *italic text* work like this.

- Bullet points
- Are easy too
```

> **Learn Markdown:** [markdownguide.org/cheat-sheet](https://www.markdownguide.org/cheat-sheet/)

---

## Step 6: Adding Images and Files

The `static` folder holds all your digital assets - images, videos, audio, PDFs, etc.

### Why a static folder?

When your blog is online, it needs to know where to find your files. The `static` folder is the designated place for anything that isn't a blog post. Files here are served directly at your blog's URL.

For example:
- A file at `static/images/photo.jpg` becomes `your-blog.deno.dev/images/photo.jpg`
- A file at `static/week01/sketch.png` becomes `your-blog.deno.dev/week01/sketch.png`

### Keeping it organised

As your blog grows, you'll accumulate many files. A messy folder makes it hard to find things and leads to broken links. Here are two approaches:

**Option 1: Organise by week** (good for class journals)
```
static/
  week01/
    sketch.png
    process.mp4
  week02/
    final-design.jpg
    notes.pdf
```

**Option 2: Organise by type** (good for portfolios)
```
static/
  images/
    profile.jpg
    project-hero.png
  videos/
    demo.mp4
  documents/
    cv.pdf
```

Pick one system and stick with it. Your future self will thank you.

### Using images in posts

In your Markdown files, reference images like this:

```markdown
![Description of the image](/week01/sketch.png)
```

The path starts with `/` and matches the folder structure inside `static`.

**The description matters** - it's displayed if the image fails to load, and screen readers use it to describe the image to visually impaired users. Write something meaningful, not just "image" or "photo".

### File size tips

Large files slow down your blog and eat up storage. Before uploading:
- **Images:** Resize to a reasonable width (1200px is usually plenty for web). Use JPEG for photos, PNG for graphics with transparency
- **Videos:** Consider uploading to YouTube/Vimeo and embedding instead
- **Keep originals elsewhere** - your blog is for web-optimised versions, not raw files

---

## Step 7: Deploy Your Blog

Make your blog live on the internet using Deno Deploy (free).

1. Go to [deno.com/deploy](https://deno.com/deploy) and sign in with GitHub
2. Click **"New Project"**
3. Select your blog repository
4. Set the entrypoint to `main.tsx`
5. Click **"Link"**

Your blog is now live! You'll get a URL like `your-project.deno.dev`.

From now on, every time you push changes to GitHub, your blog updates automatically.

---

## Troubleshooting

**"command not found: deno"**
- Deno might not be in your PATH. Close and reopen Terminal/PowerShell, then try again.
- On Mac, you may need to follow the Homebrew post-install instructions.

**"command not found: code"**
- In VS Code, press `Cmd + Shift + P` (Mac) or `Ctrl + Shift + P` (Windows)
- Type "PATH" and select **"Shell Command: Install 'code' command in PATH"**

**Changes not appearing locally?**
- Make sure the server is running (`deno task dev`)
- Try refreshing your browser with `Ctrl + Shift + R` (hard refresh)

**Can't push to GitHub?**
- Make sure you've configured Git with your email (see installation steps)
- You may be prompted to sign in to GitHub in your browser

---

## Learning Resources

- [What is Git?](https://docs.github.com/en/get-started/start-your-journey/about-github-and-git) - Understanding version control
- [Markdown Guide](https://www.markdownguide.org/cheat-sheet/) - Formatting your posts
- [Command Line Basics](https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Understanding_client-side_tools/Command_line) - Navigating with Terminal
- [VS Code Tips](https://code.visualstudio.com/docs/getstarted/tips-and-tricks) - Getting more from your editor

---

*Template for RMIT Digital Media Studio 1*
