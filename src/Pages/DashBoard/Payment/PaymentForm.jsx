import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { set } from 'react-hook-form';
import { Navigate, useParams } from 'react-router';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';
import Swal from 'sweetalert2';

const PaymentForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const { parcelId } = useParams();
    const { user } = useAuth();
    const [error, setError] = useState('');
    const axiosSecure = useAxiosSecure();

    const { isPending, data: parcelInfo = {} } = useQuery({
        queryKey: ['parcels', parcelId],
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels/${parcelId}`);
            return res.data;
        }
    });

    console.log('Parcel Info:', parcelInfo);
    const amount = parcelInfo.cost;
    const amountInCents = amount * 100; // Convert to cents for Stripe

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        const card = elements.getElement(CardElement);
        if (card === null) return;

        // ১. পেমেন্ট মেথড তৈরি
        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card,
        });

        if (error) {
            setError(error.message);
            return;
        }

        // ২. পেমেন্ট ইনটেন্ট তৈরি করা (সার্ভার থেকে clientSecret আনা)
        const res = await axiosSecure.post('/create-payment-intent', { amountInCents });
        const clientSecret = res.data.clientSecret;

        // ৩. পেমেন্ট কনফার্ম করা
        const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: card,
                billing_details: {
                    name: user?.displayName || 'anonymous',
                    email: user?.email || 'anonymous',
                },
            },
        });

        if (confirmError) {
            setError(confirmError.message);
        } else {
            if (paymentIntent.status === 'succeeded') {
                setError('');

                // 🔥 প্রধান পরিবর্তন এখানে: ডাটাবেসে transactionId এবং email সহ ডাটা পাঠানো
                const paymentInfo = {
                    payment_status: 'paid',
                    transactionId: paymentIntent.id, // এই আইডিটিই ডাটাবেসে যাবে
                    email: user?.email,
                    paid_at: new Date()
                };

                // আপনার সার্ভারে পেমেন্ট আপডেট এপিআই কল করুন
                const response = await axiosSecure.patch(`/parcels/${parcelId}`, paymentInfo);

                if (response.data.modifiedCount > 0) {
                    Swal.fire({
                        title: 'Payment Confirmed!',
                        text: `Transaction ID: ${paymentIntent.id}`,
                        icon: 'success',
                    });
                    // রিডাইরেক্ট (Navigate ঠিকভাবে ইমপোর্ট করা আছে কি না চেক করুন)
                    // navigate('/dashboard/myParcels'); 
                }
            }
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className='space-y-4 bg-white p-6 rounded-xl shadow-md w-full max-w-md mx-auto'>
                {/* 🔥 parcel info */}
                <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2">

                    <div className="flex justify-between">
                        <span className="text-gray-500">Parcel:</span>
                        <span className="font-semibold text-black">
                            {parcelInfo.parcelName}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-gray-500">Type:</span>
                        <span className="font-semibold text-black capitalize">
                            {parcelInfo.parcelType}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-gray-500">Amount:</span>
                        <span className="font-bold text-lg text-green-600">
                            ৳ {amount}
                        </span>
                    </div>

                </div>
                <CardElement className='p-2 border rounded'>
                </CardElement>
                <button type='submit' className='btn border-none text-gray-900 bg-[#CAEB66] hover:bg-[#b8d65a]  w-full' disabled={!stripe}>Pay {amount}৳</button>
                {
                    error && <p className='text-red-500 text-sm'>{error}</p>
                }

            </form>
        </div>
    );
};

export default PaymentForm;