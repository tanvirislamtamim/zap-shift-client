import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';

const SendParcel = () => {
    const { register, handleSubmit, control } = useForm();
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();

    const serviceCenters = useLoaderData() || [];
    const regions = [...new Set(serviceCenters.map(c => c.region))];

    const senderRegion = useWatch({ control, name: 'senderRegion' });
    const receiverRegion = useWatch({ control, name: 'receiverRegion' });

    const districtsByRegion = (region) => {
        return serviceCenters
            .filter(c => c.region === region)
            .map(d => d.district);
    };

    const handleSendParcel = data => {
        // --- DB তে ইমেইল সেভ করার জন্য এই লাইনটি যোগ করা হয়েছে ---
        data.email = user?.email; 

        const isDocument = data.parcelType === 'document';
        const isSameDistrict = data.senderDistrict === data.receiverDistrict;
        const parcelWeight = parseFloat(data.parcelWeight) || 0;

        let cost = 0;
        if (isDocument) {
            cost = isSameDistrict ? 60 : 80;
        } else {
            if (parcelWeight < 3) {
                cost = isSameDistrict ? 110 : 150;
            } else {
                const minCharge = isSameDistrict ? 110 : 150;
                const extraWeight = parcelWeight - 3;
                const extraCharge = extraWeight * 40 + (isSameDistrict ? 0 : 40);
                cost = minCharge + extraCharge;
            }
        }

        data.cost = cost;

        Swal.fire({
            title: "Agree with the Cost?",
            text: `You will be charged ${cost} taka!`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm and Continue!"
        }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.post('/parcels', data).then(res => {
                    if (res.data.insertedId) {
                        navigate('/dashboard/myParcels');
                        Swal.fire({
                            icon: "success",
                            title: "Parcel created successfully!",
                            timer: 2000
                        });
                    }
                });
            }
        });
    };

    const inputClass = "input input-bordered w-full bg-[#f9fafb] border-gray-300 text-black focus:border-[#003d3d] focus:outline-none placeholder-gray-400";
    const labelClass = "label text-black text-sm font-bold";

    return (
        <div className="max-w-5xl mx-auto my-10 p-10 bg-white rounded-3xl shadow-sm border border-gray-200">
            <h2 className="text-4xl font-bold text-[#003d3d] mb-2">Send A Parcel</h2>
            <p className="text-xl font-semibold text-[#003d3d] mb-8">Enter your parcel details</p>

            <form onSubmit={handleSubmit(handleSendParcel)} className="space-y-8">
                {/* Parcel Type Radio */}
                <div className="flex gap-8 items-center border-b border-gray-100 pb-6">
                    <label className="flex items-center gap-2 cursor-pointer font-medium text-black">
                        <input type="radio" {...register('parcelType')} value="document" className="radio radio-success radio-sm" defaultChecked />
                        Document
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer font-medium text-black">
                        <input type="radio" {...register('parcelType')} value="non-document" className="radio radio-success radio-sm" />
                        Not-Document
                    </label>
                </div>

                {/* Parcel Name & Weight */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-control">
                        <label className={labelClass}>Parcel Name</label>
                        <input type="text" {...register('parcelName')} placeholder="Parcel Name" className={inputClass} />
                    </div>
                    <div className="form-control">
                        <label className={labelClass}>Parcel Weight (KG)</label>
                        <input type="number" step="0.1" {...register('parcelWeight')} placeholder="Parcel Weight (KG)" className={inputClass} />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Sender Details Column */}
                    <div className="space-y-5">
                        <h4 className="text-lg font-bold text-[#003d3d] border-b pb-2">Sender Details</h4>
                        <div className="form-control">
                            <label className={labelClass}>Sender Name</label>
                            <input type="text" {...register('senderName')} defaultValue={user?.displayName} className={inputClass} />
                        </div>
                        <div className="form-control">
                            <label className={labelClass}>Address</label>
                            <input type="text" {...register('senderAddress')} placeholder="Address" className={inputClass} />
                        </div>
                        <div className="form-control">
                            <label className={labelClass}>Sender Phone No</label>
                            <input type="text" {...register('senderPhone')} placeholder="Sender Phone No" className={inputClass} />
                        </div>
                        <div className="form-control">
                            <label className={labelClass + ' pr-4'}>Your District</label>
                            <select {...register('senderDistrict')} className="select select-bordered bg-[#f9fafb] border-gray-300 text-black">
                                <option disabled selected>Select your District</option>
                                {serviceCenters.map((d, i) => <option key={i} value={d.district}>{d.district}</option>)}
                            </select>
                        </div>
                        <div className="form-control">
                            <label className={labelClass}>Pickup Instruction</label>
                            <textarea {...register('pickupInstruction')} className="textarea textarea-bordered h-24 bg-[#f9fafb] border-gray-300 text-black" placeholder="Pickup Instruction"></textarea>
                        </div>
                    </div>

                    {/* Receiver Details Column */}
                    <div className="space-y-5">
                        <h4 className="text-lg font-bold text-[#003d3d] border-b pb-2">Receiver Details</h4>
                        <div className="form-control">
                            <label className={labelClass}>Receiver Name</label>
                            <input type="text" {...register('receiverName')} placeholder="Receiver Name" className={inputClass} />
                        </div>
                        <div className="form-control">
                            <label className={labelClass}>Receiver Address</label>
                            <input type="text" {...register('receiverAddress')} placeholder="Address" className={inputClass} />
                        </div>
                        <div className="form-control">
                            <label className={labelClass}>Receiver Contact No</label>
                            <input type="text" {...register('receiverPhone')} placeholder="Receiver Contact No" className={inputClass} />
                        </div>
                        <div className="form-control">
                            <label className={labelClass + ' pr-4'}>Receiver District</label>
                            <select {...register('receiverDistrict')} className="select select-bordered bg-[#f9fafb] border-gray-300 text-black">
                                <option disabled selected>Select your District</option>
                                {serviceCenters.map((d, i) => <option key={i} value={d.district}>{d.district}</option>)}
                            </select>
                        </div>
                        <div className="form-control">
                            <label className={labelClass}>Delivery Instruction</label>
                            <textarea {...register('deliveryInstruction')} className="textarea textarea-bordered h-24 bg-[#f9fafb] border-gray-300 text-black" placeholder="Delivery Instruction"></textarea>
                        </div>
                    </div>
                </div>

                <div className="mt-6">
                    <p className="text-sm text-gray-500 mb-4 font-medium italic">* PickUp Time 4pm-7pm Approx.</p>
                    <button type="submit" className="btn bg-[#c5e671] hover:bg-[#b3d35f] text-[#003d3d] border-none px-8 font-bold text-base">
                        Proceed to Confirm Booking
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SendParcel;