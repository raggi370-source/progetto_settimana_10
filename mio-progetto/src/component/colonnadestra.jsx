import { useState, useEffect } from "react"
import {
  WiDaySunny, WiNightClear, WiCloud, WiCloudy, WiShowers, WiRain,
  WiThunderstorm, WiSnow, WiFog, WiSunrise, WiSunset,
} from "react-icons/wi"
import "../css/colonnadestra.css"

const ICONE = {
  "01": WiDaySunny, "02": WiCloud, "03": WiCloud, "04": WiCloudy,
  "09": WiShowers, "10": WiRain, "11": WiThunderstorm, "13": WiSnow, "50": WiFog,
}

const relativo = new Intl.RelativeTimeFormat("it", { numeric: "always" })
const nazioni = new Intl.DisplayNames(["it"], { type: "region" })

const ColonnaDestra = ({ meteo }) => {
  const [adesso, setAdesso] = useState(Date.now())

  useEffect(() => {
    const id = setInterval(() => setAdesso(Date.now()), 10000)
    return () => clearInterval(id)
  }, [])

  // sposta l'orario nel fuso della città
  const orario = (millisecondi) =>
    new Date(millisecondi + meteo.timezone * 1000).toLocaleTimeString("it-IT", {
      hour: "2-digit", minute: "2-digit", timeZone: "UTC",
    })

  // "7 ore fa", "tra 2 ore"
  const distanza = (secondi) => {
    const minuti = Math.round((secondi * 1000 - adesso) / 60000)
    return Math.abs(minuti) < 60
      ? relativo.format(minuti, "minute")
      : relativo.format(Math.round(minuti / 60), "hour")
  }

  const codice = meteo.weather[0].icon // es. "03d" o "01n"
  const Icona = codice === "01n" ? WiNightClear : ICONE[codice.slice(0, 2)] || WiCloud

  const eventi = [
    { nome: "Alba", Simbolo: WiSunrise, quando: meteo.sys.sunrise },
    { nome: "Tramonto", Simbolo: WiSunset, quando: meteo.sys.sunset },
  ]

  return (
    <aside className="destra">
      <div className="destra-testata">
        <div>
          <h1>{meteo.name}</h1>
          <h2>{nazioni.of(meteo.sys.country)}</h2>
        </div>
        <span>{orario(adesso)}</span>
      </div>

      <div className="destra-meteo">
        <Icona className="icona-grande" />
        <h3>{Math.round(meteo.main.temp)} °C</h3>
        <p>{meteo.weather[0].description}</p>
      </div>

      <h4>Alba e tramonto</h4>

      {eventi.map(({ nome, Simbolo, quando }) => (
        <div className="evento" key={nome}>
          <Simbolo size={48} />
          <div>
            <p>{nome}</p>
            <strong>{orario(quando * 1000)}</strong>
          </div>
          <small>{distanza(quando)}</small>
        </div>
      ))}
    </aside>
  )
}

export default ColonnaDestra