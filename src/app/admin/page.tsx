import Link from 'next/link'

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Admin Login</h2>
          <p className="mt-2 text-gray-600">
            Sign in to access the admin dashboard
          </p>
        </div>
        
        <div className="bg-white p-8 rounded-lg shadow-md">
          <p className="text-center text-gray-600 mb-4">
            This is a placeholder. The actual login form will be implemented next.
          </p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                className="input-field"
                placeholder="admin@example.com"
                disabled
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                disabled
              />
            </div>
            
            <button className="w-full btn-primary" disabled>
              Sign In (Coming Soon)
            </button>
          </div>
        </div>
        
        <div className="text-center">
          <Link href="/" className="text-primary-600 hover:text-primary-700">
            ← Back to Store
          </Link>
        </div>
      </div>
    </div>
  )
}
