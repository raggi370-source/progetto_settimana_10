import { useState, useEffect } from "react"
import "../css/banner.css"
import { FiSearch } from "react-icons/fi"

const CITTA = ["Genova", "Milano", "Roma", "Napoli"]

const Banner = ({ citta, onCerca, tema, onCambiaTema }) => {
    const [testo, setTesto] = useState("")

    const oggi = new Date()
    const meseAnno = oggi.toLocaleDateString("it-IT", { month: "long", year: "numeric" })
    const dataCompleta = oggi.toLocaleDateString("it-IT", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
    })

    const invia = (e) => {
        e.preventDefault()
        if (testo.trim()) {
            onCerca(testo.trim())
            setTesto("")
        }
    }

    useEffect(() => {
        const nome = testo.trim()
        if (!nome) return

        const timer = setTimeout(() => onCerca(nome), 500)

        return () => clearTimeout(timer)
    }, [testo, onCerca])

    return (
        <div className="banner">
            <div className="banner-data">
                <h2>{meseAnno}</h2>
                <p>{dataCompleta}</p>
            </div>
            {/* bottoni statici roma eccetera */}

            <buttom 
            type="button"
            className="button_tema"
            onClick={onCambiaTema}
            >
                {tema==="scuro"?"tema chiaro":"tema scuro"}
            </buttom>
            <form className="barra-ricerca" onSubmit={invia}>
                <FiSearch size={26} />
                <input
                    className="searc"
                    placeholder="cerca qui..."
                    value={testo}
                    onChange={(e) => setTesto(e.target.value)}
                />
            </form>



            {/*bottoni statici roma eccetera*/}
            <div className="banner-citta">
                {CITTA.map((nome) => (
                    <button
                        key={nome}
                        className={nome.toLowerCase() === citta.toLowerCase() ? "attiva" : ""}
                        onClick={() => {
                            setTesto("")
                            onCerca(nome)
                        }}
                    >
                        {nome}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Banner