import React from "react";

export default function CountryLayout({children}:{children:React.ReactNode}) {
    return (
        <div className="w-screen bg-purple-200">
            <h1 className="text-3xl text-purple-700 font-bold">Country</h1>
            {children}
        </div>
    ) 
}