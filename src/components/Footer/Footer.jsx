import React from 'react'
import './Footer.css'
import youtube_icon from '../../assets/youtube_icon.png'
import twitter_icon from '../../assets/twitter_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'
const Footer = () => {
  return (
    <div className="footer">

      <div className="footer-icons">
        <img src={youtube_icon} alt="YouTube Icon" />
        <img src={twitter_icon} alt="Twitter Icon" />
        <img src={facebook_icon} alt="Facebook Icon" />
        <img src={instagram_icon} alt="Instagram Icon" />
      </div>
      <ul>
        <li>Audio Descriptioin </li>
        <li>Help Centre </li>
        <li>Gift Cards </li>
        <li>Media Centre</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Privacy</li>
        <li>legal Notices</li>
        <li>cookie preferences</li>
        <li>Corporate information</li>
        <li>Contact us</li>

      </ul>
      <p className='copyright-text'>@1997-2023 Netflix.inc.</p>

    </div>
  )
}

export default Footer