export default function App() {
  return (
    <main style={{ textAlign: 'center', padding: '20px' }}>
      <h1>Bienvenidos a mi página</h1>
      <h2>Juana Godoy</h2>

      <h3>Mapa de la universidad UPATecO</h3>
      <iframe
        title="Mapa de UPATecO"
        src="https://www.google.com/maps?q=UPATecO,Salta,Argentina&output=embed"
        width="100%"
        height="400"
        style={{ border: 0 }}
      />
    </main>
  )
}