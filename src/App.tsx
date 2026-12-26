import axios from "axios"
import { useState } from "react"
import Spinner from "./component/Spinner"

type weather = {
  name?: string // ? ==> Optional
  main?: { temp: number, humidity: number, feels_like: number }
  weather?: { description: string }[] // List of Object
  wind?: { speed: number }
}

function App() {

  const [myData, setMyData] = useState<weather>({})
  const [city, setCity] = useState("")
  const [loading, setLoading] = useState(false) // If the data is delayed
  const [error, setError] = useState('') // error message
  const API_KEY = import.meta.env.VITE_API_KEY;

  const getData = async (event:any) => {
    if(event.key == "Enter"){
      if(!city.trim()){
        setError("Enter a City Name")
        setMyData({})
        return
      }
      setError("")
      setLoading(true)
      try {
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`)
        setMyData(response.data)
        setCity("")
      } catch (error) {
        setMyData({})
        setError("Location Not Found")
      }finally{
        setLoading(false)
      }
    }
  }



  return (
    <div className='h-screen bg-[url("./assets/bg.jpg")] bg-cover bg-center text-2xl text-white'>
      <div className="h-screen bg-black/50">
        <div className="p-4 text-center">
          <input type="text" className="rounded-full border border-white/50 text-center bg-white/30 px-6 py-3 outline-none placeholder-white" value={city} placeholder="Enter Location" onChange={(e) => setCity(e.target.value)
          } onKeyDown={getData} />
        </div>
        {loading && <p className="flex justify-center items-center"> <Spinner /></p>}
        {error && <p className="text-center">{error}</p>}
        <div className="flex h-[80vh] flex-col justify-between px-4">
          <div className="my-24 sm:my-4 w-4/5">
            <div>
              {myData.name && <p>{myData.name}</p>}
            </div>
            <div>
              {myData.main && <p className="text-8xl">{myData.main.temp.toFixed(1)}&deg;</p>}
            </div>
            {myData.weather && <div className="text-3xl relative right-[-100%] origin-top-left -rotate-90">
              {myData.weather[0].description}
            </div>}
          </div>
          <div className="flex flex-wrap justify-evenly text-center bg-white/30 w-full rounded-lg py-4 my-4 ">
            <div>
              {myData.main && <p>{myData.main.feels_like.toFixed()}&deg;C</p>}
              <p>Feels Like</p>
            </div>
            <div>
              {myData.main && <p>{myData.main.humidity.toFixed()}%</p>}
              <p>Humidity</p>
            </div>
            <div>
              {myData.wind && <p>{myData.wind?.speed.toFixed()}KPH</p>}
              <p>Wind Speed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
