
const Image = ({ imgSrc, imgAlt, ...props }) => {
  return (
    <img {...props} src={imgSrc} alt={imgAlt} />
  )
}

export default Image