
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

function Card({ image, name,  description }) {
    return (
        <div className="card">
            <img src={image} alt={name} className="profile-pic" />
            <h2 className="pfp-name">{name}</h2>
            <p className="pfp-desc">{description}</p>

            <div className="socials">
            <FaFacebookF size={22} className="icon" />
            <FaTwitter size={22} className="icon" />
            <FaLinkedinIn size={22} className="icon" />
            <FaGithub size={22} className="icon" />
          </div>
          
            <button className="btn">Follow</button>
        </div>
    );
}

export default Card;