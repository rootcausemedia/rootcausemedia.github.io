# Root Cause Media website

These files make up https://rootcausemedia.in. When you save a change here, GitHub rebuilds the site by itself, usually within 10 minutes.

You can do everything below in a web browser.

## Add something new

1. Open the `_templates` folder and click the template you need: `deal.md`, `review.md`, `pick.md`, `blog-post.md` or `video.md`.
2. Click the **copy** icon above the text.
3. Go back to the main page and click **Add file**, then **Create new file**.
4. Type the folder and file name in the name box. Typing `/` after the folder name is enough to choose it.

   | You're adding | Type this as the name |
   |---|---|
   | A deal | `_deals/steel-water-bottle.md` |
   | A review | `_reviews/acme-desk-lamp.md` |
   | A pick list | `_picks/desk-setup-under-5000.md` |
   | A video | `_videos/unboxing-acme-lamp.md` |
   | A blog article | `_posts/2026-12-20-how-mrp-works.md` (**must start with the date**) |

5. Paste the template and replace the example text.
6. Click **Commit changes**, write a short note such as `Add water bottle deal`, choose **Commit directly to the main branch**, and confirm.

The file name becomes the web address. Use small letters, numbers and hyphens, with no spaces, and don't change it later, or shared links will break.

### Rules for the top part of a file

The lines between the two `---` marks are the form that fills in the page.

- Keep both `---` lines.
- Put text in "double quotes". This matters most when it contains a colon.
- If you need quotes inside the text, use 'single' ones.
- Write prices as plain numbers: `1499`, not `Rs. 1499/-`.
- Write dates as year-month-day: `2026-12-20`.
- Delete a line you don't need, such as `mrp`, `ends` or `code`.
- Keep the spaces at the start of lines in lists. Use spaces, not the Tab key.

### What the lines mean

| Line | Meaning |
|---|---|
| `why` | One sentence on why it matters. It appears in lists and at the top of the page, so always fill it in. |
| `store` | The store's name. If it contains "Amazon", the site hides the price on purpose, because of Amazon's rules. |
| `price`, `mrp` | The price today and the printed MRP. The site works out the discount. |
| `date` | The day you checked the deal or published the entry. Newest entries come first. |
| `ends` | The deal's last day. The next day, the site marks it as ended. |
| `ended: true` | Add this line to mark a deal as ended right away. |
| `code` | A coupon code. |
| `affiliate` | `true` if you earn from the link. This shows the disclosure line, so be accurate. |
| `tested` | How you tested a product. Only write what you really did. |
| `youtube` | Any normal YouTube link, including Shorts. |
| `vertical: true` | Add this for a Short, so the player is tall. |
| `image`, `image_alt` | A picture for the page, and a short description of it for people who can't see it. |

### Add a picture

1. Make it smaller first: about 1200 pixels wide and under 300 KB. [Squoosh](https://squoosh.app) does this in the browser.
2. Open `assets/images`, click **Add file**, then **Upload files**.
3. Add these lines to the entry:

   ```
   image: "/assets/images/steel-water-bottle.jpg"
   image_alt: "Steel water bottle on a desk"
   ```

Use your own photos, or ones you have permission to use.

### Text below the second `---`

| Type this | To get |
|---|---|
| `## Heading` | A heading |
| `**bold**` | **bold** |
| `- item` | A list |
| `[text](https://example.com)` | A link |

Leave an empty line between paragraphs.

## Change or delete something

- **Edit:** open the file, click the pencil icon, make the change and commit.
- **Delete:** open the file, click the **...** menu, then **Delete file**, and commit.
- **Undo:** open the file, click **History**, and open the version you want. Copy its text, then paste it over the current one.

When you delete the last entry in a folder, GitHub hides the folder. It comes back when you add a new entry.

## If an update doesn't appear

1. Wait 10 minutes and refresh the page.
2. Open the **Actions** tab. A green tick means the site was published. A red cross means there's a mistake in a file, and the old version of the site stays online.
3. Click the red entry, then the failed step. The error names the file and line. The usual causes:
   - a missing closing quote
   - a colon in text that has no quotes
   - a missing `---`
   - a blog file name that doesn't start with a date
4. Fix the file and commit again.

## What is in here

```
_config.yml      Site name, tagline, contact email, social links
index.html       Homepage
_deals/          One file for each deal
_reviews/        One file for each review
_picks/          One file for each curated list
_posts/          One file for each blog article
_videos/         One file for each video
_templates/      Blank forms to copy (not published)
pages/           Section pages, About, Disclosure, Privacy
assets/images/   Pictures
assets/css/      Colours and design (colours are at the top of the file)
_layouts/        Page designs. Change with care.
_includes/       Shared pieces such as the menu, footer and price tag
CNAME            Your domain. Added by GitHub. Never delete it.
```

## Keeping the site healthy

**Every week**
- Open your live deals and check the price. Update `date` when you do.
- Delete deals that ended more than two weeks ago.

**Every month**
- Click through the buy links on your most-read pages.
- Update your pick lists when a product is out of stock or replaced.
- Check [Google Search Console](https://search.google.com/search-console) for errors.

**Every year**
- Check that the domain is paid for and set to auto-renew at GoDaddy.
- Review who has access to the GitHub organization, GoDaddy and the business email.
- Read the Disclosure and Privacy pages again and correct them if anything has changed.

**Good habits**
- Make one change at a time, with a clear note. It makes mistakes easy to find.
- This repository is public. Keep drafts, passwords and private details out of it. Adding `published: false` hides an entry from the website, but not from people who look at these files.
- Give each helper their own GitHub account and add them to the organization. Don't share a login.
- For a design change, choose **Create a new branch** when you commit. You can then review it before it goes live.

## For developers

Jekyll 3.10, published from the `main` branch by GitHub Pages, with no custom theme and no build step of our own. The plugins are `jekyll-feed`, `jekyll-seo-tag` and `jekyll-sitemap`. The font is Anek Latin, self-hosted under the SIL Open Font License (`assets/fonts/OFL.txt`).
