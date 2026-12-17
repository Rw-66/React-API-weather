//import logo from './logo.svg';
import './App.css';
//import React from 'react';
//import Test from './test';
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
import { createTheme,ThemeProvider } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';

// Material UI Component //
import Container from '@mui/material/Container';
import axios from 'axios'; // extirnal library
import moment from 'moment'; // extirnal library
import { useEffect,useState } from 'react'; // React Hook
import 'moment/min/locales'; // Import all locales for moment.js


moment.locale('ar'); // Set Arabic locale for moment.js

const theme = createTheme({
  typography: {
    fontFamily: ['IBM']
  },
});

let cancelAxios=null;


function App() {

  //STATES//
  const { t, i18n } = useTranslation();
  const [dateAndTime,setDateAndTime] = useState("");
  const [temp,setTemp] = useState({
    number:null,
    description:"",
    min:null,
    max:null,
    icon:null,
  });

  const [locale,setLocale] = useState('ar');
  const direction = locale === 'ar' ? 'rtl' : 'ltr';




  //EVENT HANDLERS//
  function handleLanguageClick(){
    if(locale === 'ar'){
      setLocale('en');
      i18n.changeLanguage("en")
      moment.locale('en');
    }else{
      setLocale('ar');
      i18n.changeLanguage("ar")
      moment.locale('ar');
    }
   setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
  }

  useEffect(()=>{
    i18n.changeLanguage(locale);
  },[])

  useEffect(()=>{
   
   setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
    axios
    .get('https://api.openweathermap.org/data/2.5/weather?lat=23.589682&lon=58.373386&appid=c64186871c7d0a49049f28f3774b3394',
      {
        cancelToken:new axios.CancelToken((c)=>{
          cancelAxios=c;
        })
      }
    )
  .then(function (response) {
    // handle success
    const responseTemp = Math.round(response.data.main.temp -272.15);
    setTemp(responseTemp);
    console.log(response.data);
// min  & max & description
    const min = Math.round(response.data.main.temp_min -272.15);
    const max =Math.round(response.data.main.temp_max-272.15)
    const description = response.data.weather[0].description;
    const icons = response.data.weather[0].icon;
    setTemp({number:responseTemp,
      min:min,
      max:max,
      description:description,
      icon:`https://openweathermap.org/payload/api/media/file/${icons}.png`,
    });
    console.log(min,max,description);
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  })

  return (()=>{
    console.log("Canceling Axios Request...");
    cancelAxios();
  });
  },[])




  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container maxWidth="sm" >
          {/*Content Container*/}
          <div style={{
            height:"100vh",
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            flexDirection:"column",
            }}>
        {/* Card*/}
        <div 
        dir={direction}
        style={{
          width:"100%",
          background:"rgb(28 52 91/ 36%)",
          color:'white',
          padding:"10px",
          borderRadius:"15px",
          boxShadow: "0px 11px 1px rgba(0, 0, 0, 0.05)",
        }}>
          {/* Card content */} 
          <div>
            {/*City & Time */}
            <div style={{display:"flex" ,alignItems:"end",justifyContent:"start"}} 
            dir={direction}>
               <Typography variant="h2" style={{marginRight:"20px",fontWeight:"600"}}>
                      {t('Muscat')}
               </Typography>
               <Typography variant="h5" style={{marginRight:"20px"}}>
                      {dateAndTime}
               </Typography>
            </div>
            {/*--City & Time--*/}
            <hr/>
            {/*Container of degree + Cloud Icon*/}
            <div style={{display:"flex",
              justifyContent:"space-around",
            }}>
              {/*Degree & Description*/}
              <div>
                {/*Temp*/}
                <div style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <Typography variant="h1" style={{textAlign:"right"}}>
                      {temp.number}
               </Typography>
              <img src={temp.icon} ></img>
                </div>
                {/*--Temp--*/}
                 <Typography variant="h6">
                      {t(temp.description)}
               </Typography>

               {/*Min & Max*/}
               <div style={{
                display:"flex",
                justifyContent:"space-between",
                alignItems:"center"}}>
                <h5>{t('Min')}: {temp.min}</h5>
                <h5 style={{margin:"0px 5px"}}>|</h5>
                <h5>{t('Max')}: {temp.max}</h5>
               </div>

              </div>
              {/*--Degree & Description--*/}
              <CloudIcon style={{fontSize:"200px",color:"white"}}></CloudIcon>
          </div>
          {/*Container of degree + Cloud Icon*/}
          </div>
           {/*-- Card content --*/}
            {/*--Card--*/}

        </div>
        {/* Translation Container*/}
        <div 
        dir={direction}
        style={{
          display:"flex",
          justifyContent:"end",
          width:"100%",
          marginTop:"20px",
        }}>
          <Button variant="text" style={{color:"white"}} onClick={handleLanguageClick}>
            {locale==="en"?"Arbic":"إنجليزي"}
            </Button>
        </div>
         {/* --Translation Container--*/}
          </div>
          {/*--Content Container--*/}
         </Container>
      </ThemeProvider>
      
    </div>
  );
}

export default App;
