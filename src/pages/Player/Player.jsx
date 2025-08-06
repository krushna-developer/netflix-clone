import React, {useState, useEffect} from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'


const Player = () => {

  const {id}=useParams();
  const navigate = useNavigate();

const [apiData, setApiData] = useState({
  name:"",
  key:"",
  published_at:"",
  typeof:""
});


const url = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`;
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MWUzZDdlYzFiNjNlMThkZWNjZGUxMDUyOTE3N2UzZCIsIm5iZiI6MTc1MzE1MTM1Ni45OTIsInN1YiI6IjY4N2VmNzdjOGIzYjgxZDM3MTI0NGRkZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.RbrjzLKIvj5UmBRgSkHHbugLezL0-U9MMgsutUOy7LQ'
  }
};


useEffect(() => {
  // Fetching the video data from the API
fetch(url, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));

}, []);

  return (
    <div className='player' >
      <img src={back_arrow_icon} alt="Back Arrow" onClick={() => navigate(-1            )} />
      <iframe width="90%" height="90%"
      src={`https://www.youtube.com/embed/${apiData.key}`}
      title="trailer" frameBorder="0" allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at}</p>
        <p>{apiData.name}</p>
        <p>{apiData.typeof}</p>
      </div>
    </div>
  )
}

export default Player