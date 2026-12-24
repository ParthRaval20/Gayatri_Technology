This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Google Business Profile reviews

The homepage and portfolio initially show five reviews checked on the [Gayatri Technology listing in Rajkot](https://www.google.com/maps/place/Gayatri+Technology/@22.2596746,70.796661,17z/data=!4m8!3m7!1s0x3959cb2258f1a629:0x7a469e79d56e96cf!8m2!3d22.2596746!4d70.796661!9m1!1b1!16s%2Fg%2F11_092q_tl). They are labeled **Selected Google reviews**. To enable automatic updates, complete the following steps once as a profile owner or manager.

### 1. Get access from Google

1. Select the existing website project in [Google Cloud Console](https://console.cloud.google.com/). Check [Google’s prerequisites](https://developers.google.com/my-business/content/prereqs#request-access) and [request Basic API Access](https://support.google.com/business/workflow/16726127) with its project number. Google requires a verified profile active for at least 60 days with a business website listed.
2. Once approved, follow [Google’s API setup guide](https://developers.google.com/my-business/content/basic-setup). This setup uses **Google My Business API** for v4 reviews, **My Business Account Management API** for account discovery and **My Business Business Information API** for location discovery. The separate Business Profile Reviews API uses a different endpoint.

### 2. Authorize the site

1. Configure the OAuth consent screen and create a **Web application** OAuth client in the approved project. Add `https://developers.google.com/oauthplayground` as an authorized redirect URI.
2. Open [Google OAuth Playground](https://developers.google.com/oauthplayground/). In the gear menu select **Use your own OAuth credentials**, enter the client ID and secret, and choose **Offline** access with consent prompted.
3. Authorize `https://www.googleapis.com/auth/business.manage` with the account managing the Rajkot listing. This scope grants management permissions. The site only reads reviews. Exchange the authorization code for tokens and keep the **refresh token** private. For ongoing use, check the consent screen publishing status. External apps in Testing receive [seven-day refresh tokens](https://developers.google.com/identity/protocols/oauth2#expiration) for this scope.
4. In Playground Step 3, send a GET request to `https://mybusinessaccountmanagement.googleapis.com/v1/accounts`. Take the numeric ID after `accounts/` from the appropriate [account name](https://developers.google.com/my-business/content/account-data).
5. Replace `ACCOUNT_ID` in `https://mybusinessbusinessinformation.googleapis.com/v1/accounts/ACCOUNT_ID/locations?readMask=name,title,storefrontAddress` and send another GET request. Find Gayatri Technology on Street 7, Samrat Industrial Area, Rajkot. Use the digits after `locations/` in its [location name](https://developers.google.com/my-business/content/location-data). A public Maps place ID will not work here.

### 3. Configure and verify

Set these five server variables in `.env.local` for development and in the hosting provider’s private build and runtime environment for production. Keep them out of Git, chat, screenshots and `NEXT_PUBLIC_` variables.

```dotenv
GOOGLE_BUSINESS_CLIENT_ID=
GOOGLE_BUSINESS_CLIENT_SECRET=
GOOGLE_BUSINESS_REFRESH_TOKEN=
GOOGLE_BUSINESS_ACCOUNT_ID=
GOOGLE_BUSINESS_LOCATION_ID=
```

Restart `npm run dev` and check [the homepage](http://localhost:3000/#testimonials) and [portfolio](http://localhost:3000/portfolio#testimonials). The heading above the cards should change to **Google reviews**. Compare the latest rating and comment with Maps. For production, rebuild and deploy to a Next.js host that supports incremental static regeneration.

On each page, the first visit after 15 minutes triggers a background refresh. A subsequent visit sees the update. The loader reads [all review pages](https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list) in order of latest update, including star-only ratings and every rating level. The live feed replaces the selections entirely, so removed reviews disappear. On authorization or network failure the site links to Maps and logs a brief diagnostic on the server.

Project matches live in [testimonials.ts](src/lib/testimonials.ts). Unknown or ambiguous reviewers stay in the general feed. Run `npm test` with Node 22.18+ to test sync and matching offline.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
