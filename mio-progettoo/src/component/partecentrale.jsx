
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { WiStrongWind, WiRaindrops, WiThermometer, WiHumidity } from "react-icons/wi"
import "../css/partecentrale.css"
import "bootstrap/dist/css/bootstrap.min.css"

const Card = ({ Icona, titolo, valore, unita, differenza }) => {
    const freccia = differenza > 0 ? "↑" : differenza < 0 ? "↓" : "="
    const colore = differenza > 0 ? "green" : differenza < 0 ? "red" : "blue"

    return (
        <div className="card-meteo">
            <Icona size={70} />
            <div>
                <p>{titolo}</p>
                <h3>{valore.toFixed(1)} {unita}</h3>
            </div>
            <span>
                {Math.abs(differenza).toFixed(1)} {unita} <b style={{ color: colore }}>{freccia}</b>
            </span>
        </div>
    )
}

const ParteCentrale = ({ meteo, previsioni }) => {
    const domani = previsioni.list[7] // una previsione ogni 3 ore
    const pioggia = previsioni.list[0].pop * 100
    const vento = meteo.wind.speed * 3.6 // da m/s a km/h

    const grafico = previsioni.list
        .filter((_, i) => i % 8 === 7) // una previsione al giorno
        .map((p) => ({
            giorno: new Date(p.dt * 1000).toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit" }),
            temperatura: Math.round(p.main.temp),
        }))

    const ora = new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })

    return (
        <div>
            <div className="row g-3">
                <div className="col-12 col-md-6">
                    <Card Icona={WiStrongWind} titolo="Vento" valore={vento} unita="km/h"
                        differenza={domani.wind.speed * 3.6 - vento} />
                </div>
                <div className="col-12 col-md-6">
                    <Card Icona={WiRaindrops} titolo="Probabilità di pioggia" valore={pioggia} unita="%"
                        differenza={domani.pop * 100 - pioggia} />
                </div>
                <div className="col-12 col-md-6">
                    <Card Icona={WiThermometer} titolo="Temperatura" valore={meteo.main.temp} unita="°C"
                        differenza={domani.main.temp - meteo.main.temp} />
                </div>
                <div className="col-12 col-md-6">
                    <Card Icona={WiHumidity} titolo="Umidità" valore={meteo.main.humidity} unita="%"
                        differenza={domani.main.humidity - meteo.main.humidity} />
                </div>
            </div>

            <div className="grafico">
                <p>Temperature intorno alle {ora} nei prossimi giorni</p>
                <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={grafico}>
                        <defs>
                            <linearGradient id="sfumatura" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#12bcc0" stopOpacity={0.9} />
                                <stop offset="100%" stopColor="#12bcc0" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="giorno" />
                        <YAxis unit="°" width={40} />
                        <Area type="monotone" dataKey="temperatura" stroke="#12bcc0"
                            strokeWidth={3} fill="url(#sfumatura)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    
  )
}

export default ParteCentrale