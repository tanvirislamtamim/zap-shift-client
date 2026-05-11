import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';

const MyParcels = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();

    const handlePay = (id)=>{
        navigate(`/dashboard/payment/${id}`)
    }

    const {
        data: parcels = [],
        refetch,
        isLoading,
        error
    } = useQuery({
        queryKey: ['my-parcels', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(
                `/parcels?senderEmail=${user?.email}`
            );
            return res.data;
        }
    });

    // 🔥 SWEET ALERT DELETE
    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "This parcel will be deleted permanently!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, delete it!'
        });

        if (result.isConfirmed) {
            try {
                Swal.fire({
                    title: 'Deleting...',
                    allowOutsideClick: false,
                    didOpen: () => Swal.showLoading()
                });

                const res = await axiosSecure.delete(`/parcels/${id}`);

                await refetch();

                Swal.fire({
                    icon: 'success',
                    title: 'Deleted!',
                    text: 'Parcel deleted successfully',
                    timer: 1500,
                    showConfirmButton: false
                });

            } catch (error) {
                Swal.fire({
                    icon: 'error',
                    title: 'Oops!',
                    text: 'Delete failed!'
                });
            }
        }
    };

    const handleView = (parcel) => {
        console.log(parcel);
    };

    if (isLoading) return <p className="text-center mt-10">Loading...</p>;
    if (error) return <p className="text-center text-red-500">Error</p>;

    // 🔥 stats
    const total = parcels.length;
    const paid = parcels.filter(p => p.paymentStatus === "paid").length;
    const pending = total - paid;

    return (
        <div className="p-8 bg-[#F4F7FE] min-h-screen">

            {/* 🔥 TITLE */}
            <h1 className="text-3xl font-bold mb-6 text-[#003E47]">
                All Deliveries
            </h1>

            {/* 🔥 STATS (like screenshot) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

                <div className="bg-white p-5 rounded-xl shadow-sm border">
                    <p className="text-gray-500 text-sm">Total</p>
                    <h2 className="text-2xl text-black font-bold">{total}</h2>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border">
                    <p className="text-gray-500 text-sm">Paid Return</p>
                    <h2 className="text-2xl font-bold text-green-600">{paid}</h2>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm border">
                    <p className="text-gray-500 text-sm">Return</p>
                    <h2 className="text-2xl font-bold text-orange-500">{pending}</h2>
                </div>

            </div>

            {/* 🔥 TABLE */}
            <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">

                <table className="table w-full">

                    {/* HEAD */}
                    <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                        <tr>
                            <th>Cons ID</th>
                            <th>Store</th>
                            <th>Recipient Info</th>
                            <th>Delivery Status</th>
                            <th>Amount</th>
                            <th>Payment</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    {/* BODY */}
                    <tbody>

                        {parcels.map((parcel) => {

                            

                            return (
                                <tr key={parcel._id} className="hover">

                                    {/* ID */}
                                    <td className="text-gray-600 font-medium">
                                        #PTD{parcel._id.slice(-6)}
                                    </td>

                                    {/* STORE */}
                                    <td className="text-gray-600">
                                        {parcel.senderName}
                                    </td>

                                    {/* RECIPIENT */}
                                    <td>
                                        <p className="font-semibold">{parcel.receiverName}</p>
                                        <p className="text-xs text-gray-400">
                                            {parcel.receiverDistrict}
                                        </p>
                                    </td>

                                    {/* STATUS */}
                                    <td>
                                        <span className="text-green-500 font-semibold">
                                            {parcel.deliveryStatus || "Pending"}
                                        </span>
                                    </td>

                                    {/* AMOUNT */}
                                    <td className="text-sm text-gray-500">
                                         {parcel.cost} ৳
                                    </td>

                                    {/* PAYMENT */}
                                    <td>
                                        <span className={`font-semibold ${
                                            parcel.payment_status === "paid"
                                                ? "text-green-600"
                                                : "text-red-500"
                                        }`}>
                                            {parcel.payment_status || "Unpaid"}
                                        </span>
                                    </td>

                                    {/* ACTIONS */}
                                    <td className="flex gap-2">

                                        {
                                            parcel.payment_status !== "paid" && (
                                                <button
                                                    onClick={() => handlePay(parcel._id)}
                                                    className="btn btn-xs bg-lime-300 border-none"
                                                >
                                                    Pay
                                                </button>
                                            )
                                        }

                                        <button
                                            onClick={() => handleView(parcel)}
                                            className="btn btn-xs bg-blue-100 text-black border-none"
                                        >
                                            View
                                        </button>

                                        <button
                                            onClick={() => handleDelete(parcel._id)}
                                            className="btn btn-xs bg-red-100 text-red-600 border-none"
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>
                            );
                        })}

                    </tbody>

                </table>

                {parcels.length === 0 && (
                    <p className="text-center py-10 text-gray-400">
                        No parcels found
                    </p>
                )}

            </div>
        </div>
    );
};

export default MyParcels;