import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';


const TrackParcel = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();
    const [inputValue, setInputValue] = useState(id || '');

    const { data: trackingHistory = [], isPending } = useQuery({
        queryKey: ['trackingHistory', id],
        enabled: !!id,
        queryFn: async () => {
            const res = await axiosSecure.get(`/tracking-history/${id}`);
            return res.data;
        }
    });

    const handleSearch = (e) => {
        e.preventDefault();
        if (inputValue) navigate(`/dashboard/track/${inputValue}`);
    };

    // সবশেষ আপডেটটি বের করা (যেহেতু ব্যাকএন্ড থেকে সর্ট হয়ে আসছে, তাই প্রথমটিই লেটেস্ট)
    const currentStatus = trackingHistory[0];

    return (
        <div className="max-w-4xl mx-auto my-10 p-8 bg-white rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-3xl font-bold text-[#003d3d] mb-6">Real-time Tracking</h2>

            <form onSubmit={handleSearch} className="flex gap-3 mb-12">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter Tracking ID..."
                    className="input input-bordered w-full bg-[#f9fafb] text-black"
                />
                <button type="submit" className="btn bg-[#c5e671] text-[#003d3d] border-none px-10 font-bold">Search</button>
            </form>

            {isPending && id && <span className="loading loading-spinner loading-lg block mx-auto"></span>}

            {trackingHistory.length > 0 ? (
                <div className="space-y-12">
                    {/* কারেন্ট স্ট্যাটাস কার্ড */}
                    <div className="bg-[#003d3d] text-white p-6 rounded-2xl flex justify-between items-center">
                        <div>
                            <p className="opacity-70 text-sm">Current Status</p>
                            <h3 className="text-2xl font-bold uppercase">{currentStatus.status}</h3>
                        </div>
                        <div className="text-right">
                            <p className="opacity-70 text-sm">Last Location</p>
                            <p className="text-lg font-semibold">{currentStatus.location}</p>
                        </div>
                    </div>

                    {/* ট্র্যাকিং টাইমলাইন (Vertical Timeline) */}
                    <div>
                        <h4 className="text-xl font-bold text-[#003d3d] mb-6">Shipment Journey</h4>
                        <div className="relative border-l-2 border-gray-200 ml-4 space-y-8">
                            {trackingHistory.map((step, index) => (
                                <div key={index} className="relative pl-8">
                                    {/* টাইমলাইন ডট */}
                                    <span className={`absolute -left-[11px] top-1 w-5 h-5 rounded-full border-4 border-white ${index === 0 ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]' : 'bg-gray-300'}`}></span>
                                    
                                    <div>
                                        <p className={`font-bold ${index === 0 ? 'text-green-600' : 'text-[#003d3d]'}`}>
                                            {step.status.toUpperCase()}
                                        </p>
                                        <p className="text-sm text-gray-500">{new Date(step.updatedAt).toLocaleString()}</p>
                                        <p className="text-gray-700 mt-1">{step.location}</p>
                                        {step.note && <p className="text-xs italic text-gray-400 mt-1">Note: {step.note}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                id && !isPending && <p className="text-center text-red-500 font-medium">No tracking history found for this ID.</p>
            )}
        </div>
    );
};

export default TrackParcel;