import React from 'react'

const Footer = () => {
    const calender = new Date()
  return (
    <footer>
      <p>Copyrights &copy; {calender.getFullYear()}</p>
    </footer>
  )
}

export default Footer;