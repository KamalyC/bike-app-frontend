export default function Stats({ extraCustomers = 0 }) {
    const baseCustomers = 15000 + extraCustomers;

    const statsData = [
        {
            icon: "😊",
            count: `${baseCustomers.toLocaleString()}+`,
            label: "Happy Customers"
        },
        {
            icon: "🏍️",
            count: "8,500+",
            label: "Second-Hand Bikes Sold"
        },
        {
            icon: "🔧",
            count: "50+",
            label: "Verified Service Hubs"
        },
        {
            icon: "⭐",
            count: "4.9 / 5",
            label: "Customer Satisfaction"
        }
    ];

    return (
        <section className="bg-white py-12 px-6 border-b border-slate-200 shadow-sm">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                        Trusted by Riders Across India
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Growing every day with transparent pricing and certified quality checks
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {statsData.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center justify-center rounded-2xl bg-orange-50/70 border border-orange-100 p-6 text-center hover:shadow-md transition-shadow"
                        >
                            <span className="text-3xl mb-2">{item.icon}</span>
                            <h3 className="text-2xl md:text-3xl font-extrabold text-orange-800">
                                {item.count}
                            </h3>
                            <p className="text-sm font-medium text-slate-600 mt-1">
                                {item.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
