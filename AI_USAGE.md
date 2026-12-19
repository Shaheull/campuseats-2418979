# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): None

## Week 2
- Tool(s): Claude
- What I asked for: I asked what's wrong with my code since it does not add up the count on the cart.
- What I kept, changed or rejected, and why: Supposedly, the handleAddToCart function has to also be in the app function to make it work.

- For personal feature: I did straight up asked how to implement recently viewed vendors personal feature since i was really stuck on how to apply it in my system, and that's how i created the RecentlyViewed.jsx.
- I made sure it follows the same rules as my other components, which is data comes in through props, the list uses .map() with key={vendor.id}, and there’s no state inside it. The state stays in App.
- I also reused the handleSelectVendor, so clicking a recent vendor switches the menu and keeps the list updated.

## Week 3
- Tool(s): Claude
- What I asked for: 1. Simple error handling + help convert from vendors.js into vendors.json for conveniences. 2. Personal feature: Recently viewed menu items. 
- What I kept, changed or rejected, and why:

  - Kept the fetch with AbortController and the reloadKey retry as intended in the lab sheet.
  - I also kept the cart total and badge count derived with reduce, not stored in state.
  - Built RecentItems as its own component for personal features, as in the rubric.

## Week 4
- Tool(s): Claude
- What I asked for: Assistance was needed in carrying out each step in Lab for Week 4: creation of custom hooks (useLocalStorage, useVendors, and useCart), working with CartProvider context, and implementing routes out of the pages. I also proceed to use it for my feature (number 9): using the hook called useLocalStorage to save a history of viewed items on the homepage.
- What was kept, changed or rejected with reasons:

  - The cart context and the hook useCart was kept. Now the components Header, MenuList
    and Cart page don’t require cart props.
  - useLocalStorage should stay. It uses try/catch and saves cart even after refreshing
      the page.
  - The function of recently viewed items is kept. It was created through creating a hook
    useRecentItems and a component RecentItems that we need.
  - The strip with “recently viewed vendors” was rejected for the time being as the task
    assigned in Week 4, does not mention it, and I was trying to minimize the number of
    lines of code to explain it.
- One failure of the AI and the fix:
  - AI suggested deleting the file RecentlyViewed.jsx without indicating that my
    component of recently needed vendors from Week 2 would stop working after that.
    I discovered it was not updating anymore, and after asking about the reasons, I
    decided not to use this option because the task from Week 4 refers only to recently
    viewed items.

## Week 5
- Tool(s): Claude
- What I asked for: Personal feature: Recently viewed menu items to be removed every time it is logged out.
- What was kept, changed or rejected with reasons:

  - Kept: Pairing `key` and `value` inside a single `{ key, value }` state object in `useLocalStorage.js` (`[STATE]`), resetting state during render when `key` changes (`if (state.key !== key)`), writing to `localStorage` inside `useEffect` using `state.key` (not the live `key` prop), passing `null` as the key when there is no signed-in `user` in `useRecentItems.js`, and exporting `clearRecentItems(uid)` for `Header`'s `handleLogout`.
  - changed: Reviewed and tailored the naming, comments, and `addRecent` / `clearRecent` helpers in `useRecentItems.js` to fit my project structure and `Header` logout flow.
  - Reasons:
    - Storing `{ key, value }` together in `useLocalStorage.js` ensures the `useEffect` saver writes the value back to the *previous* `state.key` rather than accidentally writing User A's or the previous state's value under User B's new key when switching accounts or logging out.
    - Using `key === null` for guests (and while Firebase `loading` hasn't resolved to a user) prevents guest browsing from reading or writing `ce-recent-<uid>` entries in `localStorage`.
    - Filtering out `item.id` before prepending `item` and calling `.slice(0, 5)` in `addRecent` keeps the list ordered newest-first with no duplicates and a cap of 5 items, while `clearRecentItems(uid)` removes `ce-recent-<uid>` on logout.
  - What I learned:
    - How to scope client-side `localStorage` persistence per authenticated user via `user.uid` (`ce-recent-<uid>`) while keeping guest behavior isolated.
    - Why synchronizing hook state when a dynamic key changes (such as login, logout, or switching accounts) requires care so stale values do not leak across users or get written to the wrong key.
    - How to compose a custom hook (`useRecentItems`) on top of `useLocalStorage` and `useAuth` without duplicating auth state inside the hook.

## Week 6
- Tool(s): Claude
- What I asked for: Help building the personal feature: storing the list in recent/{uid}, newest first, no duplicates, max 5, live with onSnapshot.
- What was kept, changed or rejected with reasons:

  - Left the Firestore code in a separate service file (services/recent.js), as requested by the lab, to make the hook straightforward.
  - Left onSnapshot within useEffect with the unsubscribe logic in case of unmounting the component and did not add another setItems call because the listener keeps updating the list automatically. 
  - Kept saving only four fields (id, name, price, and vendorId), since Firestore would not save any item that contained undefined values.
  - Removed the Week 5 clearRecentItems function along with the related import from Header.jsx so that the items can stay permanently in the list because it needs to be there once the user logs in again on a different browser.
  - Replaced the Week 5 version of useRecentItems with another version that works completely.

## Week 7
- Tool(s): Claude

- What I asked for:
  - Help with my personal feature (digit 9, Recently viewed): a security rule for recent/{uid} so only that user can read and write their list.
  - How to use the Rules Playground: picking the signed-in user by pasting their UID, and the difference between a document ID and a UID.
  - Help fixing errors: a "Null value error" in the Playground, an empty vendor dashboard, vendor orders not showing, and a display bug in the Incoming orders list.

- What I kept, changed or rejected, and why:
  - Kept the rule match /recent/{uid} { allow read, write: if isUser(uid); } because it uses the isUser helper already in my firestore.rules, and I tested it in the Playground: the owner is allowed, another user is denied.
  - Checked each Playground result myself using real UIDs from Authentication and real document IDs from the Data tab.

- One thing that went wrong and how I fixed it:
  - In the vendor dashboard, the order items showed as "1× $ {i.name}" instead of the real names. The cause was my own copy from the lab sheet PDF: the long line wrapped in the middle of ${i.name}, so a space ended up between $ and {. JavaScript only treats ${...} as a placeholder when they touch. I put the whole line back together on one line and checked OrdersPage.jsx for the same problem.

## Week 8
- Tool(s): Claude

- What I asked for:
  - Help with my personal feature (digit 9, Recently viewed).
  - Help fixing Firebase CLI deploy errors (expired login, project not found, "no site name or target name", and "Failed to make request").
  - Help fixing "Placed Invalid Date" on the Orders page.

- What I kept, changed or rejected, and why:
  - Kept addRecentItem in src/features.js and its 5 tests, because it keeps the list logic free of React and Firebase, and it covers the edge cases the lab asks for (max 5, original list not changed).
  - Changed useRecentItems.js to call addRecentItem, so the logic is in one place and the tests test the real code.

- One thing the AI got wrong and how I fixed it:
  - The AI gave me the line import { addRecentItem } from '../services/../features.js' for useRecentItems.js, which is a confusing path. The correct path from src/hooks is '../features.js'. I corrected it before using it.
  - The Orders page showed "Placed Invalid Date". The page still used the field placedAt, and my new Week 6 list sat after the old one in the same function, so it was never rendered. I merged it into one return and used createdAt.
  - Deploying failed several times. The AI's first suggestion for "no site name" was that the project was not selected, but the real cause was network account problem since it was okay after i changed to my mobile hostpot.
  - The AI also gave a confusing import path ('../services/../features.js') in one answer. I used the correct path, '../features.js'.