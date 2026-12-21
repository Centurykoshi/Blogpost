# Blogpost Writing Journal

**[Open the live writing journal](https://century-writing-journal.vercel.app/)**

Blogpost is a small, local-first writing journal. You can create, edit and delete entries without an account. Entries are private to this browser profile; they are not published, synced or backed up. Clearing site data erases them.

![Local Writing Journal screenshot with red callouts on the title field, save button, and saved entry.](docs/images/journal-guide.png)

1. Give an entry a title and write in the larger **Entry** box.
2. Click **Save entry** to add it to the list. Saved entries survive a refresh.
3. Use **Edit** under a saved entry to revise it, or choose **Delete** and confirm. **Keep entry** cancels the deletion.

## Run locally

Use Node.js 20.9+ and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No API key, database, or environment file is required. The interface lives in [`app/page.tsx`](app/page.tsx) and saves to browser local storage.
