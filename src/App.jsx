import { BrowserRouter } from 'react-router-dom'
import { StoreProvider } from './store'
import { LearningLevelProvider } from './features/dashboard'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <LearningLevelProvider>
          <AppRoutes />
        </LearningLevelProvider>
      </BrowserRouter>
    </StoreProvider>
  )
}

export default App
