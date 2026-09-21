import './App.css'
import { createTheme, ThemeProvider } from "@mui/material/styles";

// React
import { useEffect, useState } from 'react';


// Material UI Component
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';

// External Libraries
import axios from 'axios'
import i18n from './i18n'; // translation
import { withNamespaces } from 'react-i18next'; // translation
import moment from "moment/min/moment-with-locales"// To Convert The Date to Arabic
import { dir } from 'i18next';
moment.locale('ar');// To Convert The Date to Arabic



const theme = createTheme({
  typography: {
    fontFamily: ["IBM"]
  },
});

let cancelAxios = null;

function App({ t }) {

  const [temp, setTemp] = useState({
    tempNumber: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  })
  const [date, setDate] = useState('')
  const [language, setLanguage] = useState('ar')

  const changeLanguage = () => {

    if (language === 'ar') {
      setLanguage('en')
      moment.locale('ar');// To Convert The Date to Arabic
    } else {
      setLanguage('ar')
      moment.locale('en');// To Convert The Date to Arabic
    }
    setDate(moment().format('dddd') + ' ' + moment().subtract(10, 'days').calendar())
    i18n.changeLanguage(language);
  }

  useEffect(() => {

    setDate(moment().format('dddd') + ' ' + moment().subtract(10, 'days').calendar())

    axios.get('https://api.openweathermap.org/data/2.5/weather?lat=32.37&lon=36.25&appid=bb238fd80049b956aa7bdbe2ffd0d30c',
      {
        cancelToken: new axios.CancelToken((c) => {
          cancelAxios = c;
        }),
      }
    )
      .then(function (response) {
        // handle success
        const tempNumber = Math.round(response.data.main.temp - 272.15)
        const min = Math.round(response.data.main.temp_min - 272.15)
        const max = Math.round(response.data.main.temp_max - 272.15)
        const desc = response.data.weather[0].description
        const responseIcon = response.data.weather[0].icon

        setTemp({
          tempNumber: tempNumber,
          description: desc,
          min: min,
          max: max,
          icon: `https://openweathermap.org/img/wn/${responseIcon}@2x.png`,
        })
        console.log(Math.round(response.data.main.temp - 272.15));
        console.log(response)
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })

    return () => {
      cancelAxios();
    }

  }, [])

  return (
    <>
      <ThemeProvider theme={theme}>

        <Container maxWidth="sm" style={{ display: 'flex', height: "100vh", flexDirection: 'column', justifyContent: 'center', alignItems: "center" }} >

          {/* Start Card */}
          <div style={{ width: "100%", backgroundColor: "rgba(26, 22, 36, 0.8)", boxShadow: "0 10px 60px #51227aff", padding: "30px", borderRadius: "20px" }}
            dir={language === 'ar' ? 'ltr' : 'rtl'} >

            {/* Start Content */}
            <div>

              {/* Start City & Time */}
              <div style={{ display: "flex", alignItems: "end", justifyContent: "start", marginBottom: "" }}
              >
                <Typography variant="h3" style={{ marginRight: '20px', fontWeight: "600" }} >
                  {t('Zarqa')}
                </Typography>
                <Typography variant="h6" style={{ marginRight: '30px' }} >
                  {t(date)}
                </Typography>
              </div>
              {/* End City & Time */}

              <hr />

              {/* Start Degree & Description */}
              <div  style={{ display: 'flex', justifyContent: "space-around" }} >
                {/* Start Temperature container */}
                <div>
                  {/* Start Temperature */}
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: "center" }} >
                    <Typography variant="h1" gutterBottom>
                      {temp.tempNumber}
                    </Typography>

                    <img src={temp.icon} className='img-icon1' />
                  </div>
                  <Typography variant="h4" gutterBottom>
                    {t(temp.description)}
                  </Typography>
                  {/* Min & Max Temp */}
                  <div style={{ display: "flex", width: "100%", justifyContent: "space-between" }}>
                    <h4>{t("min")}: {temp.min}</h4>
                    <h4>|</h4>
                    <h4>{t("max")}: {temp.max}</h4>
                  </div>
                  {/* End Temperature */}
                </div>
                {/* End Temperature Container */}

                {/* Start wether Image */}
                <div><Typography variant="h1" gutterBottom>
                  <img src={temp.icon} className='img-icon2' style={{ width: "200px" }}/>
                </Typography></div>
                {/* End wether Image */}
              </div>
              {/* End Degree & Description */}

            </div>
            {/* End Content */}

          </div>
          {/* End Card */}

          {/* Start Language Button */}
          <div style={{ width: "100%", textDecoration: "left" }} >
            <Button
              onClick={() => changeLanguage()}
              variant="text" style={{ marginTop: "30px", fontSize: "20px" }} >
              {language === 'ar' ? "Arabic" : "انجليزي"}
            </Button>
          </div>
          {/* End Language Button */}


        </Container>

      </ThemeProvider>



    </>
  );
}

export default withNamespaces()(App);