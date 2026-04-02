import React, { useState } from 'react'
import LoginView from './Views/LoginView'
import TableMapView from './Views/TableMapView'
import OrderMenuView from './Views/OrderMenuView'
import KitchenKDSView from './Views/KitchenKDSView'
import CheckoutView from './Views/CheckoutView'
import ReservationsView from './Views/ReservationsView'
import InventoryView from './Views/InventoryView'
import FeedbackView from './Views/FeedbackView'
import Sidebar from './Components/Sidebar'
import FeedbackModal from './Components/FeedbackModal'
import { useFeedbackStore } from './Store/feedbackStore'

type ViewType = 'tables' | 'order' | 'reservations' | 'kds' | 'checkout' | 'feedback' | 'inventory';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentView, setCurrentView] = useState<ViewType>('tables')
  const [selectedTableId, setSelectedTableId] = useState<string>('04')
  const [staffName, setStaffName] = useState('Alex')

  const handleLoginSuccess = (staffId: string) => {
    setIsAuthenticated(true)
    setStaffName('Alex')
  }

  const handleTableSelect = (tableId: string) => {
    setSelectedTableId(tableId)
    setCurrentView('order')
  }

  const renderView = () => {
    switch (currentView) {
      case 'tables':
        return <TableMapView onTableSelect={handleTableSelect} />
      case 'order':
        return <OrderMenuView tableId={selectedTableId} staffName={staffName} />
      case 'kds':
        return <KitchenKDSView />
      case 'checkout':
        return <CheckoutView tableId={selectedTableId} onComplete={() => setCurrentView('tables')} />
      case 'reservations':
        return <ReservationsView />
      case 'inventory':
        return <InventoryView />
      case 'feedback':
        return <FeedbackView />
      default:
        return <TableMapView onTableSelect={handleTableSelect} />
    }
  }

  const { showModal, setShowModal } = useFeedbackStore()

  return (
    <div className="App min-h-screen bg-neutral-bg">
      {!isAuthenticated ? (
        <LoginView onLoginSuccess={handleLoginSuccess} />
      ) : (
        <div className="flex">
          {showModal && <FeedbackModal tableId={selectedTableId} onClose={() => setShowModal(false)} />}
          
          <Sidebar 
            staffName={staffName} 
            activeItem={
              currentView === 'tables' ? 'Table Map' : 
              currentView === 'order' ? 'Order Menu' : 
              currentView === 'kds' ? 'Kitchen KDS' : 
              currentView === 'checkout' ? 'Checkout' : 
              currentView === 'reservations' ? 'Reservations' : 
              currentView === 'inventory' ? 'Inventory' :
              currentView === 'feedback' ? 'Feedback' : 'Table Map'
            } 
            onNavItemClick={(id) => {
              if (id === 'Table Map') setCurrentView('tables');
              if (id === 'Order Menu') setCurrentView('order');
              if (id === 'Kitchen KDS') setCurrentView('kds');
              if (id === 'Checkout') setCurrentView('checkout');
              if (id === 'Reservations') setCurrentView('reservations');
              if (id === 'Inventory') setCurrentView('inventory');
              if (id === 'Feedback') setCurrentView('feedback');
            }}
          />
          <main className="flex-1 ml-[260px] min-h-screen h-screen overflow-hidden">
            {renderView()}
          </main>
        </div>
      )}
    </div>
  )
}

export default App
