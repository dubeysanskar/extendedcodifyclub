'use client'

import { useState, useEffect, useCallback } from "react"
import { useUser } from "@clerk/nextjs"
import Container from "@/app/components/container"
import DotButton from "@/app/components/buttons/dot-button"
import DotButtonDark from "@/app/components/buttons/dot-button-dark"
import DiscoverPanel from "./components/discover"
import ProfilePanel from "./components/profile"
import MessagesPanel from "./components/messages"
import { motion, AnimatePresence } from "framer-motion"

const tabs = ["Discover", "My Profile", "Messages"]

export default function GuideBarterPage() {
    const { user: clerkUser, isLoaded: clerkLoaded } = useUser()
    const [activeTab, setActiveTab] = useState("Discover")
    const [currentUser, setCurrentUser] = useState(null)
    const [synced, setSynced] = useState(false)
    const [messageCount, setMessageCount] = useState(0)

    // Load profile: Clerk clerkId → server lookup → localStorage fallback
    useEffect(() => {
        if (!clerkLoaded) return

        const loadProfile = async () => {
            // If signed in with Clerk, try to fetch existing profile by clerkId
            if (clerkUser?.id) {
                try {
                    const res = await fetch(`/api/guide-barter/users?clerkId=${clerkUser.id}`)
                    const data = await res.json()
                    if (data.user) {
                        // Found existing profile linked to Clerk
                        setCurrentUser(data.user)
                        localStorage.setItem("guideBarterUser", JSON.stringify(data.user))
                        setSynced(true)
                        return
                    }
                } catch (e) {
                    console.error("Failed to fetch user by clerkId", e)
                }

                // No server profile for this Clerk user — check localStorage for migration
                const saved = localStorage.getItem("guideBarterUser")
                if (saved) {
                    try {
                        const localUser = JSON.parse(saved)
                        // Attach clerkId and sync to server
                        localUser.clerkId = clerkUser.id
                        if (!localUser.name && clerkUser.fullName) localUser.name = clerkUser.fullName
                        if (!localUser.avatar && clerkUser.imageUrl) localUser.avatar = clerkUser.imageUrl
                        await syncUserToServer(localUser)
                        return
                    } catch (e) {
                        console.error("Failed to migrate localStorage user", e)
                    }
                }

                // No profile at all — set synced so the UI shows "Create Profile"
                setSynced(true)
                return
            }

            // Not signed in — fallback to localStorage only
            const saved = localStorage.getItem("guideBarterUser")
            if (saved) {
                try {
                    const user = JSON.parse(saved)
                    setCurrentUser(user)
                    syncUserToServer(user)
                } catch (e) {
                    console.error("Failed to parse saved user", e)
                    setSynced(true)
                }
            } else {
                setSynced(true)
            }
        }

        loadProfile()
    }, [clerkLoaded, clerkUser?.id])

    // Fetch message count
    useEffect(() => {
        if (!currentUser?.id) return
        const fetchCount = async () => {
            try {
                const res = await fetch(`/api/guide-barter/chat?userId=${currentUser.id}`)
                const data = await res.json()
                setMessageCount((data.conversations || []).length)
            } catch (e) { /* ignore */ }
        }
        fetchCount()
        const interval = setInterval(fetchCount, 10000)
        return () => clearInterval(interval)
    }, [currentUser])

    // Always sync — the server addUser will merge if exists, create if not
    const syncUserToServer = async (user) => {
        try {
            // Attach clerkId if available
            const payload = { ...user }
            if (clerkUser?.id) payload.clerkId = clerkUser.id

            const res = await fetch("/api/guide-barter/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            })
            const data = await res.json()
            if (data.user) {
                // Always update local with server's canonical version
                setCurrentUser(data.user)
                localStorage.setItem("guideBarterUser", JSON.stringify(data.user))
            }
        } catch (e) {
            console.error("Failed to sync user to server", e)
        }
        setSynced(true)
    }

    const handleUserRegistered = useCallback((user) => {
        // Attach clerkId when saving profile
        const enriched = { ...user }
        if (clerkUser?.id) enriched.clerkId = clerkUser.id
        setCurrentUser(enriched)
        localStorage.setItem("guideBarterUser", JSON.stringify(enriched))
        syncUserToServer(enriched)
    }, [clerkUser?.id])

    const renderTab = () => {
        switch (activeTab) {
            case "Discover":
                return <DiscoverPanel currentUser={currentUser} />
            case "My Profile":
                return (
                    <ProfilePanel
                        currentUser={currentUser}
                        onUserRegistered={handleUserRegistered}
                        clerkUser={clerkUser}
                    />
                )
            case "Messages":
                return <MessagesPanel currentUser={currentUser} />
            default:
                return <DiscoverPanel currentUser={currentUser} />
        }
    }

    return (
        <section className="bg-white min-h-dvh py-20">
            <Container>
                <div className="flex flex-col gap-6">
                    {/* Hero Section */}
                    <div className="space-y-3">
                        <h1 className="text-center md:text-left font-syne font-medium text-2xl">
                            Guide Barter
                        </h1>
                        <h2 className="text-5xl md:text-6xl lg:text-[140px] tracking-wide text-center md:text-left text-neutral-900 font-bebas uppercase">
                            Exchange Skills. Grow Together.
                        </h2>
                        <p className="text-neutral-500 font-sora text-sm md:text-base max-w-2xl text-center md:text-left">
                            Find peers who know what you want to learn, and teach them what you know.
                            Peer-to-peer skill bartering for mutual growth.
                        </p>
                    </div>

                    {/* Tab Navigation */}
                    <div className="flex items-center justify-center md:justify-start gap-2 md:gap-4 flex-wrap">
                        {tabs.map((tab) => {
                            const isActive = activeTab === tab
                            const TabComponent = isActive ? DotButtonDark : DotButton

                            return (
                                <TabComponent key={tab} onClick={() => setActiveTab(tab)}>
                                    <span className="relative inline-flex items-center gap-1">
                                        {tab}
                                        {tab === "Messages" && messageCount > 0 && (
                                            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF885B] text-white text-[10px] font-sora font-bold leading-none">
                                                {messageCount}
                                            </span>
                                        )}
                                    </span>
                                </TabComponent>
                            )
                        })}
                    </div>

                    {/* Active Tab Content */}
                    <div className="rounded-xl bg-neutral-100 min-h-[60vh] p-4 md:p-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                {renderTab()}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </Container>
        </section>
    )
}
