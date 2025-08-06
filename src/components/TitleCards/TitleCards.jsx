import React, { useEffect,useState } from 'react'
import './TitleCards.css'
import Cards_data from '../../assets/cards/Cards_data.js'
  import { Link } from 'react-router-dom'
const TitleCards = ({title,category}) => {
  
const [apiData, setApiData] = useState([]);


const url = `https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`;
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MWUzZDdlYzFiNjNlMThkZWNjZGUxMDUyOTE3N2UzZCIsIm5iZiI6MTc1MzE1MTM1Ni45OTIsInN1YiI6IjY4N2VmNzdjOGIzYjgxZDM3MTI0NGRkZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.RbrjzLKIvj5UmBRgSkHHbugLezL0-U9MMgsutUOy7LQ'
  }
}; 


  useEffect(() => {
fetch(url, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));
 { console.log(apiData);}
  }, []);

  useEffect(() => {
    console.log(apiData);
  }, [apiData]);

  return (
<>

  <div className="title-cards">
    
    <h2>{title?title:"popular on Netflix"}</h2>

  <div className="card-list" >
    {apiData.map((card,index)=>{
      return <Link to={`/player/${card.id}`} className="card" key={index}>
        <img src={`https://image.tmdb.org/t/p/w500${card.poster_path}`} alt="" />
        <p>{card.original_title}</p>
      </Link>

    })}
  </div> 
  </div>

</>
    
  )
}

export default TitleCards