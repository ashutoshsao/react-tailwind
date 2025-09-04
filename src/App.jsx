import { ProfileComponent } from "./components/ProfileComponent"

// -------------------------------------------------------
// INSTRUCTIONS:
// 1. Only ONE component should be uncommented at a time.
// 2. To preview a component, remove the {/* ... */} around it.
// 3. Keep all others commented so only the active one renders.
// Example:
//    <ProfileComponent />   ✅ will render
//    {/* <Dashboard /> */}   ❌ won't render
// -------------------------------------------------------
function App() {

  return (
    <>
      <ProfileComponent cover="/cover.webp" avatar="/avatar.jpg" name="Rita Correia" age={32} location="London" />
    </>
  )
}

export default App
