import { ChevronDown } from 'lucide-react';

const Help = () => {
    const faqs = [
        { q: "How do I book a ticket?", a: "Simply select a movie, choose a showtime, pick your seats, and proceed to payment." },
        { q: "Can I cancel my ticket?", a: "Currently, cancellations are not supported online. Please contact the theatre directly." },
        { q: "Where can I see my booking history?", a: "Go to 'My Bookings' from the navigation menu." },
        { q: "Is payment secure?", a: "Yes, we use a mock secure gateway for demonstration purposes." }
    ];

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Help Center</h2>
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="bg-gray-800 rounded-lg p-6">
                        <h3 className="text-lg font-bold text-white mb-2 flex justify-between items-center">
                            {faq.q}
                            <ChevronDown className="text-gray-500" />
                        </h3>
                        <p className="text-gray-400">{faq.a}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Help;
