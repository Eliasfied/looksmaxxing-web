'use client'

import { useState } from 'react'
import { Purchases } from '@revenuecat/purchases-js'
import { auth } from '@/lib/firebase/client'
import { appConfig } from '@/lib/config'
import { RotateCcw } from 'lucide-react'

/**
 * Opens RevenueCat's customer page, where a web subscriber cancels.
 * The settings page renders this only for an active, renewing subscription.
 */
export function CancelSubscriptionButton() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const support = appConfig.brand.supportEmail

  async function handleCancel() {
    setLoading(true)
    setMessage(null)
    try {
      const user = auth.currentUser
      if (!user) {
        setMessage('Your session has expired. Please log in again.')
        return
      }

      const purchases = Purchases.configure(
        process.env.NEXT_PUBLIC_REVENUECAT_API_KEY!,
        user.uid
      )

      const info = await purchases.getCustomerInfo()
      if (info.managementURL) {
        // Same tab: a new tab opened after an await is often blocked as a pop-up.
        window.location.assign(info.managementURL)
        return
      }
      // Never send customers to app.revenuecat.com: that is the developer dashboard.
      setMessage(`No active subscription was found for this account. If you were charged, email ${support}.`)
    } catch (err) {
      console.error('[CancelSubscription]', err)
      setMessage(`The subscription page could not be opened. Please email ${support}.`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleCancel}
        disabled={loading}
        className="flex items-center justify-center gap-2 rounded-xl border border-[#333333] bg-black py-3 text-sm font-medium text-[#888888] transition-colors hover:border-[#555555] hover:text-white disabled:opacity-50"
      >
        {loading
          ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white/60" />
          : <RotateCcw className="h-4 w-4" />}
        Cancel Subscription
      </button>
      {message && <p role="status" className="text-xs text-white/55">{message}</p>}
    </div>
  )
}
