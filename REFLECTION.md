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