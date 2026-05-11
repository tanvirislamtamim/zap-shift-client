import React from 'react';
import useAuth from '../../../hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

const PaymentHistory = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: payments = [], isPending,  } = useQuery({
        // queryKey-তে ইমেইল দিলে যখনই ইউজার চেঞ্জ হবে, ডাটা অটো আপডেট হবে
        queryKey: ['payments', user?.email],
        
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get('/payments');
            return res.data;
        }
        
    });
    console.log(user.email)

    if (isPending) {
        return (
            <div className="flex justify-center items-center min-h-[200px]">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }



    return (
        <div className="p-6">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-black">Payment History</h2>
                <p className="text-gray-500">Total Payments: {payments.length}</p>
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="table w-full">
                    {/* Head */}
                    <thead className="bg-gray-100">
                        <tr>
                            <th className='text-black font-semibold'>#</th>
                            <th className='text-black font-semibold'>email</th>
                            <th className='text-black font-semibold'>Transaction ID</th>
                            <th className='text-black font-semibold'>Amount</th>
                            <th className='text-black font-semibold'>Status</th>
                            <th className='text-black font-semibold'>Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {payments.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center text-gray-500 py-10 text-lg">
                                    No payment history found
                                </td>
                            </tr>
                        ) : (
                            payments.map((payment, index) => (
                                <tr key={payment._id} className="hover:bg-gray-50">
                                    <td className="text-black">{index + 1}</td>
                                    <td className='text-black font-medium'>
                                        {payment.email}
                                    </td>
                                    <td className="font-mono text-blue-600 text-xs">
                                        {payment.transactionId}
                                    </td>
                                    <td className='text-black font-medium'>
                                        ${payment.cost}
                                    </td>
                                    <td>
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${payment.payment_status === 'succeeded' || payment.payment_status === 'paid'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-orange-100 text-orange-700'
                                            }`}>
                                            {payment.payment_status}
                                        </span>
                                    </td>
                                    <td className="text-gray-600">
                                        {payment.paid_at ? new Date(payment.paid_at).toLocaleDateString() : 'N/A'}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PaymentHistory;