import CustomNavbar from '@/components/layout/bars/navbar/custom/custom-navbar'
import React from 'react'

export default function AddressPage() {
    return (
        <div>
          <CustomNavbar customText={"Address Book"}/>
          <div className="space-y-6">
            {/* <h2 className="text-xl font-bold text-gray-800">Address Book</h2> */}
            <div className="space-y-4">
              {[1, 2].map((addr) => (
                <div 
                  key={addr}
                  className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center"
                >
                  <p>123, Cozy Street, Candle City, India</p>
                  <div className="space-x-2">
                    <button className="text-sky-blue hover:underline">Edit</button>
                    <button className="text-cta-click hover:underline">Delete</button>
                  </div>
                </div>
              ))}
              <button className="mt-2 bg-cta text-white px-4 py-2 rounded-md hover:bg-cta-click transition">
                Add New Address
              </button>
            </div>
          </div>
        </div>
        
    )
}


