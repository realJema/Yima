export default function SubscriptionPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Subscription Plans</h1>
        <p className="text-muted-foreground">
          Choose the perfect plan for your educational needs
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {/* Free Plan */}
        <div className="bg-white rounded-lg border p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">Free</h3>
          <div className="text-3xl font-bold text-gray-600 mb-4">0 FCFA</div>
          <ul className="text-sm text-gray-600 space-y-2 mb-6">
            <li>✓ Limited exam access</li>
            <li>✓ Basic search filters</li>
            <li>✗ No corrections</li>
            <li>✗ No offline access</li>
          </ul>
          <button className="w-full bg-gray-200 text-gray-600 py-2 rounded-md cursor-not-allowed">
            Current Plan
          </button>
        </div>

        {/* Premium Plan */}
        <div className="bg-white rounded-lg border-2 border-primary p-6 text-center relative">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <span className="bg-primary text-white px-3 py-1 rounded-full text-xs">Popular</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Premium</h3>
          <div className="text-3xl font-bold text-primary mb-4">2,500 FCFA<span className="text-sm text-gray-600">/month</span></div>
          <ul className="text-sm text-gray-600 space-y-2 mb-6">
            <li>✓ Full exam access</li>
            <li>✓ All corrections included</li>
            <li>✓ Advanced filters</li>
            <li>✓ Offline downloads</li>
          </ul>
          <button className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90">
            Subscribe Now
          </button>
        </div>

        {/* Annual Plan */}
        <div className="bg-white rounded-lg border p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">Annual</h3>
          <div className="text-3xl font-bold text-green-600 mb-4">25,000 FCFA<span className="text-sm text-gray-600">/year</span></div>
          <div className="text-xs text-green-600 mb-3">Save 2 months!</div>
          <ul className="text-sm text-gray-600 space-y-2 mb-6">
            <li>✓ Everything in Premium</li>
            <li>✓ Priority support</li>
            <li>✓ Early access to features</li>
            <li>✓ Bulk download tools</li>
          </ul>
          <button className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700">
            Subscribe Annual
          </button>
        </div>
      </div>
    </div>
  );
}