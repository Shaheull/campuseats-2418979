import { useState } from 'react'

const MAHALLAHS = ['Ali', 'Aminah', 'Faruq', 'Asiah', 'Bilal', 'Hafsa', 'Uthman', 'Zubair']

// [VALIDATE] plain function: values in, errors object out. {} = valid
function validate(values) {
  const errors = {}
  if (values.name.trim().length < 3) errors.name = 'Enter your name (at least 3 characters).'
  if (!values.mahallah) errors.mahallah = 'Choose your mahallah.'
  if (!values.pickupTime) {
    errors.pickupTime = 'Choose a pickup time.'
  } else if (values.pickupTime < '07:00' || values.pickupTime > '22:00') {
    errors.pickupTime = 'Pickup time must be between 7:00 am and 10:00 pm.'
  }
  return errors
}

function CheckoutForm({ defaultName = '', onPlaceOrder }) {                                           // function prop from the parent
  // [STATE] one object for all fields, one object for errors
  const [values, setValues] = useState({ name: defaultName, mahallah: '', pickupTime: '' })
  const [errors, setErrors] = useState({})

  // [HANDLER] ONE handler for every input. The input's name="" must match a key
  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  // [HANDLER] submit
  function handleSubmit(event) {
    event.preventDefault()                  // [WATCH] stops the page reloading
    const found = validate(values)
    setErrors(found)                        // show the errors (or clear them)
    if (Object.keys(found).length === 0) {  // no error keys = valid
      onPlaceOrder(values)                  // send data UP to the parent
    }
  }

  return (
    // [JSX] noValidate so OUR validation runs, not the browser's
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h3>Checkout</h3>

      <label htmlFor="name">Name</label>
      <input id="name" name="name" value={values.name} onChange={handleChange} />
      {errors.name && <p className="field-error">{errors.name}</p>}

      <label htmlFor="mahallah">Mahallah</label>
      <select id="mahallah" name="mahallah" value={values.mahallah} onChange={handleChange}>
        <option value="">Select…</option>
        {MAHALLAHS.map((m) => <option key={m} value={m}>{m}</option>)}
      </select>
      {errors.mahallah && <p className="field-error">{errors.mahallah}</p>}

      <label htmlFor="pickupTime">Pickup time</label>
      <input id="pickupTime" name="pickupTime" type="time"
        value={values.pickupTime} onChange={handleChange} />
      {errors.pickupTime && <p className="field-error">{errors.pickupTime}</p>}

      <button type="submit" className="btn">Place order</button>
    </form>
  )
}
export default CheckoutForm