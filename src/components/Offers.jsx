import React from 'react'

const offers = [
  {
    id: 1,
    title: 'Spring Relaxation Package',
    description: 'Enjoy 30% off on our full body massage package',
    discount: '30%',
    validity: 'Valid till Oct 31, 2025',
  },
  {
    id: 2,
    title: 'Facial & Spa Combo',
    description: 'Get 20% off when you book facial and spa together',
    discount: '20%',
    validity: 'Valid till Nov 15, 2025',
  },
  {
    id: 3,
    title: 'Loyalty Member Discount',
    description: 'Exclusive 15% discount for our regular customers',
    discount: '15%',
    validity: 'Ongoing',
  },
  {
  id: 4,
  title: 'New Year Wellness Special',
  description: 'Celebrate the new year with a 25% discount on all massage services',
  discount: '25%',
  validity: 'Valid till Jan 31, 2026',
},
{
  id: 5,
  title: 'Couples Spa Retreat',
  description: 'Enjoy a relaxing couples massage package at 20% off',
  discount: '20%',
  validity: 'Valid till Dec 31, 2025',
},
{
  id: 6,
  title: 'Weekend Rejuvenation Offer',
  description: 'Get 10% off on weekend bookings for any spa treatment',
  discount: '10%',
  validity: 'Valid on Saturdays and Sundays only',
}

];

const Offers = () => {
  return (
    <div className="bg-[#F2E9E4] md:px-[13.5vw] flex justify-center flex-col px-4 py-10">
      <h1 className="text-6xl text-[#4CA1A3] font-serif mb-8">
        Special Offers & Packages
      </h1>
      <div className="grid gap-24 md:grid-cols-3">
        {offers.map(({ id, title, description, discount, validity }) => (
          <div key={id} className="border rounded-lg p-6 shadow-lg hover:shadow-xl transition duration-300">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
              <span className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full">
                {discount} OFF
              </span>
            </div>
            <p className="text-orange-500 mb-4 text-lg">{description}</p>
            <p className="text-yellow-500 text-lg mb-6">{validity}</p>
            <button className='text-2xl font-normal px-2 py-2 bg-[#4CA1A3] text-white rounded-md'><a href="tel:+919599640720">Redeem Offer</a></button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Offers