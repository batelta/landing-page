import Airtable from 'airtable'
import {useState} from 'react'

//API to Airtable
const base=new Airtable({apiKey:import.meta.env.VITE_AIRTABLE_API_KEY}).base(import.meta.env.VITE_AIRTABLE_BASE_ID)


export default function Form() {

const [firstName, setFirstName] = useState('')
const [lastName, setLastName] = useState('')
const [email, setEmail] = useState('')
const [message, setMessage] = useState('')

//states for errors in form
const [firstNameError, setFirstNameError] = useState('')
const [lastNameError, setLastNameError] = useState('')
const [emailError, setEmailError] = useState('')

//states for success/err msgs
const [success, setSuccess] = useState(false)
const [error, setError] = useState(false)

//state for loading button
const [isSubmitting,setIsSubmitting]=useState(false)

  const insertRecord = (firstName,lastName,email,message) => {
  base("Landing Page").create(
    {
      "First Name": firstName,
      "Last Name":lastName,
      Email: email,
      Message: message
    },
    function (err) {
      if (err) {
      setError(true)
        console.error(err);
        setIsSubmitting(false);
        return;
      }
      setFirstName('')
      setLastName('')
      setEmail('')
      setMessage('')
      setSuccess(true)
      setIsSubmitting(false)
    }
  );
};
const handleSubmit = (e) => {
        e.preventDefault()
    setFirstNameError('')
    setLastNameError('')
    setEmailError('')
    setSuccess(false)
    setError(false)
    setIsSubmitting(true)
//added a var to check for all errs at once 
    let hasError = false

    //checks for mistakes in the inputs
    if (!firstName) {setFirstNameError('First name is required')
    hasError=true
    }
    if (!lastName) {setLastNameError('Last name is required')
    hasError=true
    }
    if (!email.includes('@') || !email.includes('.')) {
    setEmailError('Email format is incorrect')
    hasError=true
    }
    if (hasError) {setIsSubmitting(false) 
    return
    }
 
  insertRecord(firstName, lastName, email, message)
}


  return (

    <form>
     {success && <p className="text-green-600 font-light text-lg">Thanks! We'll be in touch soon 🐾</p>}
     {error && <p className="text-red-600 font-light text-lg">Sorry! there was an error ,please try again later </p>}

      <div className="space-y-4 p-4 ">                
        <div className="border-b border-gray-900/10 pb-12 ">
          <h2 className="text-base/7 font-extralight text-gray-900 text-lg">Personal Information</h2>
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
            <div className="sm:col-span-3">
              <label htmlFor="first-name" className="block text-sm/6 font-extralight text-gray-900 ">
                First name
              </label>
              <div className="mt-2">
                <input
                  id="first-name"
                  name="first-name"
                  type="text"
                    value={firstName}
                    onChange={(e)=>setFirstName(e.target.value)}
                  autoComplete="given-name"
                 className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 border border-[#6B5244]  placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[#6B5244] sm:text-sm/6"
                />
              </div>
             {firstNameError && <p className="text-red-500 text-xs">{firstNameError}</p>}
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="last-name" className="block text-sm/6 font-extralight text-gray-900">
                Last name
              </label>
              <div className="mt-2">
                <input
                  id="last-name"
                  name="last-name"
                  type="text"
                   value={lastName}
                    onChange={(e)=>setLastName(e.target.value)}
                  autoComplete="family-name"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 border border-[#6B5244] placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[#6B5244] sm:text-sm/6"
                />
              </div>
            {lastNameError && <p className="text-red-500 text-xs">{lastNameError}</p>}
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="email" className="block text-sm/6 font-extralight text-gray-900">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                   value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                  autoComplete="email"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 border border-[#6B5244] placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-[#6B5244] sm:text-sm/6"
                />
              </div>
            {emailError && <p className="text-red-500 text-xs">{emailError}</p>}
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="message" className="block text-sm/6 font-extralight text-gray-900">
                Message
              </label>
              <div className="mt-2">
                <input
                  id="message"
                  name="message"
                  type="text"
                    placeholder="Tell us a little about yourself .."
                   value={message}
                    onChange={(e)=>setMessage(e.target.value)}
                  autoComplete="off"
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 border border-[#6B5244] placeholder:text-gray-400 placeholder:text-[10px] md:placeholder:text-sm focus:outline-2 focus:-outline-offset-2 focus:outline-[#6B5244] sm:text-sm/6"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-x-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-[#D4CFC9] px-3 py-2 text-sm font-extralight text-white shadow-xs hover:bg-[#6B5244] focus-visible:outline-2 focus-visible:outline-offset-2 focus:outline-[#6B5244]"
       onClick={handleSubmit}>
        {isSubmitting ? "Loading":"Submit"}
          
        </button>
      </div>
    </form>
  )
}
