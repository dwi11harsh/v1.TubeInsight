import React, { useState } from "react"
import { Navigation } from "@/components/layout/Navigation"
import { Home } from "@/pages/Home"
import { Pricing } from "@/pages/Pricing"

const Index = () => {
  const [currentPage, setCurrentPage] = useState("home")

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onNavigate={setCurrentPage} />
      case "pricing":
        return <Pricing onNavigate={setCurrentPage} />
      case "chat":
        // TODO: Implement chat page
        return <div className="min-h-screen pt-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Chat Coming Soon</h1>
            <p className="text-xl text-muted-foreground">This feature will be available after authentication is implemented.</p>
          </div>
        </div>
      case "downloads":
        // TODO: Implement downloads page
        return <div className="min-h-screen pt-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Downloads Coming Soon</h1>
            <p className="text-xl text-muted-foreground">This feature will be available after authentication is implemented.</p>
          </div>
        </div>
      default:
        return <Home onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="min-h-screen">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  )
}

export default Index
