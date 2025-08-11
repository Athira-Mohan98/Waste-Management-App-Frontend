import React, { useEffect, useState } from 'react'


function AgentFooter() {
const quotes = [
  "The Earth is what we all have in common. – Wendell Berry",
  "We won’t have a society if we destroy the environment. – Margaret Mead",
  "Reduce what you buy, reuse what you have, recycle what you can.",
  "Nature provides a free lunch, but only if we control our appetites. – William Ruckelshaus",
  "There is no planet B. Take care of the one you have.",
  "If you want to leave a legacy, leave a green one.",
  "Every bottle you recycle is a promise to the planet.",
  "Don’t wait for change. Be the reason nature breathes better today."
];
const [quote, setQuote] = useState(() => 
  quotes[Math.floor(Math.random() * quotes.length)]
);

  return (
    <div>
      <div className="mt-18 text-center italic text-xl text-white bg-green-700 py-17">
  “{quote}”
  <h3 className='text-center text-white text-md'>Join us in managing waste through reduce, reuse, and recycle methods. Let nature 🌳 breath again... For more queries send an email to : <a href="mailto:ecoguardian@gmail.com" className='hover:text-lime-300'>Ecoguardian@gmail.com</a></h3>
</div>
    </div>
  )
}
  

export default AgentFooter
