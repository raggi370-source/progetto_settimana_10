import { useState, useEffect } from "react"
import Banner from "./component/banner"
import ParteCentrale from "./component/partecentrale"
import ColonnaDestra from "./component/colonnadestra"
import "./App.css"
import "./css/tema.css"

const BASE_URL = import.meta.env.VITE_BASE_URL
const API_KEY = import.meta.env.VITE_API_KEY
function App() {
  const [citta, setCitta] = useState("Genova")
  const [dati, setDati] = useState(null)
  const [errore, setErrore] = useState("")
  const [tema, setTema] = useState(
    () => localStorage.getItem("tema") || "chiaro"
  )

  useEffect(() => {
    localStorage.setItem("tema", tema)
    document.documentElement.dataset.tema = tema
  }, [tema])

  useEffect(() => {
    let attiva = true

    const carica = async () => {
      try {
        const query = `q=${encodeURIComponent(citta)}&units=metric&lang=it&appid=${API_KEY}`
        const [resOra, resPrev] = await Promise.all([
          fetch(`${BASE_URL}/data/2.5/weather?${query}`),
          fetch(`${BASE_URL}/data/2.5/forecast?${query}`),
        ])

        if (!resOra.ok || !resPrev.ok) {
          throw new Error(
            resOra.status === 404 ? "Città non trovata" : "Meteo non disponibile"
          )
        }

        const meteo = await resOra.json()
        const previsioni = await resPrev.json()

        if (attiva) {
          setDati({ meteo, previsioni })
          setErrore("")
        }
      } catch (err) {
        if (attiva) {
          setErrore(err.message)
        }
      }
    }

    carica()
    return () => {
      attiva = false
    }
  }, [citta])

  return (
    <>
      <div className="app">
        <main className="principale">
          <Banner
            citta={citta}
            onCerca={setCitta}
            tema={tema}
            onCambiaTema={() =>
              setTema(tema === "chiaro" ? "scuro" : "chiaro")
            }
          />
          {errore && <p>{errore}</p>}
          {!errore && !dati && <p>Caricamento...</p>}
          {dati && <ParteCentrale meteo={dati.meteo} previsioni={dati.previsioni} />}
        </main>

        {dati && <ColonnaDestra meteo={dati.meteo} />}
      </div>
    </>
  )
}

export default App