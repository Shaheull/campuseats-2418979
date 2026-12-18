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
