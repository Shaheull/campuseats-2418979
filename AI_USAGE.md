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
