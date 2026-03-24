import { BrowserRouter, Routes, Route } from "react-router-dom"
import DefaultLayout from './layouts/DefaultLayout'
import HomePage from './pages/HomePage'
import CharactersPage from './pages/CharactersPage'
import ContactsPage from './pages/ContactsPage'
import CharacterPage from "./pages/CharacterPage"


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/characters" element={<CharactersPage />} />
            <Route path="/characters/:id" element={<CharacterPage />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
