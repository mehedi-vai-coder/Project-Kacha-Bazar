import { CardElement, Elements, useStripe, useElements } from '@stripe/react-stripe-js';
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../Hooks/UseAxiosSecure';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_PAYMENT_KYE);
const CheckoutForm = ({ order }) => {
    const stripe = useStripe();
    const elements = useElements();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const [processing, setProcessing] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setProcessing(true);
        const card = elements.getElement(CardElement);

        const { data: clientSecretRes } = await axiosSecure.post('/create-payment-intent', {
            price: order.price,
        });

        const { paymentIntent, error } = await stripe.confirmCardPayment(clientSecretRes.clientSecret, {
            payment_method: {
                card,
                billing_details: {
                    email: order.userEmail,
                },
            },
        });

        if (error) {
            Swal.fire('Error', error.message, 'error');
            setProcessing(false);
        } else if (paymentIntent.status === 'succeeded') {
            // Step 1: Save payment in DB
            const paymentData = {
                orderId: order._id,
                itemName: order.itemName,
                marketName: order.marketName,
                email: order.userEmail,
                amount: order.price,
                paymentMethod: 'card',
                transactionId: paymentIntent.id,
            };
            try {
                const res = await axiosSecure.post('/payments', paymentData);

                if (res.data.insertedId) {
                    Swal.fire('Success!', 'Payment Successful', 'success');
                    navigate('/user/orders');
                } else {
                    Swal.fire('Error', 'Payment saved but DB update failed', 'warning');
                }
            } catch (saveError) {
                console.error('❌ Error saving payment:', saveError);
                Swal.fire('Error', 'Payment processed but DB save failed', 'error');
            }

            setProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow max-w-md mx-auto mt-6">
            <h2 className="text-xl font-semibold mb-4">Payment for {order.itemName}</h2>
            <CardElement className="p-4 border rounded" />
            <button
                className="btn btn-success mt-4 w-full"
                type="submit"
                disabled={!stripe || processing}
            >
                {processing ? 'Processing...' : 'Pay Now'}
            </button>
        </form>
    );
};

const StripePayment = () => {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();
    const [order, setOrder] = useState(null);

    useEffect(() => {
        const fetchOrder = async () => {
            const { data } = await axiosSecure.get(`/orders/${id}`);
            setOrder(data);
        };
        fetchOrder();
    }, [id]);

    return (
        <div className="p-6">
            {order ? (
                <Elements stripe={stripePromise}>
                    <CheckoutForm order={order} />
                </Elements>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
};

export default StripePayment;
