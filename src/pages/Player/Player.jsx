import React, { useEffect, useState } from 'react';
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png';
import { useNavigate, useParams } from 'react-router-dom';

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  });

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjN2YwMmZhMjRmN2M2OGEyMjZjMjI5ZTU4ZTQ4NjU5MiIsIm5iZiI6MTc1NDQ1MDQ3MS40MzgwMDAyLCJzdWIiOiI2ODkyY2EyN2I1ZDM5OGEzZjU3ZDA0ODUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.MJK33owJEuxRDY-zbmx9RDLnNDoIZw4N_Z8sazgmmXw'
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        if (res.results && res.results.length > 0) {
          setApiData(res.results[0]);
        } else {
          console.warn("No video results found");
        }
      })
      .catch(err => console.error("Error fetching video:", err));
  }, );

  return (
    <div className='player'>
      {/* Back button */}
      <img 
        src={back_arrow_icon} 
        alt="Back" 
        onClick={() => navigate(-1)} 
        style={{ cursor: 'pointer' }}
      />

      {/* Video iframe */}
      {apiData.key ? (
        <iframe 
          width='90%' 
          height='90%' 
          src={`https://www.youtube.com/embed/${apiData.key}`} 
          title='trailer' 
          frameBorder='0' 
          allowFullScreen
        ></iframe>
      ) : (
        <p style={{ color: 'red' }}>No trailer available</p>
      )}

      {/* Info section */}
      <div className="player-info">
        <p>{apiData.published_at ? apiData.published_at.slice(0, 10) : "Unknown Date"}</p>
        <p>{apiData.name || "Untitled"}</p>
        <p>{apiData.type || "Unknown Type"}</p>
      </div>
    </div>
  );
};

export default Player;
