# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
- Imperative UI means to explicitly instruct the browser how to modify elements through DOM code. 
- In React, declarative UI specifies what the interface should look like, and React takes care of the updates.

2. Why must a component name start with a capital letter?
- React relies on capitalized names to tell custom components apart from native HTML elements. For example, MyComponent is interpreted as a React component, whereas div is interpreted as an HTML element

3. What does a fragment <>...</> do, and why not just use a <div>?
    - A fragment wraps everything as a component must return one element.
    - <div> does not create unnecessary HTML structure.

4. Name one benefit of splitting the UI into small components.
- Small components make code easier to read, maintain, and reuse across different parts of the application.


# Week 6 reflection
1.  - When I click Place order, `handleSubmit` in `CheckoutForm.jsx` will run. 
    - It will then call `preventDefault`, runs `validate`, and calls `onPlaceOrder(values)`if there are no errors.
    - That is `handlePlaceOrder` in `CartPage.jsx`, which calls `placeOrders(user, cart, details)` in `services/orders.js`. 
    - This function groups the cart lines by `vendorId`, then uses one `writeBatch` to create one order document per vendor, with `status: 'Received'` and `createdAt: serverTimestamp()`.
    - After `batch.commit()` finishes, `handlePlaceOrder` will call `clearCart()` and `navigate('/orders')`. The Orders page uses the hook `useMyOrders`, which started a listener in `useEffect` with `subscribeToMyOrders`.
    - That listener is an `onSnapshot` query where `studentUid` equals my uid, so it fires when the new documents are saved and calls `setOrders` for me.
    - I never call the `setOrders` function myself as Firestore is the only source of truth: the page is always consistent with the database and updates when any order is modified in the console since I only display the information passed to me by the listener.

2.  - An order includes both a student and a vendor, so it doesn't fit naturally within only one of them. 
    - To retrieve a student's orders, I can simply make a query for one field, `where('studentUid', '==', uid)`, and then a vendor can query it by using a `vendorId`.
    - If the orders were nested in the vendor's document, I would have had to go through all the vendors to look for a particular student.
    - I duplicate `vendorName` and each item's `name` and `price` in case Firestore does not have joins. 
    - With the duplicates, my Orders page can display all information contained in one single document with zero additional reads. 
    - They also keep my order accurate over time: even if a store modifies an item's price, changes the name of an item, or deletes the item in the future, my older order will still reflect what I originally purchased and paid for, and the saved `total` will still be correct because of the duplicate information. 
    - I also keep `itemId` for tracking.

3.  - The data is stored as one document per user at `recent/{uid}`.
    - The document ID corresponds to the user's uid, so you can easily find documents without queries, with each user having their own recent list. 
    - It features two fields: an array of at most five items (each having an id, name, price, and vendorId) named `items` and `updatedAt`.
    - When a user selects a menu item, the `addRecent` function in `useRecentItems.js` adds the item at the start of the list, removes any previous entries, keeps only five entries through `slice(0, 5)`, and writes the changes with `saveRecent` (`setDoc`). 
    - The following code is where the data is fetched:
        `onSnapshot(doc(db, 'recent', uid), (snap) => onData(snap.exists() ? (snap.data().items ?? []) : []), onError)`
    - It's wrapped in `useEffect` and the unsubscribe function is returned as the cleanup.
    - As the list is in the cloud and it is being read with `onSnapshot`, a page refresh makes no difference and the same data is visible in different browsers.
    - export function subscribeToRecent(uid, onData, onError) {
        return onSnapshot(
            doc(db, 'recent', uid),                                   // ONE document per user
            (snap) => onData(snap.exists() ? (snap.data().items ?? []) : []),  // no doc yet = empty list
            onError,
        )
      }

# Week 7 reflection
1.  allow update: if signedIn()
      && resource.data.vendorOwnerUid == request.auth.uid
      && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status']);

    - This is the rule that lets a vendor change an order's status.
    - `allow update` is used when someone edits an existing order with `updateDoc`.
    - `signedIn()` is `request.auth != null`, so guests and users that aren't signed in cannot proceed. 
    - The second line compares `resource.data.vendorOwnerUid`, which is the order as it is stored now, with the uid of the person making the request.
    - Only the owner of the shop that received the order passes, so a student or another vendor is stopped by this line.
    - The third line `request.resource.data`, the order as it would be after the update, and `diff(...)` compares it with the stored order. 
    - `affectedKeys()` is the list of fields that changed, and `hasOnly(['status'])` means status is the only one. 
    - So even the real owner cannot change the total, the items or the student.
    - All three conditions are joined with `&&`, so all of them must be true or Firestore answers permission-denied.

2. 
    (a) users/{uid}
    - Who can Read: The user themself, or an admin.
    - Who can write:    - Create: the user, only with role 'student'. 
                        - Update: an admin, or the user if the role is not changed. 
                        - Delete: admin only.   
    (b) vendors/{id}
    - Who can Read: Anyone, for approved shops (queries must use approved == true). The owner can read their own shop even if not approved. Admin reads all.
    - Who can write:    - Create: admin, or a signed-in user applying for their own shop with approved false. 
                        - Update: admin, or the owner if approved and ownerUid are not changed. 
                        - Delete: admin only.
    (c) vendors/{id}/menu/{itemId}
    - Who can Read: Anyone (read is open).
    - Who can Write: Admin, or the owner of that shop.
    (d) orders/{id}
    - Who can Read: The student who placed it, the vendor who owns the shop, or an admin.
    - Who can Write:    - Create: a signed-in student for themselves, status 'Received', and the correct vendorOwnerUid. 
                        - Update: the vendor owner (only status changes), or the student (only pickupTime, only while Received). 
                        - Delete: the student, only while Received.
    (e) recent/{uid}
    - Who can Read: Only that user.
    - Who can Write: Only that user.

3.  - React and RoleRoute run inside the browser, and the browser belongs to the user.
    - A student can open F12, or write their own script using the same Firebase config, and call `updateDoc` on a menu item directly without ever seeing my dashboard buttons.
    - Hiding a button only makes the interface tidy. 
    - What actually stops the student is the Firestore Security Rules, which run on Google's servers on every request, where the user cannot change them.
    - The menu rule only allows a write if `vendorOwner(vendorId)` equals `request.auth.uid`, or the user is an admin.
    - A student's uid does not match, so the request fails with permission-denied.
    - I proved this in the Rules Playground and by running `updateDoc` as a student in the console.

    - Both React and RoleRoute are client-side and therefore under the student's control.
    - They can manually open F12 or write their own script, using identical Firebase configuration to the code, and run the `updateDoc()` function on a menu item, never even viewing my dashboard button.
    - Concealing buttons simply leads to a clean UI.
    - However, it is the Firestore Security Rules that truly prevent a student from making changes.
    - These are hosted on Google servers and are therefore inaccessible for amendment by the user.
    - The menu security rule permits a student to write data only if the value of `vendorOwner(vendorId)` is identical to that of `request.auth.uid` or if the user is an admin.
    - As the student's uid differs, students are denied permission to make updates. 
    - This is confirmed through Rules Playground, and also by executing the `updateDoc()` function as a student in the console.

# Week 8 reflection

1. 15 tests across four files, run with `npm run test:run`:
    - validation.test.js: This test suite checks the ‘validateCheckout’ function. For a fully completed order there are no errors raised. However, if the form is left blank then errors are raised for name, mahallah and pickupTime. Orders with a pickup time of 23:15 are also rejected. This test would identify issues where users alter opening times and/or fail to check a particular field – allowing inappropriate orders to pass through.

    - MenuItemCard.test.jsx: This test suite confirms that both name and price (to 2 decimal places) are displayed, and that ‘Add to cart’ invokes the onAdd function passing in the relevant menu item. It also confirms that for items which are sold out the ‘Add to cart’ button is disabled. This test would recognise both incorrect pricing information and buttons which add sold out items to customers’ shopping carts.

    - ProtectedRoute.test.jsx: Using a mock ‘useAuth’, unauthenticated users are redirected to the log-in page and authenticated users view the relevant page. This test would recognise where unauthenticated users can view both /cart and /orders – which should not be permitted.

    - features.test.js: This test suite verifies that ‘addRecentItem’ works correctly. Newest items appear first and there are no duplicate entries – with a limit of just 5 items. Importantly, the original array is not modified and only 4 properties are saved. The "maximum of 5" and ‘original array not modified’ tests represent my own test scenarios. They would recognise when the recent items list never ends (for example) or where the original array is modified and therefore React does not re-render.

2.
- Setting up: I executed ‘firebase login’ and ‘firebase init hosting’ for my project, specifying public folder ‘dist’, single page app (Yes) and GitHub (No). I also inserted my rewrite rule `"source": "**"` into index.html and my firestore.rules into firebase.json. Finally I executed ‘npm run deploy’ to both build and upload my app. My app can then be accessed using https://campuseats-2418979.web.app/

- Issue: My second attempt to deploy using ‘npm run deploy’ failed. Initially, I was told that my login details were invalid – which I re-established using ‘firebase login --reauth’. Later I received an error relating to ‘resolving hosting target of a site with no site name’ as my project did not have a Hosting site (as the ‘firebase init hosting’ process had failed). Subsequently I was informed that ‘firebase init’ could not access my project and then ‘Failed to make request’ to Google’s API’s. Only after I consulted AI did I discover what was wrong. It suggested I try connecting to a mobile hot-spot to resolve the issue. I then successfully deployed my app which worked (without 404) at /orders. 
- Whilst investigating further I also identified an issue with my Orders page which indicated ‘Placed Invalid Date’ – as my OrdersPage.jsx was still accessing an old ‘placedAt’ field from Week 4, whilst orders in Firestore use a ‘createdAt’ field. I updated my code to use ‘order.createdAt.toDate()’ (and added a ‘just now’ value to display where the server’s order creation time is still null) and re-deployed.

3.Adding to cart
- In week 7 I also added a ‘vendorOwnerUid’ to each cart item (when adding to cart) and cart data is stored in local storage. 
- Later I updated the ‘ownerUid’ for a shop and at this point there were items in customers carts which still had ‘vendorOwnerUid: null’. 
- Consequently, new orders were created (and stored) without an owner and so were not displayed on vendors dashboards. 
- I would not store an owners UID with cart items. Instead, I would store just a ‘vendorId’ for each cart item and then retrieve the relevant owner information from the vendor’s data when placing an order (placeOrders). 
- This ensures that the most up-to-date owner is always used and stops old carts affecting a vendors dashboard.

