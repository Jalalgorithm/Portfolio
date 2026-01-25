import React from 'react';
import './SocialIcons.css';

interface SocialLink {
  name: string;
  url: string;
  iconClass: string;
}

interface SocialIconsProps {
  className?: string;
}

const SocialIcons: React.FC<SocialIconsProps> = ({ className = '' }) => {
  const socialLinks: SocialLink[] = [
    { 
      name: 'Facebook', 
      url: 'https://facebook.com/fagoroye.jide/', 
      iconClass: 'bi bi-facebook' 
    },
    { 
  name: 'X', 
  url: 'https://www.x.com/phagoroye', 
  iconClass: 'bi bi-x-lg' 
},
    { 
      name: 'Instagram', 
      url: 'https://www.instagram.com/phaggy_babs/', 
      iconClass: 'bi bi-instagram' 
    },
    { 
      name: 'LinkedIn', 
      url: 'https://www.linkedin.com/in/fagoroye-babajide-joseph/', 
      iconClass: 'bi bi-linkedin' 
    },
  ];

  return (
    <div className={`social-icons ${className}`}>
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
          aria-label={`Visit ${link.name}`}
          title={link.name}
        >
          <i className={link.iconClass}></i>
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;