import { memo } from 'react'

function MenuItemCard({ item, onAdd, onView }) {
 return (
 <article className="card menu-card" onClick={() => onView?.(item)}>
 <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>
 <p className="tag">{item.category}</p>
 <h3>{item.name}</h3>
 <p className="muted">{item.description}</p>
 <p className="price">RM {item.price.toFixed(2)}</p>
 <button className="btn"        // disabled when not available
    disabled={!item.available} // [WATCH] arrow function! NOT onClick={onAdd(item)}
    onClick={() => onAdd(item)}>    
 {item.available ? 'Add to cart' : 'Sold out'}  {/* ternary: A or B */}
 </button>
 </article>
 )
}
export default memo(MenuItemCard) // re-render only when item or onAdd change
