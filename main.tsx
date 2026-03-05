/** @jsx h */

import blog, { h } from "blog";

blog({
  // Change these to personalise your blog:
  title: "My Blog",
  description: "This is my new blog.",
  author: "Your Name",

  // Your profile picture - replace with your own image URL or local file path
  avatar: "https://deno-avatar.deno.dev/avatar/blog.svg",
  avatarClass: "rounded-full",

  // "auto" follows your system's light/dark mode setting
  // Change to "dark" or "light" to force a specific theme
  theme: "auto",
});
