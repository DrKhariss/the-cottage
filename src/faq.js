import React from 'react'
import { useState } from 'react'

export default function FAQComponent() {

    const [selected, setSelected] = useState(null)

    const toggle = (i) => {
      if (selected === i) {
        return setSelected(null)

      }
        setSelected(i)
 
    }

  return (
    <div className='faq-component'>
        <div className='faq-content'>
            {data.map((item, i) => (
                <div key={i} className='faq-item'>
                    <div className='faq-question' onClick={() => toggle(i)}>
                        <h2>{item.Question}</h2>
                        <span className='faq-icon'>
                            {selected === i ? '-' : '+'}
                        </span>
                    </div>
                    <div className={selected === i ? 'faq-answer show' : 'faq-answer'}>
                        <p>{item.Answer}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export const data = [
    {
        Question: 'How can I book?',
        Answer: 'You can book via phone or email or via our online booking system. We will get back to you within 24 hrs to confirm dates'
    },
    {
        Question: 'How old do I have to be to book the accommodation ?',
        Answer: 'You must be at least 18 years of age'
    },
    {
        Question: 'How many people does the accommodation sleep?',
        Answer: 'The Cottage sleeps a maximum of 6 guests plus a child under two in a travel cot. Only guests listed on the booking form can stay in the property without the owners written consent.'
    },
    {
        Question: 'Do you allow dog?',
        Answer: 'Yes – you may bring one dog fully house trained that is neither aggressive breed or a mix of aggressive breed. No other pets are accepted. Please do not leave your dog alone in The Cottage. There is a non refundable pet fee £50. Please refer to our dog policy in T&C’s.'
    },
    {
        Question: 'Is smoking allowed?',
        Answer: 'The interior of The Cottage  is no-smoking of any substance including cigarettes and e-cigarettes. Smoking is only permitted outdoors with all doors and windows closed. Should it be found that this clause has been breached, the security bond will not be returned at the end of the rental period and will be used to pay for a deep clean on the cottage.'
    },
    {
        Question: 'Where do i collect my keys?',
        Answer: 'Key code and location of the key lock box will be sent by email &/or text message 24hrs before checkin'
    },
    {
        Question: 'What time can I arrive/checkin and what time do I have to depart/check out?',
        Answer: 'Standard arrival/checkin time is between 1600 hrs – 2300 hrs. Departure checkout is 1000 hrs. We pride ourselves on making sure The Cottage is spotlessly clean for your stay. The period between 1000hrs – 1600hrs allows our cleaners enough time to got the premises ready for you after our previous guests have departed and are heading home. However, for direct bookings as long as there are no arrivals or departures on the relevant days, we offer extended times free of charge and you may arrive/check in from 1300 hrs and depart/checkout by 1200 hrs.'
    },
    {
        Question: 'What do I do if there is a problem at The Cottage?',
        Answer: 'You will be given my personnel mobile number so that you can contact me to solve any problems that may arise. I live directly behind The Cottage so can come and assist if it cannot re resolved over the phone.'
    },
    {
        Question: 'Do you allow children?',
        Answer: 'Children are welcome but the premises are not fully childproofed. Please see T&C’s for full details.'
    },
    {
        Question: 'What happens if I am sick or the weather is bad and unable to stay at The Cottage.',
        Answer: 'Please read carefully our cancellation policy and note we strongly advise guests to purchase travel insurance so you receive a full refund in the event you are unable to make your reservation at the last minute.'
    },
]
